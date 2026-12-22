"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { allow, checkPassword, endSession, hashPassword, requireUser, roles, sameSecret, startSession, type Role } from "@/lib/auth";
import { hasDatabase, isReady, q, schema, tx } from "@/lib/db";
import { submissionStatuses } from "@/lib/forms";
import { seedItems } from "@/lib/seed";
import { textGroups } from "@/lib/texts";
import { itemType, publishChecks } from "@/lib/types";

export type Result = { error?: string; ok?: string };
const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const publicChanged = () => revalidatePath("/", "layout");
const weak = (p: string) => (p.length < 12 ? "Use a password of at least 12 characters." : p.length > 200 ? "That password is too long." : null);

export async function setup(_: Result, fd: FormData): Promise<Result> {
  if (!hasDatabase() || !process.env.SETUP_CODE) return { error: "The database or setup code is not configured yet." };
  if (await isReady()) redirect("/admin/login");
  if (!sameSecret(s(fd, "code"), process.env.SETUP_CODE)) {
    await new Promise((r) => setTimeout(r, 1500));
    return { error: "That setup code is not right." };
  }
  const email = s(fd, "email").toLowerCase(), name = s(fd, "name"), password = String(fd.get("password") ?? "");
  if (!name || !email.includes("@")) return { error: "Enter your name and email address." };
  const bad = weak(password);
  if (bad) return { error: bad };
  const hash = await hashPassword(password);
  await tx(async (run) => {
    await run("select pg_advisory_xact_lock(7273)");
    await run(schema);
    if ((await run("select 1 from users limit 1")).length) return;
    await run("insert into users (email, name, password_hash, roles) values ($1, $2, $3, $4)", [email, name, hash, ["admin", "editor", "enquiries"]]);
    for (const [i, item] of seedItems.entries())
      await run("insert into items (type, slug, status, sort, data) values ($1, $2, 'published', $3, $4)", [item.type, item.slug, i, JSON.stringify(item.data)]);
  });
  publicChanged();
  redirect("/admin/login");
}

export async function login(_: Result, fd: FormData): Promise<Result> {
  if (!(await isReady())) redirect("/admin/setup");
  if (!(await allow("login", 10))) return { error: "Too many attempts. Please try again in an hour." };
  const [u] = await q<{ id: string; password_hash: string }>("select id::text, password_hash from users where email = $1 and active", [s(fd, "email").toLowerCase()]);
  // Do the same work for unknown addresses so that timing does not reveal who has an account.
  const ok = await checkPassword(String(fd.get("password") ?? ""), u?.password_hash ?? `${"0".repeat(32)}:${"0".repeat(128)}`);
  if (!u || !ok) return { error: "The email address or password is not right." };
  await startSession(u.id);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function saveTexts(groupId: string, _: Result, fd: FormData): Promise<Result> {
  const group = textGroups.find((g) => g.id === groupId);
  await requireUser(group?.adminOnly ? "admin" : "editor");
  if (!group) return { error: "Unknown page." };
  for (const f of group.fields) {
    const v = s(fd, f.key);
    if (f.options && !f.options.includes(v)) return { error: `Choose a value for ${f.label}.` };
    if (f.key.startsWith("social.") && v && !/^https:\/\//.test(v)) return { error: `${f.label} must start with https://` };
  }
  await tx(async (run) => {
    for (const f of group.fields)
      await run("insert into texts (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value, updated_at = now()", [f.key, s(fd, f.key).replace(/\r/g, "")]);
  });
  publicChanged();
  return { ok: "Saved. The website is up to date." };
}

const slugify = (t: string) => t.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 80);

/** Accepts only real JPEG, PNG, WebP or PDF bytes, whatever the browser claims. */
async function storeFile(file: File, kind: "image" | "file"): Promise<{ id?: string; error?: string }> {
  if (file.size > 3_500_000) return { error: "Files must be smaller than 3.5 MB." };
  const b = Buffer.from(await file.arrayBuffer());
  const mime = b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ? "image/jpeg"
    : b.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47])) ? "image/png"
    : b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP" ? "image/webp"
    : b.toString("latin1", 0, 5) === "%PDF-" ? "application/pdf" : "";
  if (kind === "image" ? !mime.startsWith("image/") : mime !== "application/pdf")
    return { error: kind === "image" ? "Images must be JPEG, PNG or WebP." : "Downloads must be PDF files." };
  const [m] = await q<{ id: string }>("insert into media (name, mime, bytes) values ($1, $2, $3) returning id", [file.name.slice(-120), mime, b]);
  return { id: m.id };
}

export async function saveItem(typeId: string, id: string, _: Result, fd: FormData): Promise<Result> {
  await requireUser("editor");
  const type = itemType(typeId);
  if (!type) return { error: "Unknown content type." };
  const title = s(fd, "title"), status = s(fd, "status");
  if (!title) return { error: "Enter a title." };
  if (!["draft", "published", "archived"].includes(status)) return { error: "Choose a status." };
  const [old] = id === "new" ? [] : await q<{ data: Record<string, string> }>("select data from items where id = $1 and type = $2", [id, typeId]);
  if (id !== "new" && !old) return { error: "This item no longer exists." };

  const data: Record<string, string> = { title };
  for (const f of type.fields) {
    if (f.kind === "image" || f.kind === "file") {
      const file = fd.get(f.name);
      data[f.name] = s(fd, `${f.name}-remove`) ? "" : old?.data[f.name] ?? "";
      if (file instanceof File && file.size) {
        const r = await storeFile(file, f.kind);
        if (r.error) return { error: r.error };
        data[f.name] = r.id!;
      }
      continue;
    }
    const v = s(fd, f.name).replace(/\r/g, "");
    if (status === "published" && f.required && !v) return { error: `${f.label} is needed before publishing.` };
    if (f.kind === "select" && v && !f.options!.includes(v)) return { error: `Choose a value for ${f.label}.` };
    if (f.kind === "date" && v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return { error: `Check the date in ${f.label}.` };
    data[f.name] = v;
  }
  if (status === "published" && publishChecks[typeId]?.some((k) => !data[k])) return { error: "Every confirmation box must be ticked before this can be published." };
  if (data.image && !data.imageAlt) return { error: "Describe the image for people who cannot see it." };

  const slug = slugify(s(fd, "slug") || title);
  if (!slug) return { error: "Enter a web address using letters or numbers." };
  const sort = Number.parseInt(s(fd, "sort"), 10) || 0;
  try {
    if (id === "new") await q("insert into items (type, slug, status, sort, data) values ($1, $2, $3, $4, $5)", [typeId, slug, status, sort, JSON.stringify(data)]);
    else await q("update items set slug = $3, status = $4, sort = $5, data = $6, updated_at = now() where id = $1 and type = $2", [id, typeId, slug, status, sort, JSON.stringify(data)]);
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return { error: "Another item already uses that web address." };
    throw e;
  }
  publicChanged();
  redirect(`/admin/content/${typeId}`);
}

const roleFor = (form: string): Role => (form === "support" ? "support" : "enquiries");

/** Checks that the signed-in person may handle this enquiry, by the form it came from. */
async function openEnquiry(id: string) {
  const [row] = await q<{ form: string }>("select form from submissions where id = $1", [id]);
  if (!row) redirect("/admin/enquiries");
  return { user: await requireUser(roleFor(row.form)), form: row.form };
}

export async function saveEnquiry(id: string, _: Result, fd: FormData): Promise<Result> {
  await requireUser("enquiries", "support");
  const { user } = await openEnquiry(id);
  const status = s(fd, "status");
  if (!submissionStatuses.includes(status)) return { error: "Choose a status." };
  await q("update submissions set status = $2, notes = $3, updated_by = $4, updated_at = now() where id = $1", [id, status, s(fd, "notes").slice(0, 5000), user.name]);
  revalidatePath("/admin/enquiries");
  return { ok: "Saved." };
}

export async function deleteEnquiry(id: string, _: Result, fd: FormData): Promise<Result> {
  await requireUser("enquiries", "support");
  const { form } = await openEnquiry(id);
  if (!s(fd, "sure")) return { error: "Tick the box to confirm. Deleting cannot be undone." };
  await q("delete from submissions where id = $1", [id]);
  redirect(`/admin/enquiries?form=${form}`);
}

const pickRoles = (fd: FormData) => fd.getAll("roles").map(String).filter((r) => r in roles);

export async function addUser(_: Result, fd: FormData): Promise<Result> {
  await requireUser("admin");
  const email = s(fd, "email").toLowerCase(), name = s(fd, "name"), password = String(fd.get("password") ?? "");
  if (!name || !email.includes("@")) return { error: "Enter a name and email address." };
  const bad = weak(password);
  if (bad) return { error: bad };
  const rows = await q("insert into users (email, name, password_hash, roles) values ($1, $2, $3, $4) on conflict (email) do nothing returning id", [email, name, await hashPassword(password), pickRoles(fd)]);
  if (!rows.length) return { error: "Someone already has an account with that email address." };
  revalidatePath("/admin/users");
  return { ok: `${name} can now sign in. Give them the password privately and ask them to change it.` };
}

export async function saveUser(id: string, _: Result, fd: FormData): Promise<Result> {
  const me = await requireUser("admin");
  const next = pickRoles(fd), active = Boolean(s(fd, "active")), password = String(fd.get("password") ?? "");
  if (id === me.id && (!active || !next.includes("admin"))) return { error: "You cannot remove your own administrator access. Ask another administrator." };
  if (password) {
    const bad = weak(password);
    if (bad) return { error: bad };
    await q("update users set password_hash = $2 where id = $1", [id, await hashPassword(password)]);
  }
  await q("update users set roles = $2, active = $3 where id = $1", [id, next, active]);
  if (password || !active) await q("delete from sessions where user_id = $1", [id]);
  revalidatePath("/admin/users");
  return { ok: "Saved." };
}

export async function changePassword(_: Result, fd: FormData): Promise<Result> {
  const me = await requireUser();
  if (!(await allow("password", 10))) return { error: "Too many attempts. Please try again in an hour." };
  const [u] = await q<{ password_hash: string }>("select password_hash from users where id = $1", [me.id]);
  if (!(await checkPassword(String(fd.get("current") ?? ""), u.password_hash))) return { error: "Your current password is not right." };
  const password = String(fd.get("password") ?? "");
  const bad = weak(password);
  if (bad) return { error: bad };
  await q("update users set password_hash = $2 where id = $1", [me.id, await hashPassword(password)]);
  await q("delete from sessions where user_id = $1", [me.id]);
  await startSession(me.id);
  return { ok: "Your password has been changed." };
}

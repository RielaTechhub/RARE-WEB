import "server-only";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { isReady, q } from "./db";

export const roles = {
  admin: "Manages users, contact details and settings",
  editor: "Edits pages, articles, programmes, events and impact",
  enquiries: "Reads volunteer, partner, donation, event and general enquiries",
  support: "Reads private support requests",
} as const;
export type Role = keyof typeof roles;
export type User = { id: string; email: string; name: string; roles: Role[] };

const COOKIE = "rare_session";
const HOURS = 12;
const derive = promisify(scrypt) as (p: string, s: Buffer, n: number) => Promise<Buffer>;
export const sha = (s: string) => createHash("sha256").update(s).digest("hex");

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${(await derive(password, salt, 64)).toString("hex")}`;
}

export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  return timingSafeEqual(await derive(password, Buffer.from(salt, "hex"), 64), Buffer.from(key, "hex"));
}

export const sameSecret = (a: string, b: string) => timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));

export async function startSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  await q("delete from sessions where expires_at < now()");
  await q(`insert into sessions (token_hash, user_id, expires_at) values ($1, $2, now() + interval '${HOURS} hours')`, [sha(token), userId]);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/admin", maxAge: HOURS * 3600,
  });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await q("delete from sessions where token_hash = $1", [sha(token)]);
  jar.delete({ name: COOKIE, path: "/admin" });
}

export const currentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [user] = await q<User>(
    `select u.id::text, u.email, u.name, u.roles from sessions s join users u on u.id = s.user_id
     where s.token_hash = $1 and s.expires_at > now() and u.active`,
    [sha(token)],
  );
  return user ?? null;
});

/** Call at the top of every admin page and every admin action. */
export async function requireUser(...anyOf: Role[]): Promise<User> {
  if (!(await isReady())) redirect("/admin/setup");
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  if (anyOf.length && !anyOf.some((r) => user.roles.includes(r))) redirect("/admin");
  return user;
}

/** Counts an attempt against the caller's (hashed) address. Returns false once over the hourly limit. */
export async function allow(action: string, limit: number) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const key = sha(`${process.env.DATABASE_URL}|${action}|${ip}`);
  await q("delete from rate_limits where expires_at < now()");
  const [row] = await q<{ hits: number }>(
    `insert into rate_limits (key, hits, expires_at) values ($1, 1, now() + interval '1 hour')
     on conflict (key) do update set hits = rate_limits.hits + 1 returning hits`,
    [key],
  );
  return row.hits <= limit;
}

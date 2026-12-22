"use server";
import { allow } from "./auth";
import { getItem, getTexts, isPast } from "./content";
import { isReady, q } from "./db";
import { formDef } from "./forms";

export type FormState = { n: number; ok?: boolean; error?: string; errors?: Record<string, string>; values?: Record<string, string | string[]> };

export async function submitForm(prev: FormState, fd: FormData): Promise<FormState> {
  const n = prev.n + 1;
  const def = formDef(String(fd.get("_form")));
  if (!def) return { n, error: "This form is not available." };

  const values: Record<string, string | string[]> = {};
  const errors: Record<string, string> = {};
  for (const f of def.fields) {
    if (f.type === "checks") {
      const picked = fd.getAll(f.name).map(String).filter((v) => f.options!.includes(v));
      values[f.name] = picked;
      if (f.required && !picked.length) errors[f.name] = "Choose at least one.";
      continue;
    }
    const v = String(fd.get(f.name) ?? "").trim();
    values[f.name] = v;
    if (f.required && !v) errors[f.name] = f.type === "consent" ? "Please tick this box to continue." : f.type === "select" ? "Choose one." : "Please fill this in.";
    else if (v.length > (f.type === "long" ? 3000 : 300)) errors[f.name] = "This is too long. Please shorten it.";
    else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = "Enter an email address like name@example.com.";
    else if (v && f.type === "select" && !f.options!.includes(v)) errors[f.name] = "Choose one from the list.";
  }
  if (Object.keys(errors).length) return { n, errors, values, error: "Please check the highlighted answers." };

  // Hidden field that people never see. Automated spam fills it in.
  if (fd.get("website")) return { n, ok: true };

  try {
    if (!(await isReady())) return { n, values, error: "This form is not open yet. Nothing was sent." };
    if (def.id === "support" && (await getTexts())["support.open"] !== "open")
      return { n, values, error: "The private support form is not open yet. Nothing was sent." };
    if (def.id === "event") {
      const event = await getItem("event", String(values.event));
      if (!event || !event.data.registration || isPast(event)) return { n, values, error: "Registration for this event has closed." };
    }
    if (def.id === "interest" && !(await getItem("programme", String(values.programme))))
      return { n, values, error: "This programme is no longer listed." };
    if (!(await allow(`form:${def.id}`, 8))) return { n, values, error: "Too many messages from this connection. Please try again in an hour." };
    await q("insert into submissions (form, data) values ($1, $2)", [def.id, JSON.stringify(values)]);
    return { n, ok: true };
  } catch (e) {
    console.error("Form could not be saved", def.id, (e as { code?: string }).code);
    return { n, values, error: "Something went wrong and nothing was sent. Please try again." };
  }
}

import "server-only";
import { cache } from "react";
import { hasDatabase, isNotSetUp, q } from "./db";
import { seedItems } from "./seed";
import { defaultTexts } from "./texts";
import type { Item } from "./types";

const builtIn = (type: string): Item[] =>
  seedItems.filter((i) => i.type === type).map((i, n) => ({ ...i, id: `${type}-${n}`, status: "published", sort: n }));

/** Published items. Before the database is set up, the built-in starter content is used. */
export const getItems = cache(async (type: string): Promise<Item[]> => {
  if (!hasDatabase()) return builtIn(type);
  try {
    return await q<Item>(
      "select id::text, type, slug, status, sort, data from items where type = $1 and status = 'published' order by sort, id",
      [type],
    );
  } catch (e) {
    if (isNotSetUp(e)) return builtIn(type);
    throw e;
  }
});

export const getItem = async (type: string, slug: string) => (await getItems(type)).find((i) => i.slug === slug);

export const getTexts = cache(async (): Promise<Record<string, string>> => {
  if (!hasDatabase()) return defaultTexts;
  try {
    const rows = await q<{ key: string; value: string }>("select key, value from texts");
    return { ...defaultTexts, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
  } catch (e) {
    if (isNotSetUp(e)) return defaultTexts;
    throw e;
  }
});

export const today = () => new Date().toISOString().slice(0, 10);
export const isPast = (e: Item) => (e.data.endDate || e.data.date) < today();
export const lines = (s = "") => s.split("\n").map((l) => l.trim()).filter(Boolean);

export function showDate(d: string) {
  return new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

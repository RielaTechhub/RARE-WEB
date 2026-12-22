import type { MetadataRoute } from "next";
import { getItems } from "@/lib/content";
import { nav, siteUrl } from "@/lib/site";
import { itemTypes } from "@/lib/types";

export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: string[] = [...nav.map(([, h]) => h), "/privacy", "/safeguarding"];
  for (const t of itemTypes) if (t.path) pages.push(...(await getItems(t.id)).map((i) => `${t.path}/${i.slug}`));
  return pages.map((p) => ({ url: siteUrl + p }));
}

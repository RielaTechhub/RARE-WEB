import { Ways } from "@/components/Page";
import { requireUser } from "@/lib/auth";
import { textGroups } from "@/lib/texts";

export default async function Groups() {
  const u = await requireUser("editor", "admin");
  return <><h1>Page text and settings</h1><Ways items={textGroups.filter((g) => u.roles.includes(g.adminOnly ? "admin" : "editor")).map((g) => ({ href: `/admin/text/${g.id}`, title: g.title }))} /></>;
}

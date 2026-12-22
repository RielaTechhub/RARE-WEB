import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminField } from "@/components/AdminField";
import { AdminForm } from "@/components/AdminForm";
import { requireUser } from "@/lib/auth";
import { getTexts } from "@/lib/content";
import { textGroups } from "@/lib/texts";
import { saveTexts } from "../../../actions";

export default async function Group({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const g = textGroups.find((x) => x.id === group);
  if (!g) notFound();
  await requireUser(g.adminOnly ? "admin" : "editor");
  const t = await getTexts();
  return (
    <><Link href="/admin/text">Page text and settings</Link><h1>{g.title}</h1>
      <AdminForm action={saveTexts.bind(null, g.id)} button="Save">
        {g.fields.map((f) => <AdminField key={f.key} f={{ name: f.key, label: f.label, hint: f.hint, options: f.options, kind: f.options ? "select" : f.long ? "long" : undefined }} value={t[f.key]} />)}
      </AdminForm></>
  );
}

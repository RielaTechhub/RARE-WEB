import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminField } from "@/components/AdminField";
import { AdminForm } from "@/components/AdminForm";
import { requireUser } from "@/lib/auth";
import { q } from "@/lib/db";
import { itemType, type Item } from "@/lib/types";
import { saveItem } from "../../../../actions";

export default async function Edit({ params }: { params: Promise<{ type: string; id: string }> }) {
  await requireUser("editor");
  const { type: typeId, id } = await params;
  const type = itemType(typeId);
  if (!type || !/^(new|\d+)$/.test(id)) notFound();
  const [item] = id === "new" ? [] : await q<Item>("select id::text, slug, status, sort, data from items where id = $1 and type = $2", [id, typeId]);
  if (id !== "new" && !item) notFound();
  return (
    <>
      <Link href={`/admin/content/${typeId}`}>{type.title}</Link>
      <h1>{item ? item.data.title : `Add ${type.one}`}</h1>
      <AdminForm action={saveItem.bind(null, typeId, id)} button="Save">
        <AdminField f={{ name: "title", label: typeId === "person" || typeId === "partner" ? "Name" : "Title" }} value={item?.data.title} />
        {type.fields.map((f) => <AdminField key={f.name} f={f} value={item?.data[f.name]} />)}
        {type.path && <AdminField f={{ name: "slug", label: "Web address", hint: "Leave blank to create it from the title. Changing it breaks old links." }} value={item?.slug} />}
        <AdminField f={{ name: "sort", label: "Position in the list", hint: "Lower numbers come first." }} value={String(item?.sort ?? 0)} />
        <AdminField f={{ name: "status", label: "Status", kind: "select", options: ["draft", "published", "archived"], hint: "Only published items appear on the website." }} value={item?.status ?? "draft"} />
      </AdminForm>
    </>
  );
}

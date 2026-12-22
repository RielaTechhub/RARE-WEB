import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { q } from "@/lib/db";
import { itemType, type Item } from "@/lib/types";

export default async function List({ params }: { params: Promise<{ type: string }> }) {
  await requireUser("editor");
  const type = itemType((await params).type);
  if (!type) notFound();
  const items = await q<Item>("select id::text, slug, status, data from items where type = $1 order by status = 'archived', sort, id", [type.id]);
  return (
    <>
      <div className="between" style={{ margin: 0 }}><h1>{type.title}</h1><Link className="btn" href={`/admin/content/${type.id}/new`}>Add {type.one}</Link></div>
      {items.length === 0 ? <p>Nothing here yet.</p> : (
        <div className="scroll"><table><thead><tr><th>Title</th><th>Status</th><th>Public page</th></tr></thead><tbody>
          {items.map((i) => <tr key={i.id}><td><Link href={`/admin/content/${type.id}/${i.id}`}>{i.data.title}</Link></td><td>{i.status}</td><td>{type.path && i.status === "published" ? <Link href={`${type.path}/${i.slug}`}>View</Link> : ""}</td></tr>)}
        </tbody></table></div>
      )}
    </>
  );
}

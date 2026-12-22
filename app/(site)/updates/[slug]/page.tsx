import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Head, Photo } from "@/components/Page";
import { getItem, getItems, showDate } from "@/lib/content";
import { Text } from "@/lib/markdown";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getItems("update")).map(({ slug }) => ({ slug }));
export async function generateMetadata(p: P): Promise<Metadata> {
  const i = await getItem("update", (await p.params).slug);
  return { title: i?.data.title, description: i?.data.summary };
}

export default async function Update(p: P) {
  const u = await getItem("update", (await p.params).slug);
  if (!u) notFound();
  return (
    <article>
      <Head title={u.data.title} intro={u.data.summary} back={["Events & updates", "/events"]}><p className="soft">{showDate(u.data.date)}</p></Head>
      <div className="band"><div className="stack" style={{ gap: 28 }}><Photo item={u} /><Text>{u.data.body}</Text></div></div>
    </article>
  );
}

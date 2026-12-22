import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FormSection } from "@/components/FormSection";
import { Head, Photo } from "@/components/Page";
import { getItem, getItems } from "@/lib/content";
import { Text } from "@/lib/markdown";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getItems("programme")).map(({ slug }) => ({ slug }));
export async function generateMetadata(p: P): Promise<Metadata> {
  const i = await getItem("programme", (await p.params).slug);
  return { title: i?.data.title, description: i?.data.summary };
}

export default async function Programme(p: P) {
  const i = await getItem("programme", (await p.params).slug);
  if (!i) notFound();
  return (
    <>
      <Head title={i.data.title} intro={i.data.summary} back={["All programmes", "/programmes"]}>{i.data.label && <span className="chip">{i.data.label}</span>}</Head>
      <section className="band"><div className="stack" style={{ gap: 28 }}><Photo item={i} /><Text>{i.data.body}</Text></div></section>
      {i.data.label !== "Completed" && <section className="band haze"><div className="split"><div className="stack"><h2>Register your interest</h2><p>Leave your details and we will contact you when there is something suitable. This is not an application, and it does not guarantee a place.</p></div><FormSection id="interest" hidden={{ programme: i.slug }} /></div></section>}
    </>
  );
}

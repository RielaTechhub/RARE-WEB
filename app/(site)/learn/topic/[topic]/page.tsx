import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearnList } from "@/components/LearnPage";
import { Head } from "@/components/Page";
import { topics } from "@/lib/types";

export const revalidate = 300;
type P = { params: Promise<{ topic: string }> };
const slug = (t: string) => t.toLowerCase().replace(/ /g, "-");
const find = async (p: P) => { const { topic } = await p.params; return topics.find((t) => slug(t) === topic); };
export const generateStaticParams = () => topics.map((t) => ({ topic: slug(t) }));
export async function generateMetadata(p: P): Promise<Metadata> { return { title: await find(p) }; }

export default async function Topic(p: P) {
  const topic = await find(p);
  if (!topic) notFound();
  return <><Head title={topic} back={["All guides", "/learn"]} /><section className="band"><LearnList topic={topic} /></section></>;
}

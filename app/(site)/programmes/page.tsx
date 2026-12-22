import type { Metadata } from "next";
import { Head, Ways } from "@/components/Page";
import { getItems, getTexts } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Our Programmes", description: "Awareness, education, skills, welfare, careers and wellbeing programmes from R.A.R.E. Initiative." };

export default async function Programmes() {
  const [t, items] = await Promise.all([getTexts(), getItems("programme")]);
  return (
    <>
      <Head title="Our programmes" intro={t["programmes.intro"]} />
      <section className="band"><Ways items={items.map((p) => ({ href: `/programmes/${p.slug}`, title: p.data.title, text: p.data.summary, note: p.data.label }))} /></section>
    </>
  );
}

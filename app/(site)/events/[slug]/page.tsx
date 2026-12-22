import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FormSection } from "@/components/FormSection";
import { Head, Photo } from "@/components/Page";
import { getItem, getItems, isPast, showDate } from "@/lib/content";
import { Text } from "@/lib/markdown";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getItems("event")).map(({ slug }) => ({ slug }));
export async function generateMetadata(p: P): Promise<Metadata> {
  const i = await getItem("event", (await p.params).slug);
  return { title: i?.data.title, description: i?.data.summary };
}

export default async function Event(p: P) {
  const e = await getItem("event", (await p.params).slug);
  if (!e) notFound();
  const d = e.data;
  return (
    <>
      <Head title={d.title} intro={d.summary} back={["All events", "/events"]}>
        <p><strong>{showDate(d.date)}{d.endDate && ` to ${showDate(d.endDate)}`}{d.time && `, ${d.time}`}</strong><br />{d.place}</p>
        {isPast(e) && <span className="chip">This event has finished</span>}
      </Head>
      {(d.body || d.image) && <section className="band"><div className="stack" style={{ gap: 28 }}><Photo item={e} /><Text>{d.body}</Text></div></section>}
      {d.registration && !isPast(e) && <section className="band haze"><div className="split"><div className="stack"><h2>Register</h2><p>We use these details only to organise this event.</p></div><FormSection id="event" hidden={{ event: e.slug }} /></div></section>}
    </>
  );
}

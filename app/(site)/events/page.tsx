import type { Metadata } from "next";
import { Head, Ways } from "@/components/Page";
import { getItems, getTexts, isPast, showDate } from "@/lib/content";
import type { Item } from "@/lib/types";

export const revalidate = 300;
export const metadata: Metadata = { title: "Events & Updates", description: "Workshops, awareness events, training and news from R.A.R.E. Initiative." };

const list = (items: Item[]) => items.map((e) => ({ href: `/events/${e.slug}`, title: e.data.title, text: e.data.summary, note: `${showDate(e.data.date)}${e.data.time ? ` at ${e.data.time}` : ""}, ${e.data.place}` }));

export default async function Events() {
  const [t, events, updates] = await Promise.all([getTexts(), getItems("event"), getItems("update")]);
  const byDate = [...events].sort((a, b) => a.data.date.localeCompare(b.data.date));
  const next = byDate.filter((e) => !isPast(e));
  const past = byDate.filter(isPast).reverse();
  const news = [...updates].sort((a, b) => b.data.date.localeCompare(a.data.date));
  return (
    <>
      <Head title="Events & updates" intro={t["events.intro"]} />
      <section className="band"><div className="between"><h2>Coming up</h2></div>{next.length ? <Ways items={list(next)} /> : <p className="lead">No events are scheduled right now. Dates will be published here as soon as they are confirmed.</p>}</section>
      <section className="band haze"><div className="between"><h2>News and announcements</h2></div>{news.length ? <Ways items={news.map((u) => ({ href: `/updates/${u.slug}`, title: u.data.title, text: u.data.summary, note: showDate(u.data.date) }))} /> : <p>There are no announcements yet.</p>}</section>
      <section className="band"><div className="split"><h2>Taking part safely</h2><ul className="plain"><li>Our discussions are moderated, online and in person.</li><li>Nobody is asked to share a personal experience.</li><li>You can step out at any time without giving a reason.</li><li>Photographs are taken only with consent.</li></ul></div></section>
      {past.length > 0 && <section className="band haze"><div className="between"><h2>Past events</h2></div><Ways items={list(past)} /></section>}
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Head, Photo } from "@/components/Page";
import { getItems, getTexts, lines } from "@/lib/content";
import { Text } from "@/lib/markdown";

export const revalidate = 300;
export const metadata: Metadata = { title: "About Us", description: "The story, mission and values of R.A.R.E. Initiative, founded by Glory Chuks-Amacha." };

const approach = [
  ["Awareness", "Talking openly, in language everyone can understand."],
  ["Prevention", "Helping families, schools and communities notice harm early."],
  ["Support", "Listening, explaining options and referring people to qualified help."],
  ["Education", "Guides, workshops and access to learning."],
  ["Empowerment", "Skills, work and welfare that make independence possible."],
];

export default async function About() {
  const [t, people, partners] = await Promise.all([getTexts(), getItems("person"), getItems("partner")]);
  return (
    <>
      <Head title="About R.A.R.E." intro={t["about.mission"]} />
      <section className="band"><div className="split"><h2>Our story</h2><Text>{t["about.story"]}</Text></div></section>
      <section className="band night"><div className="split"><h2>Our vision</h2><p style={{ fontSize: "clamp(22px, 2.6vw, 32px)", lineHeight: 1.35, fontWeight: 600 }}>{t["about.vision"]}</p></div></section>
      <section className="band"><div className="split"><h2>What we value</h2>
        <dl className="terms">{lines(t["about.values"]).map((v) => { const i = v.indexOf(":"); return <div key={v}><dt>{i < 0 ? v : v.slice(0, i)}</dt><dd>{i < 0 ? "" : v.slice(i + 1).trim()}</dd></div>; })}</dl></div></section>
      <section className="band haze"><div className="split even">
        <div className="stack"><h2>Who we serve</h2><ul className="plain">{lines(t["about.serves"]).map((l) => <li key={l}>{l}</li>)}</ul></div>
        <div className="stack"><h2>How we work</h2><ul className="plain">{approach.map(([a, b]) => <li key={a}><strong>{a}.</strong> {b}</li>)}</ul></div>
      </div></section>
      <section className="band">
        <div className="between"><h2>Leadership</h2></div>
        <div className="split even">{people.map((p) => <div className="stack" key={p.id} style={{ gap: 6 }}><Photo item={p} /><h3 style={{ fontSize: 26 }}>{p.data.title}</h3><p className="soft">{p.data.role}</p><Text>{p.data.body}</Text></div>)}</div>
      </section>
      {partners.length > 0 && <section className="band haze"><div className="between"><h2>Our partners</h2></div>
        <dl className="terms">{partners.map((p) => <div key={p.id}><dt>{/^https?:/.test(p.data.link) ? <a href={p.data.link} rel="noreferrer">{p.data.title}</a> : p.data.title}</dt><dd>{p.data.summary}</dd></div>)}</dl></section>}
      <section className="band plum"><div className="between" style={{ margin: 0, alignItems: "center" }}><h2>Work with us</h2><div className="row"><Link className="btn white" href="/volunteer">Volunteer</Link><Link className="btn line" href="/partner">Partner with us</Link></div></div></section>
    </>
  );
}

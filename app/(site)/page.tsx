import Link from "next/link";
import { Ways } from "@/components/Page";
import { Ribbon } from "@/components/Ribbon";
import { getItems, getTexts, isPast, lines, showDate } from "@/lib/content";
import { publishChecks, topics } from "@/lib/types";

export const revalidate = 300;

const issues = [
  ["Rape and sexual violence", "Any sexual act without free consent, whoever the person is and whatever the relationship."],
  ["Abuse", "Physical, emotional, sexual or financial harm, often repeated and used to control."],
  ["Rejection", "Being shut out, blamed or disowned by family, partners or community."],
  ["Exploitation", "Someone using power, money, trust or need to take advantage of another person."],
];

export default async function Home() {
  const [t, programmes, events, updates, stories] = await Promise.all([
    getTexts(), getItems("programme"), getItems("event"), getItems("update"), getItems("story"),
  ]);
  const upcoming = events.filter((e) => !isPast(e)).sort((a, b) => a.data.date.localeCompare(b.data.date)).slice(0, 3);
  const news = [...updates].sort((a, b) => b.data.date.localeCompare(a.data.date)).slice(0, 3);
  const safeStories = stories.filter((s) => publishChecks.story.every((k) => s.data[k])).slice(0, 2);
  return (
    <>
      <section className="band night hero">
        <Ribbon tone="bright" />
        <div className="stack">
          <h1>{t["home.title"]}</h1>
          <p className="lead">{t["home.intro"]}</p>
          <div className="row">
            <Link className="btn white" href="/get-help">Get support</Link>
            <Link className="btn line" href="/learn">Read our guides</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="between"><h2>What brings you here?</h2></div>
        <Ways items={[
          { href: "/get-help", title: "I need support", text: "See your options and find someone safe to talk to." },
          { href: "/learn", title: "I want to learn", text: "Plain guides on consent, safety, relationships and recovery." },
          { href: "/programmes", title: "I'm looking for opportunities", text: "Training, education, mentoring and welfare programmes." },
          { href: "/volunteer", title: "I can volunteer", text: "Offer your time, or register as a qualified professional." },
          { href: "/partner", title: "I represent an organisation", text: "Offer training, services, placements or sponsorship." },
          { href: "/donate", title: "I'd like to donate", text: "Give money, essential items or sponsorship." },
        ]} />
      </section>

      <section className="band haze">
        <div className="split">
          <div className="stack"><h2>What we work on</h2><p>These experiences often overlap, and many people live with them in silence. Naming them clearly is where support begins.</p><Link href="/about">About R.A.R.E.</Link></div>
          <dl className="terms">{issues.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </section>

      <section className="band">
        <div className="between"><h2>Learn by topic</h2><Link href="/learn">See every guide</Link></div>
        <ul className="bigs">{topics.map((x) => <li key={x}><Link href={`/learn/topic/${x.toLowerCase().replace(/ /g, "-")}`} style={{ textDecoration: "none", color: "var(--night)" }}>{x}</Link></li>)}</ul>
      </section>

      <section className="band night">
        <div className="between"><h2>Our programmes</h2><Link href="/programmes">See all programmes</Link></div>
        <Ways items={programmes.slice(0, 6).map((p) => ({ href: `/programmes/${p.slug}`, title: p.data.title, text: p.data.summary }))} />
      </section>

      <section className="band">
        <div className="between"><h2>Events and updates</h2><Link href="/events">See events and updates</Link></div>
        {upcoming.length + news.length === 0
          ? <p className="lead">Dates for our first workshops and campaigns will be announced here.</p>
          : <Ways items={[
              ...upcoming.map((e) => ({ href: `/events/${e.slug}`, title: e.data.title, text: e.data.summary, note: `${showDate(e.data.date)}, ${e.data.place}` })),
              ...news.map((u) => ({ href: `/updates/${u.slug}`, title: u.data.title, text: u.data.summary, note: showDate(u.data.date) })),
            ]} />}
      </section>

      {safeStories.length > 0 && (
        <section className="band haze"><div className="between"><h2>Stories shared with consent</h2><Link href="/impact">Our impact</Link></div>
          <div className="split even">{safeStories.map((s) => <blockquote key={s.id} style={{ margin: 0 }} className="stack"><h3>{s.data.title}</h3><p>{s.data.body}</p></blockquote>)}</div></section>
      )}

      <section className="band plum">
        <div className="split">
          <div className="stack"><h2>Items people can give now</h2><p>Everyday essentials for individuals and families in need. Tell us what you have and where you are.</p><Link className="btn white" href="/donate">Offer items</Link></div>
          <ul className="bigs">{lines(t["home.calls"]).map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>
    </>
  );
}

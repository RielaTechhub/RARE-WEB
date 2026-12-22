import type { Metadata } from "next";
import { Head, Ways } from "@/components/Page";
import { getItems, getTexts, showDate } from "@/lib/content";
import { publishChecks } from "@/lib/types";

export const revalidate = 300;
export const metadata: Metadata = { title: "Our Impact", description: "Verified figures, project updates and reports from R.A.R.E. Initiative." };

export default async function Impact() {
  const [t, allFigures, reports, updates, allStories] = await Promise.all([getTexts(), getItems("figure"), getItems("report"), getItems("update"), getItems("story")]);
  const figures = allFigures.filter((f) => publishChecks.figure.every((k) => f.data[k]));
  const stories = allStories.filter((s) => publishChecks.story.every((k) => s.data[k]));
  const news = [...updates].sort((a, b) => b.data.date.localeCompare(a.data.date)).slice(0, 6);
  return (
    <>
      <Head title="Our impact" intro={t["impact.intro"]} />
      <section className="band">{figures.length ? <dl className="figures">{figures.map((f) => <div key={f.id}><dd className="n">{f.data.value}</dd><dt>{f.data.title}</dt><dd className="hint">{f.data.period}. {f.data.source}</dd></div>)}</dl>
        : <div className="split"><h2>What we will report</h2><div className="stack"><p className="lead">Our first verified figures will appear here. We will report on:</p><ul className="plain"><li>People reached through awareness and education</li><li>Training and work opportunities arranged</li><li>Essential items distributed</li><li>Partnerships established</li><li>How donations were used</li></ul></div></div>}</section>
      <section className="band haze"><div className="between"><h2>Reports</h2></div>{reports.length ? <dl className="terms">{reports.map((r) => <div key={r.id}><dt>{r.data.file ? <a href={`/media/${r.data.file}`}>{r.data.title} (PDF)</a> : r.data.title}</dt><dd>{r.data.summary} <span className="hint">{showDate(r.data.date)}</span></dd></div>)}</dl> : <p>No reports have been published yet.</p>}</section>
      {news.length > 0 && <section className="band"><div className="between"><h2>Project updates</h2></div><Ways items={news.map((u) => ({ href: `/updates/${u.slug}`, title: u.data.title, text: u.data.summary, note: showDate(u.data.date) }))} /></section>}
      {stories.length > 0 && <section className="band"><div className="between"><h2>Stories shared with consent</h2></div><div className="split even">{stories.map((s) => <blockquote key={s.id} className="stack" style={{ margin: 0 }}><h3>{s.data.title}</h3><p>{s.data.body}</p></blockquote>)}</div></section>}
    </>
  );
}

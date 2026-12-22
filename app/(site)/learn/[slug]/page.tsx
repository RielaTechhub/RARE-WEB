import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/Nav";
import { Head, Photo, Ways } from "@/components/Page";
import { Quiz } from "@/components/Quiz";
import { getItem, getItems, lines } from "@/lib/content";
import { Text } from "@/lib/markdown";
import { parseQuiz } from "@/lib/quiz";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = async () => (await getItems("article")).map(({ slug }) => ({ slug }));
export async function generateMetadata(p: P): Promise<Metadata> {
  const a = await getItem("article", (await p.params).slug);
  return { title: a?.data.title, description: a?.data.summary };
}
const videoId = (url = "") => url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1];

export default async function Article(p: P) {
  const { slug } = await p.params;
  const all = await getItems("article");
  const a = all.find((x) => x.slug === slug);
  if (!a) notFound();
  const d = a.data;
  const quiz = parseQuiz(d.quiz);
  const video = videoId(d.video);
  const more = [...all.filter((x) => x.data.topic === d.topic), ...all.filter((x) => x.data.audience === d.audience), ...all]
    .filter((x, i, arr) => x.slug !== slug && arr.indexOf(x) === i).slice(0, 3);
  return (
    <article>
      <Head title={d.title} intro={d.summary} back={["All guides", "/learn"]}>
        <p className="soft">{d.topic}. Written for {d.audience === "Everyone" ? "everyone" : d.audience.toLowerCase()}.{d.author && ` Contributed by ${d.author}.`}</p>
      </Head>
      <div className="band">
        <div className="split" data-flip>
          <aside className="stack noprint">
            <div className="notice"><h3>Need to talk to someone?</h3><p>You can stop reading at any time. Support options are on the <Link href="/get-help">Get Help page</Link>.</p></div>
            {d.file && <a className="btn" href={`/media/${d.file}`}>Download the guide (PDF)</a>}
            <PrintButton />
          </aside>
          <div className="stack" style={{ gap: 28 }}>
            <Photo item={a} />
            {video && <iframe className="video" src={`https://www.youtube-nocookie.com/embed/${video}`} title={`Video: ${d.title}`} allowFullScreen loading="lazy" />}
            <Text>{d.body}</Text>
          </div>
        </div>
      </div>
      {lines(d.reflection).length > 0 && <section className="band night"><div className="split"><div className="stack"><h2>Take a moment to reflect</h2><p>These questions are for you alone.</p></div><ul className="plain" style={{ fontSize: 21 }}>{lines(d.reflection).map((r) => <li key={r}>{r}</li>)}</ul></div></section>}
      {quiz.length > 0 && <section className="band haze noprint"><div className="split"><div className="stack"><h2>Check your understanding</h2><p>Choose an answer to see the explanation.</p></div><Quiz questions={quiz} /></div></section>}
      <section className="band noprint"><div className="between"><h2>Read next</h2></div><Ways items={more.map((m) => ({ href: `/learn/${m.slug}`, title: m.data.title, text: m.data.summary }))} /></section>
    </article>
  );
}

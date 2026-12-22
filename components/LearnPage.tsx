import { getItems } from "@/lib/content";
import { parseQuiz } from "@/lib/quiz";
import { audiences, topics } from "@/lib/types";
import { Library } from "./Library";

export async function LearnList({ topic }: { topic?: string }) {
  const all = await getItems("article");
  const entries = all.filter((a) => !topic || a.data.topic === topic).map(({ slug, data: d }) => ({
    slug, title: d.title, summary: d.summary, topic: d.topic, audience: d.audience,
    extras: [parseQuiz(d.quiz).length && "quiz", d.video && "video", d.file && "download"].filter(Boolean) as string[],
    words: [d.title, d.summary, d.topic, d.audience, d.body].join(" ").toLowerCase(),
  }));
  return <Library entries={entries} topics={topic ? [topic] : topics} audiences={audiences} />;
}

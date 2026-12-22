export type Question = { text: string; why: string; options: { text: string; right: boolean }[] };

/** Reads the editor's plain-text quiz format: ? question, * right answer, - wrong answer, > explanation. */
export function parseQuiz(src = ""): Question[] {
  const out: Question[] = [];
  for (const raw of src.split("\n")) {
    const mark = raw.trim()[0];
    const text = raw.trim().slice(1).trim();
    if (mark === "?") out.push({ text, why: "", options: [] });
    const q = out.at(-1);
    if (!q || !text) continue;
    if (mark === "*" || mark === "-") q.options.push({ text, right: mark === "*" });
    if (mark === ">") q.why = text;
  }
  return out.filter((q) => q.options.length > 1 && q.options.some((o) => o.right));
}

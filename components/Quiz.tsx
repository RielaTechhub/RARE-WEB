"use client";
import { useState } from "react";
import type { Question } from "@/lib/quiz";

export function Quiz({ questions }: { questions: Question[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const right = questions.filter((q, i) => q.options[picked[i]]?.right).length;
  const finished = Object.keys(picked).length === questions.length;
  return (
    <div className="quiz">
      {questions.map((q, i) => (
        <fieldset key={i}>
          <legend>{q.text}</legend>
          {q.options.map((o, j) => (
            <button key={j} type="button" className="opt" disabled={i in picked} onClick={() => setPicked({ ...picked, [i]: j })}
              data-r={i in picked ? (o.right ? "right" : picked[i] === j ? "wrong" : undefined) : undefined}>
              {o.text}{i in picked && o.right ? " (correct)" : i in picked && picked[i] === j ? " (not quite)" : ""}
            </button>
          ))}
          <p aria-live="polite">{i in picked && q.why}</p>
        </fieldset>
      ))}
      {finished && <div className="row" style={{ alignItems: "center" }}><p><strong>You got {right} of {questions.length}.</strong> Your answers are not saved or shared.</p>
        <button type="button" className="btn line dark" onClick={() => setPicked({})}>Try again</button></div>}
    </div>
  );
}

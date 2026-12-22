"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="gate"><h1>This page did not load</h1><p>Please try again in a moment. If you are in immediate danger, contact your local emergency services.</p><div><button className="btn" onClick={reset}>Try again</button></div></main>;
}

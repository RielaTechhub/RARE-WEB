"use client";
import Link from "next/link";
import { useState } from "react";

export type Entry = { slug: string; title: string; summary: string; topic: string; audience: string; extras: string[]; words: string };

export function Library({ entries, topics, audiences }: { entries: Entry[]; topics: string[]; audiences: string[] }) {
  const [text, setText] = useState("");
  const [topic, setTopic] = useState("");
  const [audience, setAudience] = useState("");
  const terms = text.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = entries.filter((e) => (!topic || e.topic === topic) && (!audience || e.audience === audience) && terms.every((w) => e.words.includes(w)));
  return (
    <>
      <div className="tools">
        <div className="field"><label htmlFor="q">Search</label><input id="q" type="search" value={text} onChange={(e) => setText(e.target.value)} /></div>
        <div className="field"><label htmlFor="topic">Topic</label>
          <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}><option value="">All topics</option>{topics.map((t) => <option key={t}>{t}</option>)}</select></div>
        <div className="field"><label htmlFor="aud">Written for</label>
          <select id="aud" value={audience} onChange={(e) => setAudience(e.target.value)}><option value="">All readers</option>{audiences.map((t) => <option key={t}>{t}</option>)}</select></div>
      </div>
      <p className="soft" role="status" style={{ marginBottom: 28 }}>
        {shown.length === 0 ? "Nothing matches. Try another word or choose all topics." : `${shown.length} ${shown.length === 1 ? "guide" : "guides"}`}
      </p>
      <div className="ways">
        {shown.map((e) => (
          <Link key={e.slug} href={`/learn/${e.slug}`}>
            <h3>{e.title}</h3><p>{e.summary}</p>
            <span className="hint">{[e.topic, ...e.extras].join(", ")}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

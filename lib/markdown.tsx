import Link from "next/link";
import type { ReactNode } from "react";

/** Renders the small set of formatting the editor explains: ## headings, - lists, **bold** and links. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m && /^\/(?!\/)/.test(m[2])) return <Link key={i} href={m[2]}>{m[1]}</Link>;
    if (m && /^(https?:\/\/|mailto:|tel:)/.test(m[2])) return <a key={i} href={m[2]} rel="noreferrer">{m[1]}</a>;
    return part;
  });
}

export function Text({ children }: { children?: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) out.push(<p key={out.length}>{inline(para.join(" "))}</p>);
    if (list.length) out.push(<ul key={out.length}>{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>);
    para = [];
    list = [];
  };
  for (const raw of (children ?? "").split("\n")) {
    const line = raw.trim();
    if (!line) flush();
    else if (line.startsWith("## ")) { flush(); out.push(<h2 key={out.length}>{inline(line.slice(3))}</h2>); }
    else if (line.startsWith("- ")) { if (para.length) flush(); list.push(line.slice(2)); }
    else { if (list.length) flush(); para.push(line); }
  }
  flush();
  return <div className="prose">{out}</div>;
}

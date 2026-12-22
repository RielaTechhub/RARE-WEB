import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Item } from "@/lib/types";
import { Ribbon } from "./Ribbon";

export function Head({ title, intro, back, children }: { title: string; intro?: string; back?: [string, string]; children?: ReactNode }) {
  return (
    <header className="band head">
      <Ribbon tone="pale" />
      <div className="stack">
        {back && <Link className="crumb noprint" href={back[1]}>{back[0]}</Link>}
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </header>
  );
}

export function Ways({ items }: { items: { href: string; title: string; text?: string; note?: string }[] }) {
  return <div className="ways">{items.map((i) => (
    <Link key={i.href} href={i.href}><h3>{i.title}</h3>{i.text && <p>{i.text}</p>}{i.note && <span className="hint">{i.note}</span>}</Link>
  ))}</div>;
}

export function Photo({ item }: { item: Item }) {
  if (!item.data.image) return null;
  return <Image className="photo" src={`/media/${item.data.image}`} alt={item.data.imageAlt ?? ""} width={1000} height={660} unoptimized />;
}

import type { Metadata } from "next";
import { Head } from "@/components/Page";
import { getTexts } from "@/lib/content";
import { Text } from "@/lib/markdown";

export const revalidate = 300;
export const metadata: Metadata = { title: "Safeguarding" };

export default async function Safeguarding() {
  const t = await getTexts();
  return <><Head title="Safeguarding" intro="How we keep people safe." /><section className="band"><Text>{t["safeguarding.body"]}</Text></section></>;
}

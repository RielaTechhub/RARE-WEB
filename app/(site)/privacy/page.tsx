import type { Metadata } from "next";
import { Head } from "@/components/Page";
import { getTexts } from "@/lib/content";
import { Text } from "@/lib/markdown";

export const revalidate = 300;
export const metadata: Metadata = { title: "Privacy" };

export default async function Privacy() {
  const t = await getTexts();
  return <><Head title="Privacy" intro="How we use and protect your information." /><section className="band"><Text>{t["privacy.body"]}</Text></section></>;
}

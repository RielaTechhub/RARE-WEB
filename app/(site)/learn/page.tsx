import type { Metadata } from "next";
import { LearnList } from "@/components/LearnPage";
import { Head } from "@/components/Page";
import { getTexts } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Learn & Resources", description: "Plain-language guides on consent, relationships, grooming, online safety, mental health and recovery." };

export default async function Learn() {
  const t = await getTexts();
  return (
    <>
      <Head title="Learn & Resources" intro={t["learn.intro"]} />
      <section className="band"><LearnList /></section>
    </>
  );
}

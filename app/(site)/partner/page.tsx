import type { Metadata } from "next";
import Link from "next/link";
import { FormSection } from "@/components/FormSection";
import { Head } from "@/components/Page";
import { getTexts } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Partner With Us", description: "Offer training, professional services, placements, shelter, venues or sponsorship to R.A.R.E. Initiative." };

const ways = [
  ["Training", "Free or subsidised places from vocational instructors, educators, digital professionals and businesses."],
  ["Sponsorship", "Fund education, certification, starter kits or a full development pathway."],
  ["Professional services", "Counselling, legal guidance, medical support, mentoring and communications."],
  ["Safe accommodation", "Places in vetted shelters or with trusted partner organisations."],
  ["Work", "Jobs, internships, apprenticeships and business opportunities."],
  ["Institutional support", "Grants, corporate partnerships, equipment, venues, transport and logistics."],
];

export default async function Partner() {
  const t = await getTexts();
  return (
    <>
      <Head title="Partner with us" intro={t["partner.intro"]}><a className="btn" href="#offer">Make an offer</a></Head>
      <section className="band"><div className="split"><div className="stack"><h2>Ways to work together</h2><p>We review every offer for safety and suitability before accepting it. To give money or items, use <Link href="/donate">Donate</Link>.</p></div><dl className="terms">{ways.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div></section>
      <section className="band haze" id="offer"><div className="split"><div className="stack"><h2>Tell us what you can offer</h2><p>Include where it is available, when, and any conditions.</p></div><FormSection id="partner" /></div></section>
    </>
  );
}

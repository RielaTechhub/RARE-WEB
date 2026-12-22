import type { Metadata } from "next";
import Link from "next/link";
import { FormSection } from "@/components/FormSection";
import { Head } from "@/components/Page";
import { getTexts } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Volunteer", description: "Volunteer with R.A.R.E. Initiative or register as a qualified professional." };

export default async function Volunteer() {
  const t = await getTexts();
  return (
    <>
      <Head title="Volunteer with us" intro={t["volunteer.intro"]}><div className="row"><a className="btn" href="#volunteer">Register as a volunteer</a><a className="btn line dark" href="#professional">Register as a professional</a></div></Head>
      <section className="band"><div className="split even">
        <div className="stack"><h2>Where you can help</h2><p>Campaigns, events, administration, outreach, training, fundraising and communications.</p>
          <h3>What happens after you register</h3><ul className="plain"><li>We review your registration.</li><li>We arrange a conversation about the role.</li><li>We complete the checks the role needs.</li><li>You receive a briefing before you start.</li></ul></div>
        <div className="stack" id="expectations"><h2>Safeguarding expectations</h2><ul className="plain"><li>Keep what you hear confidential, and report concerns promptly.</li><li>Never press anyone to talk about what happened to them.</li><li>Keep professional boundaries, and avoid private contact with children.</li><li>Do not take or share photographs or stories without consent.</li><li>Refer people to qualified help. Do not offer counselling, medical or legal advice unless that is your agreed role.</li></ul><Link href="/safeguarding">Read our safeguarding statement</Link></div>
      </div></section>
      <section className="band haze" id="volunteer"><div className="split"><div className="stack"><h2>Volunteer registration</h2><p>For anyone who would like to give their time.</p></div><FormSection id="volunteer" /></div></section>
      <section className="band" id="professional"><div className="split"><div className="stack"><h2>Professional registration</h2><p>For counsellors, health workers, lawyers, social workers, trainers and other specialists. We check qualifications before making referrals.</p></div><FormSection id="professional" /></div></section>
    </>
  );
}

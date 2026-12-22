import type { Metadata } from "next";
import Link from "next/link";
import { FormSection } from "@/components/FormSection";
import { Head } from "@/components/Page";
import { getTexts } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Get Help", description: "Support options after rape, abuse or rejection, and how to ask for a private call-back or referral." };

const paths = [
  ["Counselling and mental health", "A trained counsellor can help with fear, flashbacks, sleep, shame or low mood, whether it happened last night or years ago."],
  ["Medical care", "Go as soon as you can. Treatment to help prevent HIV must start within 72 hours, and emergency contraception can be used up to five days afterwards. Care still helps later."],
  ["Legal help", "A lawyer or legal aid service can explain your rights, protection orders and what reporting involves. Asking does not commit you to anything."],
  ["Specialist organisations", "Sexual violence and domestic abuse services can help with safety planning, shelter and going with you to appointments."],
];

export default async function GetHelp() {
  const t = await getTexts();
  return (
    <>
      <Head title="Get help and support" intro={t["help.intro"]}>
        <div className="row"><a className="btn" href="#request">Ask for support</a><a className="btn line dark" href="#options">See the options</a></div>
      </Head>
      <section className="band" id="options" style={{ display: "grid", gap: "clamp(40px, 5vw, 72px)" }}>
        <div className="notice urgent"><h2 style={{ fontSize: 26 }}>In immediate danger?</h2><p style={{ fontSize: 19 }}>{t["support.emergency"]}</p>
          <p>This website is not an emergency service, and messages are not watched around the clock. You can also <a href="https://findahelpline.com/topics/sexual-abuse" rel="noreferrer">find a helpline in your country</a>.</p></div>
        <div className="split"><div className="stack"><h2>Where help can come from</h2><p>{t["help.referral"]}</p><Link href="/learn/after-sexual-violence">What to do after sexual violence</Link></div>
          <dl className="terms">{paths.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
      </section>
      <section className="band haze" id="request">
        <div className="split">
          <div className="stack"><h2>Ask for a private call-back or referral</h2>
            <p>Tell us how to reach you safely and what kind of help you want. Please do not describe what happened.</p>
            <ul className="plain"><li>Only team members responsible for support can read your request.</li><li>We contact you only in the way you choose.</li><li>We ask you before sharing your details, unless someone is at serious risk of harm.</li></ul>
            <p><strong>Under 18?</strong> You can ask for help here too. If you can, also tell an adult you trust. If you are being harmed, we may need to involve people whose job is to protect you.</p>
            <Link href="/privacy">How we protect your information</Link></div>
          <FormSection id="support" />
        </div>
      </section>
      <section className="band"><div className="split"><h2>If you are supporting someone</h2>
        <div className="stack"><p className="lead">Listen, believe them and let them decide what happens next. You do not need to have the answers.</p>
          <ul className="plain"><li>Say &ldquo;I believe you&rdquo; and &ldquo;It was not your fault.&rdquo;</li><li>Do not press for details or confront the person responsible.</li><li>Offer something practical, such as going with them to an appointment.</li><li>If a child is being harmed, contact the police or a child protection service.</li></ul>
          <Link href="/learn/supporting-a-survivor">Read the full guide</Link></div></div></section>
    </>
  );
}

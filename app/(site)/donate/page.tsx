import type { Metadata } from "next";
import { FormSection } from "@/components/FormSection";
import { Head } from "@/components/Page";
import { getTexts, lines } from "@/lib/content";
import { Text } from "@/lib/markdown";

export const revalidate = 300;
export const metadata: Metadata = { title: "Donate", description: "Give money, essential items or sponsorship to R.A.R.E. Initiative." };

export default async function Donate() {
  const t = await getTexts();
  return (
    <>
      <Head title="Donate" intro={t["donate.intro"]}><a className="btn" href="#give">Send a donation enquiry</a></Head>
      <section className="band"><div className="split even">
        <div className="stack"><h2>Give money</h2><p>Give once, give regularly, or choose a specific programme.</p>
          {t["donate.details"] ? <div className="notice"><h3>How to pay</h3><Text>{t["donate.details"]}</Text></div>
            : <p>We do not publish payment details here yet. Send an enquiry and we will reply with the official ones. Please do not pay anyone who contacts you claiming to collect for R.A.R.E.</p>}
          <h3>Sponsor someone&rsquo;s next step</h3><p>Fund a course, a certificate, a starter kit or a longer development pathway.</p></div>
        <div className="stack"><h2>Give items</h2><p>New or very good condition, please. These are needed now:</p><ul className="bigs" style={{ color: "var(--night)", fontSize: 24 }}>{lines(t["home.calls"]).map((c) => <li key={c}>{c}</li>)}</ul></div>
      </div></section>
      <section className="band haze" id="give"><div className="split"><div className="stack"><h2>Donation enquiry</h2><p>Tell us what you would like to give. We will confirm that we can use it before you send anything.</p><p>We report on how contributions are used on the Our Impact page once figures have been checked.</p></div><FormSection id="donation" /></div></section>
    </>
  );
}

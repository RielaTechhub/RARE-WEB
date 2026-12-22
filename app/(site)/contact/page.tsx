import type { Metadata } from "next";
import { FormSection } from "@/components/FormSection";
import { Head, Ways } from "@/components/Page";
import { getTexts } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Contact", description: "Contact R.A.R.E. Initiative with questions, media requests and institutional enquiries." };

export default async function Contact() {
  const t = await getTexts();
  const digits = (s: string) => s.replace(/[^+\d]/g, "");
  const details = [
    ["Email", t["contact.email"], `mailto:${t["contact.email"]}`], ["Phone", t["contact.phone"], `tel:${digits(t["contact.phone"])}`],
    ["WhatsApp", t["contact.whatsapp"], `https://wa.me/${digits(t["contact.whatsapp"]).replace("+", "")}`],
    ["Address", t["contact.address"]], ["Hours", t["contact.hours"]],
  ].filter((d) => d[1]);
  return (
    <>
      <Head title="Contact us" intro={t["contact.intro"]} />
      <section className="band"><div className="split">
        <div className="stack"><h2>Send us a message</h2>{details.length > 0 && <dl className="terms">{details.map(([a, b, href]) => <div key={a} style={{ gridTemplateColumns: "1fr" }}><dt>{a}</dt><dd>{href ? <a href={href}>{b}</a> : b}</dd></div>)}</dl>}</div>
        <FormSection id="general" />
      </div></section>
      <section className="band haze"><div className="between"><h2>Looking for something specific?</h2></div><Ways items={[
        { href: "/get-help", title: "Support requests", text: "Private, and read only by the support team." }, { href: "/volunteer", title: "Volunteering", text: "Register your interest and skills." },
        { href: "/donate", title: "Donations", text: "Money, items and sponsorship." }, { href: "/partner", title: "Partnerships", text: "Offers from organisations and professionals." },
      ]} /></section>
    </>
  );
}

import Link from "next/link";
import { getTexts } from "@/lib/content";
import { isReady } from "@/lib/db";
import { formDef } from "@/lib/forms";
import { SiteForm } from "./SiteForm";

/** Shows a form only when an enquiry can really be saved and, for support requests, only once the team has opened it. */
export async function FormSection({ id, hidden }: { id: string; hidden?: Record<string, string> }) {
  const [ready, t] = await Promise.all([isReady(), getTexts()]);
  const open = ready && (id !== "support" || t["support.open"] === "open");
  if (open) return <SiteForm def={formDef(id)!} hidden={hidden} />;
  const email = t["contact.email"];
  return (
    <div className="notice">
      <h3>{id === "support" ? "Our private request form is not open yet" : "This form is opening soon"}</h3>
      {id === "support"
        ? <p>We are putting trained people and safe procedures in place first. Until then, please use the services described on this page, or <a href="https://findahelpline.com/topics/sexual-abuse" rel="noreferrer">find a helpline in your country</a>.</p>
        : email ? <p>Until then, please email <a href={`mailto:${email}`}>{email}</a>.</p>
        : <p>Please check back shortly, or see the <Link href="/contact">contact page</Link>.</p>}
    </div>
  );
}

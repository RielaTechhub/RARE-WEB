import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getTexts } from "@/lib/content";
import { q } from "@/lib/db";

export default async function Dashboard() {
  const u = await requireUser();
  const general = u.roles.includes("enquiries"), support = u.roles.includes("support");
  const [n] = await q<{ general: string; support: string }>("select count(*) filter (where form <> 'support') general, count(*) filter (where form = 'support') support from submissions where status = 'new'");
  const t = await getTexts();
  const todo = [
    !t["contact.email"] && !t["contact.phone"] && "Add a public email address or phone number.",
    t["support.open"] !== "open" && "The private support form is closed. Open it once someone is named to answer requests.",
    !t["donate.details"] && "Add official payment details for donors.",
  ].filter(Boolean) as string[];
  return (
    <>
      <h1>Hello, {u.name}</h1>
      <div className="ways">
        {general && <Link href="/admin/enquiries"><h3>{n.general} new {n.general === "1" ? "enquiry" : "enquiries"}</h3><p>Volunteers, partners, donations, events and general messages</p></Link>}
        {support && <Link href="/admin/enquiries?form=support"><h3>{n.support} new support {n.support === "1" ? "request" : "requests"}</h3><p>Private. Do not forward or copy these.</p></Link>}
      </div>
      {u.roles.includes("admin") && todo.length > 0 && <div className="notice"><h2>Before launch</h2><ul className="plain">{todo.map((x) => <li key={x}>{x}</li>)}</ul><Link href="/admin/text/settings">Open contact details and settings</Link></div>}
      <p className="soft">New enquiries do not send an email alert, so please check the inbox regularly.</p>
    </>
  );
}

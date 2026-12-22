import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { q } from "@/lib/db";
import { formDef, forms, submissionStatuses } from "@/lib/forms";

export default async function Inbox({ searchParams }: { searchParams: Promise<{ form?: string; status?: string }> }) {
  const u = await requireUser("enquiries", "support");
  const { form = "", status = "" } = await searchParams;
  const allowed = forms.map((f) => f.id).filter((id) => u.roles.includes(id === "support" ? "support" : "enquiries"));
  // Support requests are listed only when asked for by name, never mixed in with the rest.
  const wanted = allowed.includes(form) ? [form] : allowed.filter((id) => id !== "support");
  const rows = await q<{ id: string; form: string; name: string | null; status: string; created_at: Date }>(
    "select id::text, form, data->>'name' as name, status, created_at from submissions where form = any($1) and ($2 = '' or status = $2) order by created_at desc limit 300",
    [wanted, status],
  );
  return (
    <>
      <h1>Inbox</h1>
      <form className="tools" method="get">
        <div className="field"><label htmlFor="form">Form</label><select id="form" name="form" defaultValue={form}><option value="">All except support</option>{allowed.map((id) => <option key={id} value={id}>{formDef(id)!.title}</option>)}</select></div>
        <div className="field"><label htmlFor="status">Status</label><select id="status" name="status" defaultValue={status}><option value="">Any status</option>{submissionStatuses.map((x) => <option key={x}>{x}</option>)}</select></div>
        <div className="field" style={{ alignContent: "end" }}><button className="btn">Show</button></div>
      </form>
      {rows.length === 0 ? <p>No enquiries match.</p> : (
        <div className="scroll"><table><thead><tr><th>From</th><th>Form</th><th>Status</th><th>Received</th></tr></thead><tbody>
          {rows.map((r) => <tr key={r.id}><td><Link href={`/admin/enquiries/${r.id}`}>{r.name || "No name given"}</Link></td><td>{formDef(r.form)?.title}</td><td>{r.status}</td><td>{r.created_at.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC</td></tr>)}
        </tbody></table></div>
      )}
      {rows.length === 300 && <p className="hint">Showing the latest 300.</p>}
    </>
  );
}

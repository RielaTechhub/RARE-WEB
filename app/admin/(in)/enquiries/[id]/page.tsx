import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminField } from "@/components/AdminField";
import { AdminForm } from "@/components/AdminForm";
import { requireUser } from "@/lib/auth";
import { q } from "@/lib/db";
import { formDef, submissionStatuses } from "@/lib/forms";
import { deleteEnquiry, saveEnquiry } from "../../../actions";

type Row = { form: string; data: Record<string, string | string[]>; status: string; notes: string; updated_by: string | null };

export default async function Enquiry({ params }: { params: Promise<{ id: string }> }) {
  const u = await requireUser("enquiries", "support");
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const [r] = await q<Row>("select form, data, status, notes, updated_by from submissions where id = $1", [id]);
  if (!r || !u.roles.includes(r.form === "support" ? "support" : "enquiries")) notFound();
  const def = formDef(r.form)!;
  return (
    <>
      <Link href={`/admin/enquiries?form=${r.form}`}>{def.title}</Link>
      <h1>{r.data.name || "No name given"}</h1>
      <dl className="terms">{def.fields.filter((f) => f.type !== "consent" && r.data[f.name]?.length).map((f) => <div key={f.name}><dt>{f.label}</dt><dd style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{[r.data[f.name]].flat().join(", ")}</dd></div>)}</dl>
      <h2>Follow-up</h2>
      <AdminForm action={saveEnquiry.bind(null, id)} button="Save">
        <AdminField f={{ name: "status", label: "Status", kind: "select", options: submissionStatuses }} value={r.status} />
        <AdminField f={{ name: "notes", label: "Notes", kind: "long", hint: "Record only what is needed to follow up." }} value={r.notes} />
        {r.updated_by && <p className="hint">Last updated by {r.updated_by}</p>}
      </AdminForm>
      <h2>Delete</h2>
      <AdminForm action={deleteEnquiry.bind(null, id)} button="Delete for good" quiet>
        <AdminField f={{ name: "sure", label: "This is no longer needed. Delete it permanently.", kind: "check" }} />
      </AdminForm>
    </>
  );
}

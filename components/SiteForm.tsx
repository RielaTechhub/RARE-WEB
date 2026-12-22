"use client";
import { useActionState, useEffect, useRef } from "react";
import type { Field, FormDef } from "@/lib/forms";
import { submitForm, type FormState } from "@/lib/submit";

const start: FormState = { n: 0 };

export function SiteForm({ def, hidden = {} }: { def: FormDef; hidden?: Record<string, string> }) {
  const [state, action, busy] = useActionState(submitForm, start);
  const note = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state.n) note.current?.focus(); }, [state.n]);

  if (state.ok) return <div className="done" ref={note} tabIndex={-1} role="status"><h3>Sent</h3><p>{def.done}</p></div>;

  return (
    <form className="site" action={action} key={state.n} noValidate>
      {state.error && <div className="notice" ref={note} tabIndex={-1} role="alert"><p className="err">{state.error}</p></div>}
      <input type="hidden" name="_form" value={def.id} />
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {def.fields.map((f) => f.type === "hidden"
        ? <input key={f.name} type="hidden" name={f.name} value={hidden[f.name] ?? ""} />
        : <Control key={f.name} f={f} id={`${def.id}-${f.name}`} value={state.values?.[f.name]} error={state.errors?.[f.name]} />)}
      <div><button className="btn" disabled={busy}>{busy ? "Sending" : def.button}</button></div>
    </form>
  );
}

function Control({ f, id, value, error }: { f: Field; id: string; value?: string | string[]; error?: string }) {
  const described = [f.hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = { id, name: f.name, required: f.required, "aria-describedby": described, "aria-invalid": error ? true : undefined, autoComplete: f.autoComplete };
  const foot = (
    <>
      {f.hint && <span className="hint" id={`${id}-hint`}>{f.hint}</span>}
      {error && <span className="err" id={`${id}-err`}>{error}</span>}
    </>
  );
  if (f.type === "consent")
    return <div className="field"><label className="tick" style={{ fontWeight: 400 }}><input type="checkbox" value="yes" defaultChecked={value === "yes"} {...common} />{f.label}</label>{foot}</div>;
  if (f.type === "checks")
    return (
      <fieldset className="field" aria-describedby={described}>
        <legend>{f.label}</legend>
        <div className="ticks">
          {f.options!.map((o) => <label className="tick" key={o}><input type="checkbox" name={f.name} value={o} defaultChecked={value?.includes(o)} />{o}</label>)}
        </div>
        {foot}
      </fieldset>
    );
  const v = typeof value === "string" ? value : "";
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}{!f.required && !f.hint?.startsWith("Optional") && <span className="hint"> (optional)</span>}</label>
      {f.type === "long" ? <textarea {...common} defaultValue={v} maxLength={3000} />
        : f.type === "select" ? <select {...common} defaultValue={v}><option value="">Choose one</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
        : <input type={f.type} {...common} defaultValue={v} maxLength={300} />}
      {foot}
    </div>
  );
}

type F = { name: string; label: string; kind?: string; options?: string[]; hint?: string; required?: boolean };

export function AdminField({ f, value = "" }: { f: F; value?: string }) {
  const id = `f-${f.name}`;
  const hint = f.hint && <span className="hint" id={`${id}-h`}>{f.hint}</span>;
  const p = { id, name: f.name, "aria-describedby": f.hint ? `${id}-h` : undefined };
  if (f.kind === "check") return <label className="tick"><input type="checkbox" name={f.name} value="yes" defaultChecked={value === "yes"} />{f.label}</label>;
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}{f.required && <span className="hint"> (needed to publish)</span>}</label>
      {f.kind === "long" ? <textarea {...p} defaultValue={value} rows={f.name.endsWith("body") ? 18 : 5} />
        : f.kind === "select" ? <select {...p} defaultValue={value}>{!f.options!.includes("") && !value && <option value="">Choose one</option>}{f.options!.map((o) => <option key={o} value={o}>{o || "None"}</option>)}</select>
        : f.kind === "image" || f.kind === "file" ? (
          <>
            <input type="file" {...p} accept={f.kind === "image" ? "image/jpeg,image/png,image/webp" : "application/pdf"} />
            {value && <span><a href={`/media/${value}`} target="_blank" rel="noreferrer">Current file</a><label className="tick"><input type="checkbox" name={`${f.name}-remove`} value="yes" />Remove it</label></span>}
          </>
        )
        : <input type={f.kind === "date" || f.kind === "time" ? f.kind : "text"} {...p} defaultValue={value} />}
      {hint}
    </div>
  );
}

"use client";
import { startTransition, useActionState, type ReactNode } from "react";
import type { Result } from "@/app/admin/actions";

/** Submits without React's automatic form reset, so nothing typed is lost when there is an error. */
export function AdminForm({ action, button, children, quiet }: { action: (p: Result, fd: FormData) => Promise<Result>; button: string; children: ReactNode; quiet?: boolean }) {
  const [state, run, busy] = useActionState(action, {});
  return (
    <form className="site" action={run} onSubmit={(e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      startTransition(() => run(fd));
    }}>
      {children}
      <div aria-live="polite">{state.error ? <p className="err">{state.error}</p> : state.ok ? <p><strong>{state.ok}</strong></p> : null}</div>
      <div><button className={quiet ? "btn line dark" : "btn"} disabled={busy}>{busy ? "Working" : button}</button></div>
    </form>
  );
}

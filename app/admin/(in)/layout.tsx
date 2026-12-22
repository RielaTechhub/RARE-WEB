import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { itemTypes } from "@/lib/types";
import { logout } from "../actions";

export default async function Inside({ children }: { children: React.ReactNode }) {
  const u = await requireUser();
  const has = (r: string) => (u.roles as string[]).includes(r);
  return (
    <div className="admin">
      <aside className="night">
        <Link href="/admin"><strong>R.A.R.E. team area</strong></Link>
        {(has("enquiries") || has("support")) && <><p>Enquiries</p><Link href="/admin/enquiries">Inbox</Link></>}
        {has("editor") && <><p>Website</p>{itemTypes.map((t) => <Link key={t.id} href={`/admin/content/${t.id}`}>{t.title}</Link>)}</>}
        {(has("editor") || has("admin")) && <Link href="/admin/text">Page text and settings</Link>}
        <p>{u.name}</p>
        {has("admin") && <Link href="/admin/users">Team access</Link>}
        <Link href="/admin/account">Change password</Link>
        <Link href="/">View website</Link>
        <form action={logout} style={{ marginTop: 14 }}><button className="btn line">Sign out</button></form>
      </aside>
      <main>{children}</main>
    </div>
  );
}

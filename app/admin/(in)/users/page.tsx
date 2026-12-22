import { AdminForm } from "@/components/AdminForm";
import { requireUser, roles } from "@/lib/auth";
import { q } from "@/lib/db";
import { addUser, saveUser } from "../../actions";

const RoleBoxes = ({ has = [] }: { has?: string[] }) => (
  <fieldset className="field"><legend>Access</legend>
    {Object.entries(roles).map(([r, text]) => <label className="tick" key={r}><input type="checkbox" name="roles" value={r} defaultChecked={has.includes(r)} /><span><strong>{r}</strong><br />{text}</span></label>)}
  </fieldset>
);

export default async function Users() {
  await requireUser("admin");
  const users = await q<{ id: string; name: string; email: string; roles: string[]; active: boolean }>("select id::text, name, email, roles, active from users order by name");
  return (
    <>
      <h1>Team access</h1>
      <p>Give each person only what they need. Give the support role only to people named to answer private support requests.</p>
      {users.map((u) => (
        <details key={u.id} className="notice"><summary><strong>{u.name}</strong> ({u.email}): {u.active ? u.roles.join(", ") || "no access" : "signed out and blocked"}</summary>
          <AdminForm action={saveUser.bind(null, u.id)} button="Save">
            <RoleBoxes has={u.roles} />
            <label className="tick"><input type="checkbox" name="active" value="yes" defaultChecked={u.active} />Can sign in</label>
            <div className="field"><label htmlFor={`p${u.id}`}>New password</label><input id={`p${u.id}`} name="password" type="password" autoComplete="new-password" /><span className="hint">Leave blank to keep the current one.</span></div>
          </AdminForm></details>
      ))}
      <h2>Add someone</h2>
      <AdminForm action={addUser} button="Add person">
        <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="off" /></div>
        <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="off" /></div>
        <div className="field"><label htmlFor="password">First password</label><input id="password" name="password" type="password" autoComplete="new-password" /><span className="hint">At least 12 characters</span></div>
        <RoleBoxes />
      </AdminForm>
    </>
  );
}

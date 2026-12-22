import { AdminForm } from "@/components/AdminForm";
import { requireUser } from "@/lib/auth";
import { changePassword } from "../../actions";

export default async function Account() {
  await requireUser();
  return (
    <><h1>Change password</h1>
      <AdminForm action={changePassword} button="Change password">
        <div className="field"><label htmlFor="current">Current password</label><input id="current" name="current" type="password" autoComplete="current-password" /></div>
        <div className="field"><label htmlFor="password">New password</label><input id="password" name="password" type="password" autoComplete="new-password" /><span className="hint">At least 12 characters. This signs you out everywhere else.</span></div>
      </AdminForm></>
  );
}

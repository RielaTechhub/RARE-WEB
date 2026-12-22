import Image from "next/image";
import { redirect } from "next/navigation";
import { AdminForm } from "@/components/AdminForm";
import { hasDatabase, isReady } from "@/lib/db";
import logo from "@/public/rare-logo.png";
import { setup } from "../actions";

export default async function Setup() {
  if (await isReady()) redirect("/admin/login");
  const can = hasDatabase() && process.env.SETUP_CODE;
  return (
    <main className="gate"><Image src={logo} alt="R.A.R.E. Initiative" /><h1>Set up the team area</h1>
      {!can ? <p>The database is not connected yet. Add DATABASE_URL and SETUP_CODE to the hosting settings, then redeploy.</p> : (
        <><p>This creates the first administrator and copies the starter content into the database. It can be done only once.</p>
          <AdminForm action={setup} button="Create administrator">
            <div className="field"><label htmlFor="code">Setup code</label><input id="code" name="code" autoComplete="off" required /></div>
            <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required /></div>
            <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
            <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="new-password" minLength={12} required /><span className="hint">At least 12 characters</span></div>
          </AdminForm></>
      )}</main>
  );
}

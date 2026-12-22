import Image from "next/image";
import { redirect } from "next/navigation";
import { AdminForm } from "@/components/AdminForm";
import { isReady } from "@/lib/db";
import logo from "@/public/rare-logo.png";
import { login } from "../actions";

export default async function Login() {
  if (!(await isReady())) redirect("/admin/setup");
  return (
    <main className="gate"><Image src={logo} alt="R.A.R.E. Initiative" /><h1>Team sign in</h1>
      <AdminForm action={login} button="Sign in">
        <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="username" required /></div>
        <div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
      </AdminForm></main>
  );
}

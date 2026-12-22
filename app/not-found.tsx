import Link from "next/link";
export default function NotFound() {
  return <main className="gate"><h1>Page not found</h1><p>The address may be wrong, or the page may have moved.</p><div className="row"><Link className="btn" href="/">Go to the home page</Link><Link className="btn line dark" href="/get-help">Get help</Link></div></main>;
}

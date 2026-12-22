import Image from "next/image";
import Link from "next/link";
import { LeaveSite, Nav } from "@/components/Nav";
import { getTexts } from "@/lib/content";
import { nav } from "@/lib/site";
import logo from "@/public/rare-logo.png";

const social = [["Facebook", "facebook"], ["Instagram", "instagram"], ["X", "x"], ["LinkedIn", "linkedin"], ["YouTube", "youtube"], ["TikTok", "tiktok"]];

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const t = await getTexts();
  const links = social.filter(([, k]) => /^https?:\/\//.test(t[`social.${k}`]));
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="top">
        <Link className="logo" href="/"><Image src={logo} alt="R.A.R.E. Initiative: Rape Abuse Rejection Experience, home page" priority sizes="196px" /></Link>
        <Link className="btn noprint" href="/get-help">Get help</Link>
      </div>
      <Nav />
      <main id="main">{children}</main>
      <footer>
        <div className="cols">
          <div className="stack">
            <Image src={logo} alt="" sizes="200px" />
            {t["contact.email"] && <a href={`mailto:${t["contact.email"]}`}>{t["contact.email"]}</a>}
            {t["contact.phone"] && <a href={`tel:${t["contact.phone"].replace(/[^+\d]/g, "")}`}>{t["contact.phone"]}</a>}
          </div>
          <ul>{nav.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
          <ul style={{ columns: 1 }}>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/safeguarding">Safeguarding</Link></li>
            {links.map(([l, k]) => <li key={k}><a href={t[`social.${k}`]} rel="noreferrer">{l}</a></li>)}
          </ul>
        </div>
        <p className="soft">This website is not an emergency service. If you or someone else is in immediate danger, contact your local emergency services.</p>
      </footer>
      <LeaveSite />
    </>
  );
}

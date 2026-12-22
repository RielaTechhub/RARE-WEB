"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav" aria-label="Main" data-open={open}>
      <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? "Close menu" : "Menu"}<span className="bars" />
      </button>
      <ul id="menu">
        {nav.map(([label, href]) => (
          <li key={href}>
            <Link href={href} onClick={() => setOpen(false)} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Replaces this page in the tab, so the Back button does not return straight to it. */
export function LeaveSite() {
  return <button type="button" className="leave" onClick={() => window.location.replace("https://www.google.com")}>Leave this site</button>;
}

export function PrintButton() {
  return <button type="button" className="btn line dark noprint" onClick={() => window.print()}>Print or save as PDF</button>;
}

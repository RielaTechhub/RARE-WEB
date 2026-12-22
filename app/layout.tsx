import type { Metadata, Viewport } from "next";
import { Commissioner } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const font = Commissioner({ subsets: ["latin"], variable: "--font", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "R.A.R.E. Initiative", template: "%s | R.A.R.E. Initiative" },
  description: "Awareness, support, education and opportunity for people affected by rape, abuse and rejection.",
  openGraph: { siteName: "R.A.R.E. Initiative", type: "website", locale: "en_GB", images: ["/share.png"] },
};
export const viewport: Viewport = { themeColor: "#34103f" };

export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en-GB" className={font.variable}><body>{children}</body></html>;
}

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000");

export const nav = [
  ["Home", "/"], ["About Us", "/about"], ["Get Help", "/get-help"], ["Learn & Resources", "/learn"],
  ["Our Programmes", "/programmes"], ["Volunteer", "/volunteer"], ["Partner With Us", "/partner"], ["Donate", "/donate"],
  ["Events & Updates", "/events"], ["Our Impact", "/impact"], ["Contact", "/contact"],
] as const;

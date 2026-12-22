# R.A.R.E. Initiative website

Public website and private team area, built with Next.js and Postgres and hosted on Vercel.

## Run it

```sh
npm install
cp .env.example .env.local   # optional: fill in DATABASE_URL and SETUP_CODE
npm run dev
```

Without `DATABASE_URL` the public pages show the starter content and every form stays closed.

## First launch

1. Add `DATABASE_URL` (Neon pooled connection string) and `SETUP_CODE` (any long random text) in Vercel, then redeploy.
2. Open `/admin/setup`, enter the setup code and create the first administrator. This creates the tables and copies in the starter content. It works only once.
3. Fill in **Page text and settings → Contact details and settings**.
4. Under **Team access**, give the `support` role to the people named to answer private support requests.
5. Open the private support form in settings only after the privacy, safeguarding and referral procedures are approved.

## Team roles

| Role | Can do |
| --- | --- |
| admin | Manage team access, contact details and settings |
| editor | Edit page text, articles, programmes, events and impact |
| enquiries | Read and update every enquiry except support requests |
| support | Read and update private support requests |

## Where things are

- `lib/seed.ts`, `lib/texts.ts`: starter content. After setup, edit content in `/admin` instead.
- `lib/types.ts`: content types and their editor fields.
- `lib/forms.ts`: public forms. `lib/submit.ts` checks and saves them.
- `lib/auth.ts`: sign-in, roles and rate limits.
- `lib/db.ts`: database schema.

New enquiries do not send email alerts. Someone needs to check the inbox.

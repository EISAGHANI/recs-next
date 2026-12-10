# RECS website

The website of RECS (Research Evaluation and Consultancy Services), a research, evaluation and
consultancy firm registered in Pakistan and Kenya, with offices in Islamabad and Nairobi (recs.network).
Built with [Next.js](https://nextjs.org) (App Router), TypeScript and Tailwind CSS. Every page is
generated statically from the content files in `src/content/`.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Editing content

All text and lists live in `src/content/`. Pages, navigation, the footer and the home page only
display this data, so you never need to touch a component to change wording.

| File | What it holds |
|------|---------------|
| `company.ts` | Company name, tagline, about text, vision and values, emails, phones, offices, partner organisations, careers intro |
| `services.ts` | The eight services, shown on `/services` (each has an anchor, e.g. `/services#market-research`) |
| `sectors.ts` | The eight sectors of expertise, shown on `/sectors` (anchors like `/sectors#health`) |
| `countries.ts` | Pakistan and Kenya (`/countries/<slug>`), each with its office and team |
| `team.ts` | Founder, Pakistan core team and Kenya team, with bios |
| `navigation.ts` | Main menu and footer links (built from the lists above) |

The logo is `public/recs-logo.png` (also `src/app/icon.png` for the browser tab). Partner organisations are
shown as name tiles; to show their logos instead, add the image files to `public/` and update
`PartnersSection`.

### Placeholders and the launch check

Anything RECS still needs to supply is written as `[[TODO: ...]]` (there are none at the moment).
Before going live, run:

```bash
npm run check:content
```

It lists every remaining placeholder with its file and line and fails until there are none.

## Forms

All forms deliver by email to `info@recs.network` (or `CONTACT_TO_EMAIL`) over SMTP through the Hostinger mailbox:

- **Contact page** (`/contact`): full enquiry form.
- **Enquiry box** in the footer of every page: email and "How can we help?" only.
- **Roster registration** (`/careers`): name, phone, email, location, languages, role, years of experience
  and a CV (PDF, DOC or DOCX up to 4 MB, attached to the email). The 4 MB cap keeps uploads under Vercel's
  4.5 MB request size limit.

## Environment variables

See `.env.example`.

| Variable | Purpose |
|----------|---------|
| `SMTP_USER` | Mailbox that sends the form emails, e.g. `website@recs.network` (Hostinger Email) |
| `SMTP_PASSWORD` | Password for that mailbox. Secret |
| `SMTP_HOST` | Optional, defaults to `smtp.hostinger.com` |
| `SMTP_PORT` | Optional, defaults to `465` (TLS). `587` uses STARTTLS |
| `CONTACT_FROM_EMAIL` | Optional sender, e.g. `RECS Website <website@recs.network>`. Must be the `SMTP_USER` mailbox or its alias. Defaults to `RECS Website <SMTP_USER>` |
| `CONTACT_TO_EMAIL` | Inbox for enquiries (defaults to the company email) |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, e.g. `https://recs.network`, used for canonical links, the sitemap and social previews |

Without `SMTP_USER` and `SMTP_PASSWORD` the forms show visitors an error with the company
email address instead of pretending the message was sent.

## Deployment notes

- The site is designed for Vercel, or any Node host behind a reverse proxy. The contact form limits each
  visitor to 5 messages per 10 minutes (roster registrations: 3), keyed on `x-real-ip`, or failing that the last `x-forwarded-for`
  entry. Make sure your proxy sets one of them (for nginx: `proxy_set_header X-Real-IP $remote_addr;`).
  The limit is kept in memory per server instance, so it slows casual abuse but isn't a firewall.
- Set `NEXT_PUBLIC_SITE_URL` when building for production. The build fails without it (on Vercel the
  production domain is used automatically).
- **Email on Vercel:** in the project's Settings > Environment Variables, add `SMTP_USER` (e.g.
  `website@recs.network`) and `SMTP_PASSWORD` (mark it Sensitive) for Production and Preview, then redeploy.
  Create that mailbox in Hostinger hPanel first (Emails > Email Accounts). `SMTP_HOST`, `SMTP_PORT` and
  `CONTACT_FROM_EMAIL` only need setting to override the defaults. For good deliverability, make sure the
  domain's SPF, DKIM and DMARC records in Hostinger DNS are set as hPanel recommends.

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (if it reports missing pages after deleting a route, run `rm -rf .next`) |
| `npm test` | Unit and component tests (Vitest) |
| `npm run e2e` | End-to-end tests in Chromium (Playwright; builds and starts the site) |
| `npm run check:content` | Launch check for placeholder content |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, unit tests, build and end-to-end tests on every push.

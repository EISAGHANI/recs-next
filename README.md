# RECS Research website

The website of RECS Research, a research and consultancy firm headquartered in Lusaka, Zambia.
Built with [Next.js](https://nextjs.org) (App Router), TypeScript and Tailwind CSS. Every page is
generated statically from the content files in `src/content/`.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Editing content

All text, lists and images live in `src/content/`. Pages, navigation, the footer and the home page only
display this data, so you never need to touch a component to change wording.

| File | What it holds |
|------|---------------|
| `company.ts` | Company name, tagline, description, contact details, principles, stats, team, partners |
| `services.ts` | The six services (one page each under `/services/<slug>`) |
| `sectors.ts` | Health, Education, Agriculture, Development (`/sectors/<slug>`) |
| `countries.ts` | Zambia, Kenya, Rwanda, Zimbabwe (`/countries/<slug>`) |
| `work.ts` | Case studies shown on Our Work and on sector/country pages |
| `careers.ts` | Job openings; jobs past their `closes` date are hidden automatically |
| `articles.ts` | Insights / blog articles (`/blog/<slug>`), newest first |
| `navigation.ts` | Main menu and footer links (built from the lists above) |

Sections whose list is empty (team, partners, stats, case studies) are hidden on the site.

### Placeholders and the launch check

Anything RECS still needs to supply is written as `[[TODO: ...]]`. Stock photos come from
`images.unsplash.com`. Before going live, run:

```bash
npm run check:content
```

It lists every remaining placeholder with its file and line and fails until there are none. Once the real
photos are in `public/`, remove `images.unsplash.com` and `via.placeholder.com` from `next.config.ts`.

## Environment variables

See `.env.example`.

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Secret key for [Resend](https://resend.com), which delivers contact-form enquiries |
| `CONTACT_FROM_EMAIL` | Sender address on a domain verified in Resend, e.g. `RECS Website <website@recsr.com>` |
| `CONTACT_TO_EMAIL` | Inbox for enquiries (defaults to the company email) |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, used for canonical links, the sitemap and social previews |

Without `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` the contact form shows visitors an error with the company
email address instead of pretending the message was sent.

## Deployment notes

- The site is designed for Vercel, or any Node host behind a reverse proxy. The contact form limits each
  visitor to 5 messages per 10 minutes, keyed on `x-real-ip`, or failing that the last `x-forwarded-for`
  entry. Make sure your proxy sets one of them (for nginx: `proxy_set_header X-Real-IP $remote_addr;`).
  The limit is kept in memory per server instance, so it slows casual abuse but isn't a firewall.
- Set `NEXT_PUBLIC_SITE_URL` when building for production. The build fails without it (on Vercel the
  production domain is used automatically).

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

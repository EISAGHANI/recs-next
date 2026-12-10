# RECS Professional Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the existing `recs-next` prototype into a professional, launch-ready website for RECS, a research and consultancy firm. Every page should have real structure, the contact form should actually deliver enquiries, and the site should have SEO basics and automated tests.

**Architecture:** All site content (services, sectors, countries, team, case studies, jobs, articles, company facts and navigation) moves into one typed module, `src/content/`. Pages, navigation, the footer and home sections only render that data, so editing copy never means editing components. Detail pages use Next.js App Router dynamic segments with `generateStaticParams` and `dynamicParams = false`, so the whole site is statically generated. The contact form posts to a route handler that validates input, rate-limits requests, drops bot submissions and sends email through the Resend REST API.

**Tech Stack:** Next.js 15 (App Router), React 18, TypeScript 5, Tailwind CSS 3, lucide-react, framer-motion (existing). Added for development only: Vitest, @testing-library/react, jsdom and @playwright/test.

**Spec:** There is no separate spec document. This plan follows the user's request ("a professional website for our company RECS, which provides consultancy services") and the "Next Steps" list in `COMPARISON_M31R.md`. The goals are:
1. Every page in the navigation has real structured content. There are no one-line stub pages.
2. The contact form delivers enquiries by email. It never reports success when nothing was sent.
3. Content is defined once and shared by pages, navigation, the footer and the home page.
4. SEO basics: metadata for each page, canonical URLs, `sitemap.xml`, `robots.txt` and Organization JSON-LD.
5. Old URLs keep working through permanent redirects.
6. Unit tests, end-to-end smoke tests and CI run on every push.

## Global Constraints

- **No invented facts.** Draft copy may describe what a service generally is. Any company-specific fact (phone numbers, people, clients, project names, years, statistics, office details) must be written as a string starting with `[[TODO:` (for example `'[[TODO: Lusaka office phone]]'`) until the user supplies it.
- Existing true facts can be reused as they are: company name `RECS Research`, tagline `Data, Research & Insights for Sustainable Impact`, address `69 Chitimukulu Road, PHI, Lusaka, Zambia`, email `info@RECSr.com`, careers email `careers@RECSr.com`, countries Zambia, Kenya, Rwanda and Zimbabwe, and sectors Health, Education, Agriculture and Development.
- Brand colour comes from the `primary-*` Tailwind tokens in `tailwind.config.ts` (teal `#14b8a6`/`#0d9488`), with `secondary-*` (amber) as the accent. Replace every `blue-*` class in touched components with `primary-*`.
- Reuse `src/components/ui/Container.tsx`, `src/components/shared/SectionHeader.tsx` and `cn()` from `src/lib/utils.ts`.
- Dynamic route pages use the Next 15 signature `({ params }: { params: Promise<{ slug: string }> })` and must `await params`.
- No new runtime dependencies. Email goes through `fetch` to `https://api.resend.com/emails`.
- Environment variables: `RESEND_API_KEY` (secret), `CONTACT_TO_EMAIL` (defaults to `COMPANY.email`), `CONTACT_FROM_EMAIL` (required, a sender on a domain verified in Resend), and `NEXT_PUBLIC_SITE_URL` (defaults to `http://localhost:3000`). Document all of them in `.env.example`.
- Playwright: in the Claude cloud container a Chromium build already exists. If `@playwright/test`'s browser is missing, launch with `executablePath: '/opt/pw-browsers/chromium'` through `PW_CHROMIUM_PATH`, and do not run `playwright install` there. CI runs `npx playwright install --with-deps chromium`.
- Every task ends with these passing: `npm run lint && npm run typecheck && npm test && npm run build`.

## Review Focus

1. **Email provider unconfigured or down in production.** The visitor must see an error that shows `info@RECSr.com` as a fallback, the form must keep what they typed, and the site must never show "sent". Covered by Task 3 tests `returns 503 when email is not configured`, `returns 502 when provider fails` and `keeps input and shows fallback email on server error`.
2. **Unknown slug** (for example `/services/foo` or `/countries/uganda`). The visitor should get a branded 404 page that still has the header and footer, not a crash and not an empty template. Covered by the Task 4 not-found page and the Task 9 e2e test `unknown slugs return 404`.
3. **Old or bookmarked URLs** (`/evaluation`, `/implementation`, `/technical-assistance`, `/data-collection`, `/company`). These should permanently redirect to their new pages. Covered by Task 4 and Task 6 redirect entries and the Task 9 e2e test `legacy URLs redirect`.
4. **Spam and abuse on the contact form.** A filled honeypot is silently dropped, messages over 5000 characters are rejected, and a sixth request from one IP within 10 minutes gets a 429. Covered by Task 3 tests.
5. **Phone-sized screen (375px wide).** The menu opens, every sector and country link can be reached, and there is no horizontal scrolling. Covered by the Task 9 e2e test `mobile navigation reaches every link`.

---

## File Structure

```
src/content/
  types.ts          # all content interfaces (replaces src/types/index.ts)
  company.ts        # COMPANY, TEAM, PARTNERS, STATS
  services.ts       # SERVICES
  sectors.ts        # SECTORS
  countries.ts      # COUNTRIES
  work.ts           # CASE_STUDIES
  careers.ts        # JOBS
  articles.ts       # ARTICLES (blog / insights)
  navigation.ts     # NAVIGATION, FOOTER_GROUPS
  index.ts          # re-exports + get*BySlug helpers
src/lib/
  contact.ts        # validateContact
  email.ts          # sendContactEmail + error classes
  rate-limit.ts     # createRateLimiter
  seo.ts            # SITE_URL, pageMetadata, organizationJsonLd
src/components/page/
  PageHero.tsx      # title/summary/image banner for inner pages
  CtaBanner.tsx     # "Discuss a project" → /contact
  CardGrid.tsx      # linked card grid used by index pages
src/app/
  services/page.tsx, services/[slug]/page.tsx
  sectors/page.tsx, sectors/[slug]/page.tsx
  countries/page.tsx, countries/[slug]/page.tsx
  about/page.tsx, our-work/page.tsx, careers/page.tsx
  blog/page.tsx, blog/[slug]/page.tsx
  not-found.tsx, sitemap.ts, robots.ts
scripts/check-content.mjs  # launch gate: fails on [[TODO or unsplash
e2e/site.spec.ts           # Playwright smoke tests
.github/workflows/ci.yml
```

Deleted: `src/lib/constants.ts`, `src/types/index.ts`, `src/components/Button.tsx`, `src/app/api/hello/`, `src/app/company/`, `src/app/{data-collection,evaluation,implementation,technical-assistance}/`, `src/app/sectors/{health,education,agriculture,development}/`, `src/app/countries/{zambia,kenya,rwanda,zimbabwe}/`, `src/app/blog/[slug]/` (stub, replaced), and any of `src/components/ui/{TeamCard,ProjectCard,TestimonialCard,Card}.tsx` and `src/components/shared/AnimatedCard.tsx` that `grep` still shows as unimported after Task 7.

---

### Task 1: Test tooling and CI

**Files:**
- Modify: `package.json`, `.gitignore`
- Create: `vitest.config.mts`, `vitest.setup.ts`, `src/lib/utils.test.ts`, `.github/workflows/ci.yml`

**Interfaces:**
- Produces: npm scripts `test` (`vitest run`), `test:watch`, `typecheck` (`tsc --noEmit`), `e2e` (`playwright test`), `check:content` (`node scripts/check-content.mjs`, script added in Task 8). Vitest runs `src/**/*.test.{ts,tsx}` in jsdom with the `@` alias pointing to `src`, and excludes `e2e/**`.

- [ ] **Step 1:** Install dev dependencies: `npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test`.
- [ ] **Step 2: Write a smoke test** `src/lib/utils.test.ts`:

```ts
import { cn, slugify } from '@/lib/utils';
it('slugify', () => expect(slugify('Monitoring & Evaluation')).toBe('monitoring-evaluation'));
it('cn merges tailwind conflicts', () => expect(cn('p-2', 'p-4')).toBe('p-4'));
```

- [ ] **Step 3:** Run `npm test`. Expected: FAIL (no config yet, or the `@` alias cannot be resolved).
- [ ] **Step 4:** Add `vitest.config.mts` (plugin-react, `environment: 'jsdom'`, `setupFiles: ['./vitest.setup.ts']`, alias `@` → `./src`, `include: ['src/**/*.test.{ts,tsx}']`), plus `vitest.setup.ts` importing `@testing-library/jest-dom/vitest`, and the scripts listed above. Add `/test-results/` and `/playwright-report/` to `.gitignore`.
- [ ] **Step 5:** Run `npm test`. Expected: 2 passed.
- [ ] **Step 6:** Add `.github/workflows/ci.yml`. On push and pull_request it uses Node 20 and runs `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, then `npx playwright install --with-deps chromium` and `npm run e2e`. The e2e step is added in Task 9, so leave it commented out until then.
- [ ] **Step 7:** Commit: `chore: add vitest, typecheck script and CI workflow`.

---

### Task 2: Typed content module

**Files:**
- Create: `src/content/{types,company,services,sectors,countries,work,careers,articles,navigation,index}.ts`, `src/content/content.test.ts`

**Interfaces:**
- Produces (in `src/content/types.ts`):

```ts
export type IconName = 'search' | 'database' | 'bar-chart' | 'activity' | 'wrench' | 'clipboard-check'
  | 'heart-pulse' | 'graduation-cap' | 'sprout' | 'trending-up';
export interface ImageRef { src: string; alt: string }
export interface Service { slug: string; title: string; summary: string; icon: IconName; body: string[]; deliverables: string[] }
export interface Sector { slug: string; title: string; summary: string; icon: IconName; image: ImageRef; body: string[]; focusAreas: string[] }
export interface Country { slug: string; name: string; flag: string; summary: string; image: ImageRef; body: string[]; isHeadquarters: boolean }
export interface TeamMember { name: string; role: string; bio: string; photo?: ImageRef }
export interface CaseStudy { slug: string; title: string; client: string; sector: string; country: string; year: number | string; summary: string; outcomes: string[] }
export interface JobOpening { title: string; location: string; type: 'Full-time' | 'Contract' | 'Consultancy'; closes: string; description: string }
export interface Article { slug: string; title: string; date: string; location: string; image: ImageRef; summary: string; body: string[] }
export interface NavItem { label: string; href: string; children?: NavItem[] }
export interface Company { name: string; shortName: string; tagline: string; description: string; email: string; careersEmail: string; phone: string; address: string; founded: string; social: { linkedin?: string; x?: string } }
export interface Stat { label: string; value: string }
```

- Produces (from `src/content/index.ts`): `COMPANY: Company`, `TEAM: TeamMember[]`, `PARTNERS: { name: string; logo?: ImageRef }[]`, `STATS: Stat[]`, `SERVICES: Service[]`, `SECTORS: Sector[]`, `COUNTRIES: Country[]`, `CASE_STUDIES: CaseStudy[]`, `JOBS: JobOpening[]`, `ARTICLES: Article[]` (newest first), `NAVIGATION: NavItem[]`, `FOOTER_GROUPS: { title: string; links: NavItem[] }[]`, and `getServiceBySlug`, `getSectorBySlug`, `getCountryBySlug`, `getArticleBySlug`, each `(slug: string) => T | undefined`.
- Fixed slugs: services `research-consulting`, `data-collection`, `data-analysis`, `monitoring-evaluation`, `implementation`, `technical-assistance`. Sectors `health`, `education`, `agriculture`, `development`. Countries `zambia` (the only `isHeadquarters: true`), `kenya`, `rwanda`, `zimbabwe`. Articles: the 3+ publications currently hard-coded in `src/components/home/PublicationsSection.tsx`, keeping their slugs, titles, dates and locations, with `body` as `[[TODO:` markers.
- `NAVIGATION`: Home `/`, About `/about`, Services `/services` (children are the six services at `/services/<slug>`), Sectors `/sectors` (children), Countries `/countries` (children), Our Work `/our-work`, Insights `/blog`, Careers `/careers`, Contact `/contact`.
- `COMPANY.phone`, `TEAM`, `PARTNERS`, `STATS`, `CASE_STUDIES` and `founded` hold `[[TODO:` values. `JOBS` is `[]`. Images keep their current Unsplash URLs for now, each with meaningful `alt` text.

- [ ] **Step 1: Write the failing tests** in `src/content/content.test.ts`:
  - `slugs are unique within each collection` (services, sectors, countries, articles, case studies)
  - `slugs are url-safe`: each slug equals `slugify(slug)`
  - `every entry has non-empty title/summary and alt text` for every `ImageRef`
  - `exactly one headquarters`: `COUNTRIES.filter(c => c.isHeadquarters).map(c => c.slug)` equals `['zambia']`
  - `lookups`: `getServiceBySlug('data-collection')?.title` equals `'Data Collection'`, and `getServiceBySlug('nope')` is `undefined`
  - `articles are sorted newest first` by `Date.parse(date)`
- [ ] **Step 2:** Run `npx vitest run src/content`. Expected: FAIL (module not found).
- [ ] **Step 3:** Create the content files. Copy existing copy from `src/lib/constants.ts`, the home sections and the stub pages, and follow the no-invented-facts constraint.
- [ ] **Step 4:** Run `npx vitest run src/content`. Expected: all pass.
- [ ] **Step 5:** Commit: `feat(content): add typed single-source content module`.

---

### Task 3: Contact form that really delivers

**Files:**
- Create: `src/lib/contact.ts`, `src/lib/email.ts`, `src/lib/rate-limit.ts`, `.env.example`, and tests `src/lib/contact.test.ts`, `src/lib/email.test.ts`, `src/lib/rate-limit.test.ts`, `src/app/api/contact/route.test.ts`, `src/components/ui/ContactForm.test.tsx`
- Modify: `src/app/api/contact/route.ts`, `src/components/ui/ContactForm.tsx`

**Interfaces:**
- Consumes: `COMPANY.email` from `@/content`.
- Produces:

```ts
// contact.ts
export interface ContactMessage { name: string; email: string; phone?: string; subject: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;
export function validateContact(input: unknown): { ok: true; data: ContactMessage; isBot: boolean } | { ok: false; errors: ContactErrors };
// email.ts
export class EmailNotConfiguredError extends Error {}
export class EmailSendError extends Error {}
export function sendContactEmail(msg: ContactMessage, opts?: { fetchImpl?: typeof fetch; env?: Record<string, string | undefined> }): Promise<void>;
// rate-limit.ts
export function createRateLimiter(o: { limit: number; windowMs: number }): (key: string, now?: number) => boolean; // true = allowed
```

- Validation rules (all values trimmed): `name` 2–100 characters; `email` matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` and is at most 254 characters; `phone` optional, at most 30 characters, only `[0-9 +()-]`; `subject` 3–150 characters; `message` 10–5000 characters. A non-empty honeypot field `website` sets `isBot: true`. Input that is not an object fails with `errors: { message: 'Invalid request' }`.
- Email: `POST https://api.resend.com/emails`, `Authorization: Bearer ${RESEND_API_KEY}`, body `{ from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL ?? COMPANY.email, reply_to: msg.email, subject: 'Website enquiry: ' + msg.subject, text }`. `text` lists name, email, phone (or "—") and the message in plain text, with no HTML, so there is nothing to escape. A missing key or from-address throws `EmailNotConfiguredError`, and a non-2xx response throws `EmailSendError`.
- Route `POST /api/contact`: client IP from the first entry of `x-forwarded-for`, else `'unknown'`. A module-level limiter of 5 requests per 10 minutes returns **429** `{ error }` when exceeded. Unparseable JSON or invalid input returns **400** `{ errors }`. `isBot` returns **200** `{ message: 'Message sent' }` without sending. `EmailNotConfiguredError` returns **503**, any other send error returns **502**, and success returns **200**. Errors are logged with `console.error`, but message bodies are never logged.

- [ ] **Step 1: Write the failing tests:**
  - `contact.test.ts`: `accepts a valid message and trims fields`, `rejects short name / bad email / 5001-char message with field errors`, `phone is optional but rejects letters`, `flags honeypot as bot`, `rejects non-object input`.
  - `email.test.ts`: `posts to Resend with reply_to and text body` (asserts the URL, the auth header and that `JSON.parse(body).reply_to === msg.email`), `throws EmailNotConfiguredError without key`, `throws EmailSendError on 500`.
  - `rate-limit.test.ts`: `allows 5 then blocks the 6th within window` and `allows again after windowMs`, both using an explicit `now`.
  - `route.test.ts` (mock `@/lib/email` with `vi.mock`, build requests with `new Request(...)`, reset modules between tests so each gets a fresh limiter): `returns 400 with field errors`, `returns 400 on malformed JSON`, `returns 200 and does not send for bots`, `returns 503 when email is not configured`, `returns 502 when provider fails`, `returns 429 on 6th request from same IP`, `returns 200 on success`.
  - `ContactForm.test.tsx` (stub global `fetch`): `shows field errors returned by a 400`, `keeps input and shows fallback email on server error` (expects the text `info@RECSr.com`, and the name field keeps its value), `clears form and shows persistent success message on 200`, `disables submit while sending`.
- [ ] **Step 2:** Run `npm test`. Expected: the new tests FAIL.
- [ ] **Step 3:** Implement `contact.ts`, `email.ts`, `rate-limit.ts` and the route to these interfaces.
- [ ] **Step 4:** Update `ContactForm.tsx`: a hidden honeypot input `name="website"` (`tabIndex={-1}`, `autoComplete="off"`, `aria-hidden`, visually hidden); field errors shown under each input and linked with `aria-describedby`; a status region with `role="status"` and `aria-live="polite"`; the success message stays until the next edit (remove the 3-second `setTimeout` resets); the error message includes a `mailto:` link to `COMPANY.email`; `primary-*` colours.
- [ ] **Step 5:** Add `.env.example` with the four variables and a comment on each.
- [ ] **Step 6:** Run `npm test`. Expected: all pass.
- [ ] **Step 7:** Commit: `feat(contact): validate, rate-limit and deliver enquiries via Resend`.

---

### Task 4: Page building blocks and Services pages

**Files:**
- Create: `src/components/page/{PageHero,CtaBanner,CardGrid}.tsx`, `src/components/page/CardGrid.test.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/not-found.tsx`, `src/app/services/services.test.tsx`
- Modify: `src/app/services/page.tsx`, `next.config.ts`
- Delete: `src/app/{data-collection,evaluation,implementation,technical-assistance}/`

**Interfaces:**
- Consumes: `SERVICES`, `getServiceBySlug` and `IconName` from `@/content`.
- Produces:

```ts
PageHero(props: { eyebrow?: string; title: string; summary: string; image?: ImageRef }): JSX.Element // the page's single <h1>
CtaBanner(props: { title?: string; text?: string }): JSX.Element // defaults: "Have a project in mind?" / button "Talk to us" → /contact
CardGrid(props: { items: { href: string; title: string; summary: string; icon?: IconName; image?: ImageRef }[] }): JSX.Element
iconFor(name: IconName): LucideIcon // exported from CardGrid.tsx; maps every IconName to a lucide icon
```

- `/services/[slug]` exports `generateStaticParams` (every service slug), `dynamicParams = false` and `generateMetadata` (title = service title, description = summary). It calls `notFound()` for an unknown slug. Layout: PageHero, then the `body` paragraphs, then a "What you get" list of `deliverables`, then "Other services" links, then CtaBanner.
- `/services` uses PageHero, then CardGrid of all services, then CtaBanner.
- `next.config.ts` gets an `async redirects()` with `permanent: true` entries: `/data-collection` → `/services/data-collection`, `/evaluation` → `/services/monitoring-evaluation`, `/implementation` → `/services/implementation`, `/technical-assistance` → `/services/technical-assistance`.
- `not-found.tsx`: heading "Page not found", plus links to `/`, `/services` and `/contact`.

- [ ] **Step 1: Write the failing tests:**
  - `CardGrid.test.tsx`: `renders one link per item with its href and title` and `iconFor returns a component for every IconName`. Write the IconName list out in the test as a literal array.
  - `services.test.tsx`: `generateStaticParams returns all six slugs`, and `generateMetadata` for `data-collection` has a title equal to `'Data Collection'`. Import these from the page module. Do not render async server components in Vitest; Task 9 covers rendering.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the components, the pages, not-found and the redirects. Delete the old service stub folders.
- [ ] **Step 4:** Run `npm test && npm run build`. Expected: pass, and the build lists `/services/[slug]` with 6 static paths (●).
- [ ] **Step 5:** Commit: `feat(services): service index and detail pages with legacy redirects`.

---

### Task 5: Sectors and Countries pages

**Files:**
- Create: `src/app/sectors/page.tsx`, `src/app/sectors/[slug]/page.tsx`, `src/app/countries/page.tsx`, `src/app/countries/[slug]/page.tsx`, `src/app/sectors/sectors.test.ts`, `src/app/countries/countries.test.ts`
- Delete: the eight static stub folders under `src/app/sectors/` and `src/app/countries/`

**Interfaces:**
- Consumes: `PageHero`, `CardGrid`, `CtaBanner` (Task 4); `SECTORS`, `COUNTRIES`, `CASE_STUDIES`, `getSectorBySlug`, `getCountryBySlug` (Task 2).
- The same page contract as Task 4 (`generateStaticParams`, `dynamicParams = false`, `generateMetadata`, `notFound()`).
- Sector detail: PageHero with image, then body, then "Focus areas" (`focusAreas`), then case studies where `cs.sector === slug` (the section is hidden when there are none), then CtaBanner.
- Country detail: PageHero with the flag as `eyebrow` and the image, then body. The headquarters country also shows `COMPANY.address`. Then case studies where `cs.country === slug` (hidden when there are none), then CtaBanner.

- [ ] **Step 1: Write the failing tests:** `generateStaticParams` returns exactly the 4 sector slugs and the 4 country slugs, and `generateMetadata` for `zambia` has a title equal to `'Zambia'`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the pages and delete the stubs. The URLs stay the same, so no redirects are needed.
- [ ] **Step 4:** Run `npm test && npm run build`. Expected: pass, with 4 + 4 static paths.
- [ ] **Step 5:** Commit: `feat: data-driven sector and country pages`.

---

### Task 6: About, Our Work, Careers and Insights pages

**Files:**
- Modify: `src/app/about/page.tsx`, `src/app/our-work/page.tsx`, `src/app/careers/page.tsx`, `next.config.ts`
- Create: `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` (replacing the stub), `src/app/careers/careers.test.tsx`, `src/app/blog/blog.test.ts`
- Delete: `src/app/company/`, `src/app/about/loading.tsx` (the page is static, so a loading state is pointless)

**Interfaces:**
- Consumes: Tasks 2 and 4.
- `/about`: PageHero, then `COMPANY.description`, then mission and approach (reuse the four principles from `ApproachSection`), then `STATS`, then team (rendered from `TEAM`; the section is hidden when `TEAM` is empty), then partners, then CtaBanner.
- `/our-work`: PageHero, then a card for each case study (client, sector, country, year, summary, outcomes). When there are none, show "Case studies coming soon" with a link to `/contact`.
- `/careers`: lists `JOBS` (title, type, location, closing date formatted with `formatDate`, description, and an "Apply" `mailto:${COMPANY.careersEmail}?subject=Application: <title>`). Jobs whose `closes` date has passed are hidden. With no open jobs it shows "No open positions right now", plus an invitation to send a CV to `COMPANY.careersEmail`. Export `openJobs(jobs: JobOpening[], now: Date): JobOpening[]` from `src/app/careers/open-jobs.ts`; Next does not allow extra named exports from `page.tsx`.
- `/blog` lists `ARTICLES` with CardGrid. `/blog/[slug]` follows the Task 4 page contract and shows the date, location, image and body.
- Redirect: `/company` → `/about` (permanent).

- [ ] **Step 1: Write the failing tests:**
  - `careers.test.tsx`: `openJobs hides jobs whose closes date is before now` and `openJobs keeps a job closing today`.
  - `blog.test.ts`: `generateStaticParams` returns every `ARTICLES` slug.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the pages and the redirect, and delete `/company`.
- [ ] **Step 4:** Run `npm test && npm run build`. Expected: pass.
- [ ] **Step 5:** Commit: `feat: about, our work, careers and insights pages`.

---

### Task 7: Header, footer and home page read from content; remove dead code

**Files:**
- Modify: `src/components/layout/{Header,Navigation,Footer}.tsx`, every file in `src/components/home/`
- Create: `src/content/navigation.test.ts`
- Delete: `src/lib/constants.ts`, `src/types/index.ts`, `src/components/Button.tsx`, `src/app/api/hello/`, and unimported card components (check each with `grep -rn "<Name>" src`)

**Interfaces:**
- Consumes: `NAVIGATION`, `FOOTER_GROUPS`, `COMPANY`, `SERVICES`, `SECTORS`, `COUNTRIES`, `TEAM`, `PARTNERS`, `STATS`, `ARTICLES` and `iconFor`.
- `Navigation` renders both desktop and mobile menus from `NAVIGATION`. There are no hard-coded link arrays. Items with `children` become dropdowns, and on desktop the parent label also links to its `href`. The active state is `pathname === href || pathname.startsWith(href + '/')` (except `/`). Dropdowns open with Enter or Space, close with Escape, and set `aria-expanded`.
- `Footer` renders `FOOTER_GROUPS`, plus `COMPANY` contact details (an address line, a `mailto:` link and the phone number, which is omitted while it still starts with `[[TODO:`).
- The home sections (Services, Sectors, Countries, Team, Impact, Partners, Publications) map content arrays instead of local constants. The Team and Partners sections return `null` when their arrays are empty. Publications shows the 3 latest `ARTICLES`, linking to `/blog/<slug>`.

- [ ] **Step 1: Write the failing test** `navigation.test.ts`: `every NAVIGATION and FOOTER_GROUPS href resolves to a route`. A local helper `routeExists(href)` returns true if `src/app${href}/page.tsx` exists (use `fs.existsSync`; `/` maps to `src/app/page.tsx`), or if `href` matches `/(services|sectors|countries|blog)/<slug>` and the slug is in the matching collection. Add a second test: `no hard-coded hrefs remain in Navigation/Footer`, which reads both files and asserts that neither contains `href="/` or `href: '/`.
- [ ] **Step 2:** Run `npx vitest run src/content/navigation.test.ts`. Expected: the second test FAILS against the current hard-coded components.
- [ ] **Step 3:** Rewire the components, switch `blue-*` to `primary-*`, and delete the dead files.
- [ ] **Step 4:** Run `npm run lint && npm run typecheck && npm test && npm run build`. Expected: all pass, and `grep -rn "lib/constants\|@/types" src` returns nothing.
- [ ] **Step 5:** Commit: `refactor: drive navigation, footer and home sections from content`.

---

### Task 8: SEO and the launch content check

**Files:**
- Create: `src/lib/seo.ts`, `src/lib/seo.test.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/sitemap.test.ts`, `scripts/check-content.mjs`
- Modify: `src/app/layout.tsx`, and every page's `metadata`/`generateMetadata` so they use `pageMetadata`

**Interfaces:**

```ts
export const SITE_URL: string; // process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000', trailing slash stripped
export function pageMetadata(o: { title: string; description: string; path: string }): Metadata;
// → { title, description, alternates: { canonical: path }, openGraph: { title, description, url: SITE_URL + path, siteName: COMPANY.name, type: 'website' } }
export function organizationJsonLd(): Record<string, unknown>;
// → { '@context': 'https://schema.org', '@type': 'Organization', name, url: SITE_URL, email, address: { '@type': 'PostalAddress', streetAddress, addressLocality: 'Lusaka', addressCountry: 'ZM' }, areaServed: COUNTRIES names }
```

- `layout.tsx`: `metadata = { metadataBase: new URL(SITE_URL), title: { default: \`${COMPANY.name} | ${COMPANY.tagline}\`, template: \`%s | ${COMPANY.name}\` }, description: COMPANY.description }`, a `<script type="application/ld+json">` with `organizationJsonLd()`, and the Inter font loaded with `next/font/google` (the Tailwind config already names Inter but never loads it).
- `sitemap.ts`: the static routes `/`, `/about`, `/services`, `/sectors`, `/countries`, `/our-work`, `/blog`, `/careers`, `/contact`, plus every detail slug, as absolute URLs. `robots.ts`: allow all and set `sitemap: SITE_URL + '/sitemap.xml'`.
- `scripts/check-content.mjs`: walks `src/content/` and reports every line containing `[[TODO:` or `images.unsplash.com` as `file:line: text`. It exits 1 if anything is found, otherwise prints `Content ready for launch` and exits 0. It is not part of CI; run it before going live.

- [ ] **Step 1: Write the failing tests:**
  - `seo.test.ts`: `pageMetadata sets canonical and absolute og url` (path `/services` gives `openGraph.url === SITE_URL + '/services'`), and `organizationJsonLd lists all four countries`.
  - `sitemap.test.ts`: `includes every static route and detail page`, checking `${SITE_URL}/services/data-collection`, `${SITE_URL}/countries/zimbabwe` and `${SITE_URL}/blog/<first article slug>`, and `has no duplicate URLs`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Implement seo.ts, the sitemap, robots, the layout changes and per-page metadata, then the check script.
- [ ] **Step 4:** Run `npm test && npm run build`, then `npm run check:content`. Expected: tests and build pass, and `check:content` exits 1 and lists the remaining `[[TODO:` items. That is correct until the real content arrives.
- [ ] **Step 5:** Commit: `feat(seo): metadata, sitemap, robots, JSON-LD and content launch check`.

---

### Task 9: End-to-end smoke tests and README

**Files:**
- Create: `playwright.config.ts`, `e2e/site.spec.ts`
- Modify: `.github/workflows/ci.yml` (enable the e2e step), `README.md`

**Interfaces:**
- Consumes: `sitemap()` output (Task 8) as the list of routes; the `/api/contact` contract (Task 3).
- `playwright.config.ts`: `webServer: { command: 'npm run build && npm run start', port: 3000, reuseExistingServer: !process.env.CI }`; a Chromium project, using `launchOptions.executablePath = process.env.PW_CHROMIUM_PATH` when that is set; `trace: 'off'`.

- [ ] **Step 1: Write the tests** in `e2e/site.spec.ts`:
  - `every sitemap URL renders with one h1 and no console errors`: fetch `/sitemap.xml`, visit each `<loc>` path, and assert `page.locator('h1')` has a count of 1 and no `console` events of type `error`.
  - `unknown slugs return 404`: `/services/foo` and `/countries/uganda` return status 404 and show "Page not found".
  - `legacy URLs redirect`: `/evaluation` ends at `/services/monitoring-evaluation`, `/company` ends at `/about`, and `/data-collection` ends at `/services/data-collection`.
  - `contact form success`: use `page.route('/api/contact')` to fulfil with 200, fill the valid fields, submit, and expect the success status text.
  - `contact form server error`: fulfil with 503, then expect a visible `info@RECSr.com` link, and the name field keeps its value.
  - `mobile navigation reaches every link` (viewport 375×812): open the menu and assert that a link to each of the four sector and four country pages is visible, possibly after expanding groups. Then assert `document.documentElement.scrollWidth <= 375` on `/`, `/services` and `/contact`.
- [ ] **Step 2:** Run `npm run e2e -- --trace off`. Expected: all pass. If any fail, fix the owning page or component, not the test.
- [ ] **Step 3:** Enable the e2e step in CI. In the README, replace the obsolete folder tree with the `src/content/` layout and a short "Editing content" section: each file, what it holds, the `[[TODO:` convention, `npm run check:content`, the env vars from `.env.example`, and the scripts.
- [ ] **Step 4:** Run `npm run lint && npm run typecheck && npm test && npm run build && npm run e2e -- --trace off`. Expected: all green.
- [ ] **Step 5:** Commit: `test(e2e): smoke-test every route, redirects, contact form and mobile nav`.

---

## Questions to answer before launch (they do not block implementation)

1. **Content:** office phone numbers, team members with photos, clients and partners, case studies, company stats, founding year, and article bodies. All of these are `[[TODO:` markers.
2. **Email:** is Resend acceptable, and which sender address will be verified (for example `website@recsr.com`)?
3. **Domain:** the production URL for `NEXT_PUBLIC_SITE_URL`.
4. **Photography:** real photos to replace the Unsplash images. After that, remove `images.unsplash.com` and `via.placeholder.com` from `next.config.ts`.

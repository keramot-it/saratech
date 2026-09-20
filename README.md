# SARA Tech Limited — Website (Next.js)

Modern corporate website for **SARA Tech Limited**, migrated from WordPress to a
production-ready Next.js application optimized for Cloudflare deployment on
**saratech.com.bd**.

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 · React Hook Form (+ Zod server-side) · Prisma 7 + Neon PostgreSQL
- **Content:** 100% of the valuable WordPress content migrated (services, case studies, offices, brand assets) — see `../analysis/MIGRATION_INVENTORY.md` for the full inventory
- **Performance:** every public page is statically prerendered; images are pre-optimized WebP; scroll animations are dependency-free (IntersectionObserver + CSS); ~120 KB HTML and ~618 KB framework JS per page (~200 KB gzipped); the contact page ships without a validator (Zod runs server-side only)
- **Deploy:** see [CLOUDFLARE_DEPLOYMENT_GUIDE.md](./CLOUDFLARE_DEPLOYMENT_GUIDE.md) for the exact Cloudflare Workers + OpenNext runbook
- **SEO:** Metadata API, Open Graph/Twitter cards, JSON-LD (Organization, Service, CaseStudy, Article, Breadcrumbs), `sitemap.xml`, `robots.txt`, canonical URLs

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, services, secured-software, 98% trust band, process, case studies |
| `/about` | Company story, mission, vision, values, global presence |
| `/services` | All six services |
| `/services/[slug]` | Service detail pages (cloud-devops, software-architecture, digital-product-design, web-app-development, mobile-app-development, software-testing-as-a-service) |
| `/products` | Product listing — the five apps built by SARA Tech |
| `/products/[slug]` | Product detail pages (Ginza Xiaoma, IM Chat, GX Diary, PetPal, Tailorhive) |
| `/projects` | Case study index |
| `/projects/[slug]` | Case studies — challenge, outcome, screenshots |
| `/solutions` | Engagement models + industries |
| `/careers` | Culture, benefits, openings |
| `/contact` | Contact form + all three offices |
| `/schedule-a-meeting` | Calendly booking page (1-hour call) |
| `/build-with-us` | Detailed quotation request form |
| `/privacy-policy` · `/terms` | Legal pages |
| `/admin` | Admin dashboard (login required) |

> There is intentionally **no blog**: WordPress contained zero published posts.

---

## Project structure

```
saratech-next/
├── app/
│   ├── (site)/            # public pages (navbar + footer layout)
│   ├── admin/             # admin dashboard (own layout, JWT-protected)
│   ├── api/               # route handlers (contact, newsletter, admin CRUD)
│   ├── layout.tsx         # root layout: fonts + base metadata
│   ├── sitemap.ts         # sitemap.xml
│   ├── robots.ts          # robots.txt
│   └── not-found.tsx      # custom 404
├── components/
│   ├── ui/                # primitives (button, fields, card, badges, icons)
│   ├── layout/            # navbar, footer, newsletter form
│   ├── forms/             # contact + quotation forms (RHF + Zod)
│   ├── motion/            # scroll-reveal animations (reduced-motion aware)
│   └── admin/             # admin client components
├── sections/              # home page sections + shared section components
├── layouts/               # page-hero, legal-doc renderer, 404 content
├── hooks/                 # useBodyScrollLock, useScrolled
├── lib/
│   ├── content/           # ★ ALL site content as typed TypeScript
│   ├── generated/prisma/  # generated Prisma client (do not edit)
│   ├── prisma.ts          # lazy Prisma client (Neon HTTP adapter)
│   ├── auth.ts            # JWT session helpers (jose)
│   ├── validation.ts      # Zod schemas shared by forms + API
├── prisma/schema.prisma   # database schema
├── public/images/         # optimized assets (WebP + original SVGs)
├── styles/globals.css     # Tailwind v4 theme tokens (brand palette, fonts)
├── types/                 # shared type barrel
├── utils/cn.ts            # class merge helper
├── prisma.config.ts       # Prisma 7 CLI config
├── open-next.config.ts    # OpenNext (Cloudflare) adapter config
├── wrangler.jsonc         # Cloudflare Workers config
└── .env.example           # environment variable template
```

> Tailwind v4 uses CSS-first configuration — design tokens live in
> `styles/globals.css` under `@theme` instead of a `tailwind.config.ts`.

### Editing content

Almost everything is data, not markup:

- **Services** → `lib/content/services.ts`
- **Projects / case studies** → `lib/content/projects.ts`
- **Company info, offices, navigation** → `lib/content/site.ts`
- **About text, values, process, industries** → `lib/content/company.ts`
- **Careers** → `lib/content/careers.ts`
- **Legal pages** → `lib/content/legal.ts`

---

## Local development

Requirements: **Node.js ≥ 20.9**

```bash
# 1. install dependencies
npm install

# 2. configure environment
cp .env.example .env
#    fill in the values (see table below — only NEXT_PUBLIC_SITE_URL is
#    needed for a DB-less preview)

# 3. run the dev server
npm run dev
# → http://localhost:3000
```

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | for forms/admin | Neon PostgreSQL pooled connection string |
| `ADMIN_EMAIL` | for admin | login email for `/admin` |
| `ADMIN_PASSWORD` | for admin | login password for `/admin` |
| `AUTH_SECRET` | for admin | JWT signing secret — `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `NEXT_PUBLIC_SITE_URL` | yes | canonical URL — `https://saratech.com.bd` in production |

Without `DATABASE_URL` the site renders fully; the forms return a polite
"email us directly" response and `/admin` shows a setup notice. Nothing crashes.

---

## Neon PostgreSQL setup

The database stores **contact/quotation messages and newsletter
subscribers**. Public pages never depend on it.

1. **Create the database** — sign up at [neon.tech](https://neon.tech) (free
   tier is plenty), create a project and copy the **pooled** connection string:
   ```
   postgresql://user:password@ep-xxxx-pooler.region.aws.neon.tech/neondb?sslmode=require
   ```
2. **Put it in `.env`** as `DATABASE_URL=...`
3. **Create the tables** — either quick sync:
   ```bash
   npm run db:push
   ```
   or versioned migrations for production:
   ```bash
   npx prisma migrate dev --name init     # creates prisma/migrations
   npm run db:migrate                     # applies migrations on deploy
   ```
4. **Verify** — `npm run db:studio` opens Prisma Studio, or submit the contact
   form locally and watch the message appear at `/admin/messages`.

---

## Admin dashboard

- **URL:** `/admin` — login with `ADMIN_EMAIL` / `ADMIN_PASSWORD`
- **Auth:** JWT (HS256, `jose`) in an httpOnly cookie, 7-day expiry; all
  `/admin/*` and `/api/admin/*` routes are guarded by the proxy
  (formerly middleware) — see `proxy.ts`
- **Features:** overview stats, contact & quotation inbox (read/unread,
  delete), newsletter subscribers

---

## Cloudflare deployment

The app deploys to **Cloudflare's free tier** (Workers with static assets via
the OpenNext adapter — the current official Next.js pipeline, successor to
legacy Pages) and serves **saratech.com.bd**. The repo ships `wrangler.jsonc`
and `open-next.config.ts` already configured, and the full step-by-step guide
lives in **[CLOUDFLARE_DEPLOYMENT_GUIDE.md](./CLOUDFLARE_DEPLOYMENT_GUIDE.md)**
(copy-paste runbook: CLI + Git + GitHub Actions, env vars, Neon, custom domain,
www redirect, post-deploy checklist). Background notes remain in
[DEPLOYMENT.md](./DEPLOYMENT.md).

Quick reference:

```bash
npx wrangler login   # once
npm run deploy       # build with OpenNext + deploy to Cloudflare
npm run preview      # local production preview on Cloudflare's runtime
```

No Node.js server is needed: every public page is prerendered static HTML;
only the form APIs and `/admin` run as serverless functions.

## Useful scripts

| Command | Purpose |
|---|---|
| `npm run dev` | development server |
| `npm run build` | production build (static generation of all public pages) |
| `npm run start` | serve the production build locally |
| `npm run db:push` | sync Prisma schema to the database |
| `npm run db:migrate` | apply versioned migrations |
| `npm run db:studio` | Prisma Studio GUI |
| `npm run preview` | local Cloudflare Workers runtime preview |
| `npm run deploy` | build + deploy to Cloudflare Workers |

---

## Security & performance notes

- **Security headers** (`X-Frame-Options: DENY`, `nosniff`, HSTS, Referrer-Policy, Permissions-Policy) and immutable caching for `/images/*` and `/_next/static/*` are set in `next.config.ts`
- **Admin surface** is double-guarded: the edge proxy (session JWT) plus an in-handler auth check on every admin API route; admin pages are `noindex, nofollow` and excluded in `robots.txt`
- **Forms** validate with Zod on client and server, include a honeypot field, and degrade gracefully when no database is configured
- **Fonts** are self-hosted via `next/font` (swap display, latin subset); **images** are pre-optimized WebP/SVG (no runtime optimizer needed on Cloudflare); **animations** respect `prefers-reduced-motion`

## Migration notes (WordPress → Next.js)

- **Source:** All-in-One WP Migration backup (Dec 2024), 17,617 files +
  79 MB database — extracted and analyzed with the scripts in `../scripts/`
- **Migrated:** all six services and their detail pages, five case studies
  with full narrative + screenshots, about/mission/vision/values, three
  offices with contact details, logo & brand palette (extracted from the
  original logo), all custom illustrations and icons (re-optimized to WebP)
- **Rebuilt rather than copied:** careers (was theme demo content),
  privacy/terms (new, standard text)
- **No blog:** WordPress contained zero published posts, so no blog section
  exists on the new site (removed rather than shown empty, per project decision)
- **Dropped (demo/placeholder content only):** testimonials page, what-we-do
  page, case-study-detail template — all contained unused theme demo text
- **Multilingual:** the WordPress site had Japanese + Chinese translations.
  This build ships English; the content architecture (`lib/content/`) is
  structured so locale variants can be added later with Next.js i18n routing

See `../analysis/MIGRATION_INVENTORY.md` for the complete mapping.

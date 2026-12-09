# Cloudflare Deployment Guide — SARA Tech (saratech.com.bd)

Copy-paste runbook for deploying this Next.js site to **Cloudflare Workers + OpenNext** (Cloudflare's current official Next.js architecture — free tier, no VPS, no Node.js server).

> Verified in this repo: `npm run build` → 0 errors/0 warnings, 39/39 pages ·
> `npx @opennextjs/cloudflare build` → worker bundle + assets produced.

---

## 0. Prerequisites (one-time)

```bash
# Node.js >= 20.9 required
node -v

# in the project root (saratech-next/)
npm ci            # installs deps, generates Prisma client, applies the OpenNext Windows patch
```

All commands below assume you are in the project root (`saratech-next/`).

---

## 1. Environment Variables

### Production values (Cloudflare Dashboard → Workers & Pages → *your worker* → Settings → Variables and Secrets)

| Variable | Type | Value / how to generate |
|---|---|---|
| `DATABASE_URL` | **Secret** | Neon pooled connection string (section 2) |
| `AUTH_SECRET` | **Secret** | `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_EMAIL` | **Secret** | admin login email for `/admin` |
| `ADMIN_PASSWORD` | **Secret** | strong admin password |
| `NEXT_PUBLIC_SITE_URL` | Variable (plain) | `https://saratech.com.bd` |

Important:

- `NEXT_PUBLIC_*` variables are **inlined at build time**. Set them in the
  dashboard **before** the first build (or trigger a rebuild afterwards), or
  metadata/sitemap will carry the fallback URL.
- Do **not** put real secrets in `.env` files that get committed. Locally,
  copy `.env.example` → `.env` (gitignored) and fill the same values.
- `wrangler.jsonc` already declares `NEXT_PUBLIC_SITE_URL` in `vars` for CLI
  deploys; dashboard secrets take precedence for server-side values.

---

## 2. Database / Neon Setup

1. Create a free project at **https://neon.tech** and copy the **pooled**
   connection string (note the `-pooler` hostname — required for serverless):

   ```
   postgresql://USER:PASSWORD@ep-xxxx-pooler.REGION.aws.neon.tech/neondb?sslmode=require
   ```

   The app connects over the Neon HTTP driver (`@prisma/adapter-neon`), which
   is fetch-based — no WebSocket/pgBouncer flags are needed beyond using the
   pooled endpoint.

2. Create the tables (run once from your machine with the same string in `.env`):

   ```bash
   npm run db:push          # quick sync (dev / first deploy)
   # — or, for versioned migrations —
   npx prisma migrate dev --name init   # first time, creates prisma/migrations
   npm run db:migrate                  # on subsequent deploys
   ```

3. Sanity check: `npm run db:studio` (opens Prisma Studio against the DB),
   or simply submit the contact form locally and watch `/admin/messages`.

The site runs **without** the database too (forms show a graceful
"email us directly" notice), so DB setup can follow the first deploy.

---

## 3. Cloudflare Deployment

### Option A — CLI (fastest, from this machine)

```bash
npx wrangler login                              # one-time, opens browser
npm run deploy                                  # = opennextjs-cloudflare build && deploy
# equivalent manual steps:
#   npx @opennextjs/cloudflare build
#   npx wrangler deploy
```

Set the production secrets for CLI deploys either in the dashboard (recommended,
they apply to both paths) or locally before deploying:

```bash
npx wrangler secret put DATABASE_URL
npx wrangler secret put AUTH_SECRET
npx wrangler secret put ADMIN_EMAIL
npx wrangler secret put ADMIN_PASSWORD
```

Local production preview on Cloudflare's runtime (before deploying):

```bash
npm run preview        # opennextjs-cloudflare build + wrangler dev
```

> **Windows note:** the OpenNext build needs the bundled `patch-package` fix
> (directory junctions). It applies automatically during `npm ci`/`npm install`.
> On Cloudflare's Linux builders it is a no-op.

### Option B — Dashboard (Git integration, recommended for CI)

1. Push this repository to GitHub (project root = `saratech-next/` contents).
2. Cloudflare Dashboard → **Workers & Pages → Create → Import a repository**.
3. Build settings (auto-detected; confirm):
   - Framework preset: **Next.js (OpenNext)**
   - Build command: `npx @opennextjs/cloudflare build`
4. Add the environment variables from section 1 **before** the first build.
5. Every push to the connected branch now builds and deploys automatically.

### Option C — GitHub Actions (optional self-managed CI)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloudflare
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx @opennextjs/cloudflare build
        env:
          NEXT_PUBLIC_SITE_URL: https://saratech.com.bd
      - uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          # secrets (DATABASE_URL, AUTH_SECRET, ADMIN_*) stay in the dashboard
```

---

## 4. Custom Domain & DNS — saratech.com.bd

1. Worker → **Settings → Domains & Routes → Add → Custom domain** → enter
   `saratech.com.bd`.
2. If the domain's DNS is already on this Cloudflare account, the record is
   created automatically. Otherwise add at the registrar/DNS:
   - Apex `saratech.com.bd` → **CNAME** to `<worker-name>.<account>.workers.dev`
     (Cloudflare proxies it; apex CNAME is allowed on Cloudflare DNS).
3. Optional canonical `www` → apex redirect:
   Dashboard → **Rules → Redirect Rules → Create rule**
   - When: hostname equals `www.saratech.com.bd`
   - Then: Dynamic redirect → `concat("https://saratech.com.bd", http.request.uri.path)`
     with status **301** and "Preserve query string" enabled.
4. **SSL/TLS → Overview → Full (strict)** (default) — certificates are issued
   automatically within minutes.

---

## 5. Post-Deployment Verification Checklist

Run through every item after the first deploy:

```bash
BASE=https://saratech.com.bd
for p in / /about /services /products /projects /solutions \
         /contact /schedule-a-meeting /build-with-us \
         /privacy-policy /terms /sitemap.xml /robots.txt; do
  curl -s -o /dev/null -w "$p -> %{http_code}\n" "$BASE$p"
done
curl -s -o /dev/null -w "/blog -> %{http_code} (expect 404)\n" "$BASE/blog"
```

- [ ] All listed routes return **200**
- [ ] `/blog` returns **404** (blog intentionally removed)
- [ ] `/admin` redirects to `/admin/login`; login with `ADMIN_EMAIL`/`ADMIN_PASSWORD` works
- [ ] Contact form: submit at `/contact` → appears in `/admin/messages` (verifies Neon writes)
- [ ] Quotation form at `/build-with-us` → appears in `/admin/messages` as `quotation`
- [ ] `/schedule-a-meeting` loads the Calendly widget
- [ ] Footer shows the Bangladesh office (`19, Road - 01, Block-C, Banosree, Rampura, Dhaka-1219`) and `@saratech.com.bd` emails
- [ ] `https://saratech.com.bd/sitemap.xml` lists 28 URLs (no `/blog`), all with the production domain
- [ ] SSL/TLS mode is **Full (strict)**; `https://` canonical redirect works
- [ ] `www.saratech.com.bd` 301-redirects to `saratech.com.bd`

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Forms reply "backend is not configured" | `DATABASE_URL` missing in worker env — add Secret, redeploy |
| Admin login says invalid credentials | `ADMIN_EMAIL`/`ADMIN_PASSWORD` unset at deploy time — set + redeploy |
| Metadata/sitemap shows wrong URL | `NEXT_PUBLIC_SITE_URL` wasn't set at build time — set it, trigger rebuild |
| Windows build fails `EPERM: symlink` | run `npm ci` so the bundled patch applies (see section 3 note) |
| Deploy fails on `prisma generate` | run `npm ci` once locally; commit `package-lock.json` |
| Legacy "Cloudflare Pages" project | current Next.js is not supported there — use the Workers flow in this guide |

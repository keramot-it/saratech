# Cloudflare Deployment Guide — saratech.com.bd

This project deploys to **Cloudflare's free tier** as a Next.js application
served from Cloudflare's edge network with a custom domain.

---

## How this app runs on Cloudflare (important)

Cloudflare's current, officially recommended way to host Next.js is
**Workers with static assets**, built through the OpenNext adapter
(`@opennextjs/cloudflare`). This is the direct successor of "Cloudflare Pages"
for Next.js projects — Cloudflare has frozen feature development on Pages and
routes new Next.js projects to this pipeline. You still get everything you
expect from Pages:

- static assets served free from the edge
- serverless functions for the few dynamic routes (forms, admin)
- free SSL, custom domains, preview deployments and Git integration

**No Node.js server is required.** All public pages are prerendered static
HTML at build time; only these routes run as functions:

| Dynamic routes | Purpose |
|---|---|
| `/api/contact`, `/api/newsletter` | form submissions → Neon PostgreSQL |
| `/api/admin/*` | admin login/logout and message management |
| `/admin/*` | dashboard pages (session cookie) |

Everything else — home, services, projects, products, contact, legal — is static.

---

## Option A — Deploy via the Cloudflare dashboard (recommended)

1. **Push this project to GitHub** (the `saratech-next` folder is the repo root).

2. Cloudflare dashboard → **Workers & Pages → Create application →
   Workers → Import a repository** → select the repo.

3. Build settings (Cloudflare auto-detects Next.js + OpenNext; confirm):
   - **Framework preset:** Next.js (OpenNext)
   - **Build command:** `npx @opennextjs/cloudflare build`
   - **Build watch path:** (default, app root)

4. **Before first deploy, set the environment variables** —
   Workers & Pages → your worker → **Settings → Variables and Secrets**:

   | Variable | Type | Value |
   |---|---|---|
   | `DATABASE_URL` | **Secret** | Neon pooled connection string (see below) |
   | `ADMIN_EMAIL` | Secret | e.g. `sales@saratech.com.bd` |
   | `ADMIN_PASSWORD` | Secret | a strong password |
   | `AUTH_SECRET` | **Secret** | 64-char random hex (command below) |
   | `NEXT_PUBLIC_SITE_URL` | Variable | `https://saratech.com.bd` |

   Generate `AUTH_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   > `NEXT_PUBLIC_*` variables are inlined **at build time**. Add them in the
   > dashboard *before* the first build (or trigger **Retry deployment**
   > afterwards) so the correct site URL lands in the metadata/sitemap.

5. **Create the database tables** (once, from your machine):
   ```bash
   # in the project folder, with the same DATABASE_URL in .env
   npm install
   npm run db:push        # or: npx prisma migrate deploy
   ```

6. Deploy. The URL is live at `<worker-name>.<account>.workers.dev`.

## Option B — Deploy via CLI

```bash
cd saratech-next
npx wrangler login          # opens browser, one-time
npm run deploy              # = opennextjs-cloudflare build && deploy
```

Local production preview on Cloudflare's runtime before deploying:

```bash
npm run preview
```

## Attach the custom domain — saratech.com.bd

1. Worker → **Settings → Domains & Routes → Add → Custom domain**
2. Enter `saratech.com.bd`
3. If the domain's DNS is already on Cloudflare, the CNAME record is created
   automatically. Otherwise, add the DNS record Cloudflare shows you at the
   registrar.
4. Optional: also add `www.saratech.com.bd` and add a redirect rule
   (**Rules → Redirect Rules**) `www.saratech.com.bd/*` →
   `https://saratech.com.bd/$1` with status 301.
5. SSL/TLS mode should be **Full (strict)** — the default. Certificates are
   issued automatically within minutes.

---

## Neon PostgreSQL setup (for the forms + admin)

1. Create a free project at [neon.tech](https://neon.tech).
2. Copy the **pooled** connection string
   (`postgresql://…-pooler.…/neondb?sslmode=require`).
3. Use it as `DATABASE_URL` (locally in `.env`, in Cloudflare as a Secret).
4. `npm run db:push` to create the tables.

The site runs fully without the database — forms show a "email us directly"
notice and `/admin` shows a setup hint — so you can deploy first and add the
database later.

---

## Optional improvements (post-launch)

**Enable the R2 incremental cache** (optional, for future ISR pages):
1. `npx wrangler r2 bucket create saratech-next-opennext-cache`
2. Uncomment the `r2_buckets` block in `wrangler.jsonc`
3. Redeploy

**Rate-limit the contact form** — in the Cloudflare dashboard:
Security → WAF → Rate limiting rules → create a rule for
`/api/contact` (e.g. 10 requests / minute / IP). This complements the
built-in validation and honeypot.

**Purge cached pages** — use Caching → Purge Everything (or Purge by URL)
after significant content updates.

---

## Windows note (patch-package)

Building the OpenNext worker on Windows needs one small patch to `@opennextjs/aws`
(directory-junction symlinks instead of privileged symlinks). It is already
wired in: the patch lives in `patches/` and applies automatically via the
`postinstall` script (`prisma generate && patch-package`). On Linux/macOS and
on Cloudflare's build servers the patch is a harmless no-op for this case
(the platform check only alters Windows behavior).

## Troubleshooting

| Symptom | Fix |
|---|---|
| Forms reply "backend is not configured" | `DATABASE_URL` missing in worker env — add the Secret and redeploy |
| Admin login says invalid credentials | `ADMIN_EMAIL` / `ADMIN_PASSWORD` not set, or set after the deploy — set and redeploy |
| Sitemap/metadata shows wrong URL | `NEXT_PUBLIC_SITE_URL` wasn't set at build time — set it and trigger a rebuild |
| Deploy fails on `prisma generate` | run `npm install` once locally (postinstall generates the client + applies patches), commit lockfile |
| Windows `EPERM: symlink` during OpenNext build | the bundled `patch-package` fix handles it; run `npm install` first so the patch applies |
| Legacy "Pages" project wanted | Cloudflare's Pages Git integration no longer supports current Next.js; create a Workers project as above — the custom domain and free tier behave identically |

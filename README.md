# Classic Steel — website

Website and private admin panel for **Classic Steel — SS Railing & MS Fabrication** (Panzorconi, Cuncolim, Goa). Runs on Cloudflare Workers with D1 (database) and R2 (photo and video storage). Front end: React + Vite. Back end: a Hono Worker.

> **Never commit secrets.** `.dev.vars` must stay in `.gitignore`. Real keys live only in Cloudflare (`wrangler secret put`). Keep this repository **private**.

## What's included

**Public site** (cream theme, optional dark mode)
- **Home:** hero, services, project gallery, video carousel, testimonials, quote band.
- **Services:** managed from the admin panel. Adding a service also adds it to the contact form automatically.
- **Projects** (`/projects`): a **Videos | Photos** toggle (SS Railing is the default category), with a full-screen lightbox. Saved crops are respected.
- **Contact** (`/contact`): the enquiry form opens WhatsApp with the customer's details filled in.
- **Videos:** play from the site's own storage (no embeds). Muted by default; each video has a Sound toggle when the admin allows it.
- **Footer:** WhatsApp, Instagram and Facebook links, and a `/privacy` page.

**Admin** (`/admin`, only on the host named in `ADMIN_HOST`)
- **Dashboard:** visitors, devices, storage and an activity log.
- **Projects & Curation:** upload photos, approve or publish, set crops, resolve unmatched hashtags.
- **Services:** edit text and image, hide or show individual project photos per service, drag to reorder (plus a "Top" button).
- **Videos:** upload (up to 75 MB each), sync from Instagram, drag to reorder, rename, hide, set sound on/off, delete.
- **Testimonials**, **Homepage**, **Festivals**.
- **Admins:** invite admins by email (up to 5). Ownership can be transferred from the same page (see below).

## Deploy (Cloudflare)

1. Install Node.js 20 or later, then `npm install`.
2. Create the database and bucket (once), and copy the D1 `database_id` into `wrangler.toml`:
   ```bash
   npx wrangler d1 create classic-steel-db
   npx wrangler r2 bucket create classic-steel-media
   ```
3. Set the secrets (each command asks for the value; never paste them anywhere else):
   ```bash
   npx wrangler secret put SESSION_SECRET         # long random string
   npx wrangler secret put TOKEN_ENCRYPTION_KEY   # a different long random string
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put INSTAGRAM_APP_SECRET
   npx wrangler secret put ADMIN_OWNER_EMAIL      # email allowed to create the first Owner
   ```
   A name can be a **Secret** or a plain **Variable**, not both. If the dashboard already has a plain variable with the same name, delete it first.
4. Fill in `[vars]` in `wrangler.toml`:
   - `ADMIN_HOST`: the exact host where `/admin` opens, e.g. `classicsteelfabrication.in`. Admin and login routes return 404 on any other host.
   - `INSTAGRAM_APP_ID`, `INSTAGRAM_CONFIG_ID`, `INSTAGRAM_REDIRECT_URI` (`https://<ADMIN_HOST>/api/instagram/callback`).
   - `RESEND_FROM_EMAIL`, e.g. `Classic Steel <no-reply@classicsteelfabrication.in>`, on a domain verified in Resend.
   - `SITE_NAME`, `PHONE`, `MAPS_URL`, `STORAGE_LIMIT_GB` (default cap 5 GB).
   - Dashboard variables win over the file (`keep_vars = true`), so check **Worker → Settings → Variables and Secrets** after changing the file.
5. Apply migrations and deploy:
   ```bash
   npm run db:migrate
   npm run deploy
   ```
   Pushing to GitHub also deploys automatically (Workers Builds). Run `db:migrate` yourself whenever a new file appears in `migrations/`.
6. Open `https://<ADMIN_HOST>/admin/setup` and verify the owner email to create the Owner account.

## Custom domain

1. Add the domain to Cloudflare and change the registrar's nameservers to Cloudflare's. Wait until it shows **Active**.
2. Worker → **Domains & Routes** → **Add Domain** for the apex and `www`. DNS records are created automatically; delete old registrar records first if there's a conflict.
3. Update `ADMIN_HOST` and `INSTAGRAM_REDIRECT_URI` (file and dashboard), then redeploy.
4. Update Meta: Valid OAuth Redirect URI, App domains, Privacy Policy and data-deletion URL (`https://<domain>/privacy`).
5. `workers_dev = false` in `wrangler.toml` turns the old `*.workers.dev` address off.

## Email (Resend)

Verify the domain in Resend (the Cloudflare option adds the DNS records), create a sending API key, store it with `wrangler secret put RESEND_API_KEY`, and set `RESEND_FROM_EMAIL`. If an email can't be sent, the admin panel copies the invite/handover link so you can send it yourself.

## Instagram

Uses Meta **Instagram API with Facebook Login for Business** (unified login). It is selected when `INSTAGRAM_CONFIG_ID` is set.

1. In the admin panel, create a **client link** and send it to the account owner. They open it while logged in to the Classic Steel Instagram account and approve. The developer never needs the client's login.
2. Click **Sync now**. Photos and videos are downloaded into R2 (twice daily on a schedule, and on demand).
3. The Instagram account must be a Business or Creator account, and added as a tester while the Meta app is in Development mode. Switch the app to **Live** for reliability.
4. Instagram withholds the file for videos with licensed music or when reel downloads are off. Those show an explicit message; upload the original file instead.

## Transferring ownership

**Admins** page, two options. Both ask you to type `confirm` before anything happens, and the server checks it too.
- **Hand over ownership:** enter the new person's email. They accept by email and set a password. They become the Owner and you automatically become an Admin. Nothing changes until they accept.
- **Make Owner:** promote an existing admin. They get an email, and you become an Admin immediately.

## Limits worth knowing
- **Videos:** 75 MB maximum each (compressed in the browser first).
- **Storage:** `STORAGE_LIMIT_GB`, 5 GB by default.
- **Admins:** 5 accounts maximum, including pending invitations.
- Free-tier Cloudflare limits apply (Workers requests, D1 reads and writes, R2 storage).

## Local development
```bash
cp .dev.vars.example .dev.vars   # then edit; never commit this file
npm run dev
```

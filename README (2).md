# The Environmental Review

A single-portfolio research magazine with a full admin CMS, built with **Next.js + TypeScript + Tailwind + Prisma + PostgreSQL (Neon) + Auth.js**, deployable on **Vercel**.

The public site is a five-spread digital magazine (Cover → Profile & Education → Research → Publications → Gallery & Contact) preserving the original parchment / bronze / oxblood archival design. Behind it, a password-protected admin CMS lets you edit your profile, education, research, publications, and gallery, and read contact-form submissions — all without touching code.

> **About this build.** This project was generated as complete, ready-to-run source code. The steps below install dependencies, create the database, seed your real content, and deploy. Every route, form, and model is real — there are no placeholder buttons. If a step fails, see **Common errors** at the bottom.

---

## Table of contents

1. [What you need before you start](#1-what-you-need-before-you-start)
2. [Get the code and install dependencies](#2-get-the-code-and-install-dependencies)
3. [Create the database on Neon](#3-create-the-database-on-neon)
4. [Configure environment variables](#4-configure-environment-variables)
5. [Create the database tables (migrations)](#5-create-the-database-tables-migrations)
6. [Load your content (seed)](#6-load-your-content-seed)
7. [Run the site locally](#7-run-the-site-locally)
8. [Add your fieldwork images](#8-add-your-fieldwork-images)
9. [Sign in to the admin CMS](#9-sign-in-to-the-admin-cms)
10. [Deploy to Vercel](#10-deploy-to-vercel)
11. [Run migrations and seed on production](#11-run-migrations-and-seed-on-production)
12. [Connect your domain and HTTPS](#12-connect-your-domain-and-https)
13. [Optional: email notifications with Resend](#13-optional-email-notifications-with-resend)
14. [Project structure](#14-project-structure)
15. [Security notes](#15-security-notes)
16. [Common errors and fixes](#16-common-errors-and-fixes)

---

## 1. What you need before you start

You need accounts and tools. All have free tiers.

| What | Why | Where |
| --- | --- | --- |
| **Node.js 20 or newer** | Runs the app and build | https://nodejs.org (choose "LTS") |
| **Git** | Version control + pushing to GitHub | https://git-scm.com |
| **A GitHub account** | Vercel deploys from a GitHub repo | https://github.com |
| **A Neon account** | Free serverless PostgreSQL database | https://neon.tech |
| **A Vercel account** | Hosting (sign in with GitHub) | https://vercel.com |

Check Node is installed by opening a terminal (Terminal on macOS, Command Prompt / PowerShell on Windows) and running:

```bash
node --version
```

You should see something like `v20.x.x` or higher. If not, install Node from the link above.

> Throughout this guide, commands are shown in `code blocks`. Run them in your terminal one at a time. Lines starting with `#` are comments — you do not need to type those.

---

## 2. Get the code and install dependencies

If you received this project as a folder, open a terminal **inside** the project folder (the one containing `package.json`), then run:

```bash
# Install all dependencies (downloads Next.js, Prisma, etc.)
npm install
```

This takes 1–3 minutes the first time. When it finishes you will see a `node_modules` folder.

If you plan to deploy from GitHub, also initialise a repo and push:

```bash
git init
git add .
git commit -m "Initial commit: The Environmental Review"
# Create an empty repo on GitHub first, then:
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

---

## 3. Create the database on Neon

Neon gives you a free PostgreSQL database that Vercel can talk to directly.

1. Go to https://neon.tech and sign up (sign in with GitHub is easiest).
2. Click **New Project**. Name it `environmental-review`, pick a region close to you (or to Vercel's default, Washington DC / `aws-us-east-1`), and click **Create**.
3. On the project dashboard you will see a **Connection string** that looks like:
   ```
   postgresql://neondb_owner:AbC123...@ep-cool-name-12345-pooler.us-east-1.aws.neon.tech/environmental_review?sslmode=require
   ```
4. Copy this string. You will paste it in the next step.

> Neon's "pooler" connection string (the one with `-pooler` in the host) is the right one to use with Vercel serverless functions. Keep the `?sslmode=require` part.

---

## 4. Configure environment variables

In the project folder, copy the example file:

```bash
cp .env.example .env.local
```

(On Windows PowerShell: `Copy-Item .env.example .env.local`)

Open `.env.local` in a text editor and fill in:

```bash
DATABASE_URL="postgresql://neondb_owner:AbC123...@ep-cool-name-12345-pooler.us-east-1.aws.neon.tech/environmental_review?sslmode=require"

# Generate a random secret (run this in a separate terminal):
#   openssl rand -base64 32
# Paste the output here:
AUTH_SECRET="paste-the-output-here"

AUTH_URL=http://localhost:3000

# Change these before seeding — they become your admin login:
ADMIN_EMAIL="you@example.com"
ADMIN_PASSWORD="a-strong-password-you-choose"

# Leave empty for now:
RESEND_API_KEY=
CONTACT_NOTIFY_TO=

NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Important:** never commit `.env.local`. It is already in `.gitignore`.

To generate `AUTH_SECRET`, run this in a terminal and copy the output:

```bash
openssl rand -base64 32
```

> If `openssl` is not available (some Windows installs), use any long random string of letters, numbers, and symbols — at least 32 characters. Or visit https://generate-secret.vercel.app and copy the value.

---

## 5. Create the database tables (migrations)

Prisma migrations create the actual tables in your Neon database from `prisma/schema.prisma`. Run:

```bash
npx prisma migrate dev --name init
```

**What this does:** creates a `prisma/migrations/` folder, writes a migration file, applies it to Neon, and generates the Prisma client (the typed code the app uses to talk to the database).

**Expected result:** you see `✔ Generated Prisma Client` and `✔ Applied migration "init"` and a new `prisma/migrations/` folder.

> Commit the `prisma/migrations/` folder to git — Vercel needs it to create the same tables in production.

---

## 6. Load your content (seed)

The seed script creates your admin user and fills in your real portfolio content (profile, education, research, publications, gallery, skills). Run it once:

```bash
npm run prisma:seed
```

**Expected result:** a series of `✓` lines ending with `✅ Seed complete. Login at /admin with your admin email.`

> The seed uses the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env.local` to create your admin login. If you want to change them later, change the password inside the admin CMS is not supported yet — instead, change `ADMIN_EMAIL`/`ADMIN_PASSWORD` in `.env.local`, delete the user in `npx prisma studio`, and re-run the seed.

---

## 7. Run the site locally

```bash
npm run dev
```

**Expected result:** a line like `✓ Ready in 1.2s` and `- Local: http://localhost:3000`.

Open http://localhost:3000 in your browser. You should see the magazine loading screen, then the cover spread. Use the arrow buttons, the dots, the left/right edges, the keyboard arrows / spacebar, the scroll wheel, or touch swipes to move between the five spreads.

**Check that the scroll bug is fixed:** on a spread with long content, scroll within the page — it scrolls normally, and only flips to the next spread when you reach the bottom (or to the previous at the top).

To stop the dev server, press `Ctrl + C` in the terminal.

---

## 8. Add your fieldwork images

The seed references four images in `/public/images/`. Drop your real photos into:

```
public/images/
```

Use the exact filenames the seed expects, or edit the image paths in the admin CMS (**Gallery** → edit each item's **Image path**). Supported: `.jpg`, `.jpeg`, `.png`, `.webp`. The cover hero uses `/images/hero photo.jpeg`.

Images are optimised automatically by `next/image`.

> If a file is missing, the page shows a graceful `+` placeholder instead of a broken image — so the site never looks broken while you gather photos.

---

## 9. Sign in to the admin CMS

1. Go to http://localhost:3000/login
2. Sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set.
3. You land on the admin dashboard at http://localhost:3000/admin.

From here you can edit your **Profile** (including social links and competencies as add/remove lists), **Education**, **Research**, **Publications** (with DOIs that become resolvable links), **Gallery**, and read **Messages** submitted through the contact form. Changes appear on the public site immediately.

To test the contact form: open http://localhost:3000/contact, submit a message, then check **Messages** in the admin — it appears there.

---

## 10. Deploy to Vercel

1. Push your code to GitHub (see step 2). Make sure `prisma/migrations/` is committed.
2. Go to https://vercel.com and sign in with GitHub.
3. Click **Add New… → Project**. Import your repository.
4. Vercel auto-detects Next.js. **Do not click Deploy yet** — first set environment variables.
   - Expand **Environment Variables** and add each of these (for the **Production**, **Preview**, and **Development** environments as needed):

     | Name | Value |
     | --- | --- |
     | `DATABASE_URL` | your Neon connection string (the `-pooler` one with `?sslmode=require`) |
     | `AUTH_SECRET` | the same secret you generated locally |
     | `AUTH_URL` | `https://YOUR-DOMAIN` (or leave blank and set after first deploy; see step 12) |
     | `ADMIN_EMAIL` | your admin email |
     | `ADMIN_PASSWORD` | your admin password |
     | `NEXT_PUBLIC_SITE_URL` | `https://YOUR-DOMAIN` |
     | `RESEND_API_KEY` | (optional, leave empty if not using email) |
     | `CONTACT_NOTIFY_TO` | (optional, the email to receive contact notifications) |

5. Under **Build & Output Settings**, set **Build Command** to:
   ```
   npm run build
   ```
   (This runs `prisma generate && prisma migrate deploy && next build`, which applies migrations to Neon at build time.)
6. Click **Deploy**. Vercel builds the app (2–4 minutes). When it finishes, click **Visit** to see your live site.

> If the build fails on `prisma migrate deploy`, it usually means you forgot step 5 (commit `prisma/migrations/`) or `DATABASE_URL` is wrong in Vercel. See **Common errors**.

---

## 11. Run migrations and seed on production

After the first successful deploy, the tables already exist in Neon (migrations ran at build time). Now seed your content into the production database **once**, from your own machine:

```bash
# Temporarily point your local env at the PRODUCTION Neon database:
# (On Windows PowerShell, use $env:DATABASE_URL="..." instead)
export DATABASE_URL="your-production-neon-connection-string"
npm run prisma:seed
```

You now have your admin user and content in production. Visit `https://YOUR-VERCEL-DOMAIN/login` and sign in.

> **Do not** add the seed to the build command. The seed is a one-time operation: it wipes and reloads the list tables (research, publications, etc.), so running it on every build would erase any edits you made through the CMS. Run it manually only when setting up a fresh database.

To change the admin password later: log in to Neon's SQL editor (or `npx prisma studio` with the production `DATABASE_URL`), delete the row in the `User` table, change `ADMIN_PASSWORD` in `.env.local`, and re-run the seed against production.

---

## 12. Connect your domain and HTTPS

1. In Vercel, open your project → **Settings → Domains**.
2. Enter your domain (e.g. `charanbhattarai.com.np`) and click **Add**.
3. Vercel shows you the DNS records to set at your domain registrar (an `A` record or `CNAME`). Add them at your registrar's DNS panel.
4. DNS can take minutes to hours to propagate. Vercel provisions an **HTTPS certificate automatically** (Let's Encrypt) once DNS resolves — you do nothing extra.
5. Once the domain is live and HTTPS works, update these env vars in Vercel to the real URL:
   - `AUTH_URL` = `https://charanbhattarai.com.np`
   - `NEXT_PUBLIC_SITE_URL` = `https://charanbhattarai.com.np`
6. Redeploy (Vercel → Deployments → the latest → **Redeploy**) so the metadata and sitemap use the production URL.

---

## 13. Optional: email notifications with Resend

By default, contact-form submissions are saved to the database and visible in **/admin/messages** — no email is sent. If you want an email notification too:

1. Sign up at https://resend.com (free tier: 100 emails/day).
2. Verify your sending domain (or use the sandbox `onboarding@resend.dev` for testing).
3. In Vercel (and `.env.local`) set:
   - `RESEND_API_KEY` = your Resend API key
   - `CONTACT_NOTIFY_TO` = the email address that should receive notifications
4. Redeploy. New submissions now also email `CONTACT_NOTIFY_TO`.

> The contact route is safe without email: if `RESEND_API_KEY` is missing, the message is still saved to the database and the user still sees a success message.

---

## 14. Project structure

```
the-environmental-review/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, skip link
│   ├── globals.css             # Tailwind + magazine CSS (paper texture, gutter, flip)
│   ├── page.tsx                # Public magazine (5 spreads, server-rendered)
│   ├── not-found.tsx           # 404 page
│   ├── robots.ts / sitemap.ts  # SEO
│   ├── contact/page.tsx        # Contact form page
│   ├── login/page.tsx          # Admin sign-in
│   ├── admin/                  # Auth-gated CMS (dashboard, profile, education,
│   │                           #   research, publications, gallery, messages)
│   └── api/
│       ├── auth/[...nextauth]/ # Auth.js handler
│       ├── contact/            # Public contact form POST
│       └── admin/              # CRUD routes (profile, education, research,
│                               #   publications, gallery, messages)
├── components/
│   ├── magazine/MagazineViewport.tsx   # Spread engine + nav (scroll-bug fixed)
│   ├── content/Sections.tsx            # The 5 spread sections
│   ├── content/ContactForm.tsx         # Contact form (client)
│   ├── admin/                          # AdminShell, CrudManager, ProfileForm,
│   │                                   #   MessagesTable, SignOutButton
│   └── ui/Bits.tsx                     # Reusable archival primitives
├── lib/
│   ├── db.ts                   # Prisma client singleton
│   ├── auth.ts                 # Auth.js config (credentials + admin guard)
│   ├── validators.ts           # Zod schemas for every input
│   ├── crud.ts                 # Shared CRUD helpers + JSON responses
│   ├── portfolio.ts            # Typed data fetcher for the public page
│   └── mail.ts                 # Resend (optional)
├── prisma/
│   ├── schema.prisma           # Database models
│   ├── migrations/             # Generated by `prisma migrate dev` — commit these
│   └── seed.ts                 # One-time content + admin user
├── public/images/              # Your fieldwork photos go here
├── middleware.ts               # Protects /admin and /api/admin
├── .env.example                # Template (committed)
├── .gitignore
├── package.json
├── tailwind.config.ts          # Design tokens (parchment / bronze / oxblood)
├── tsconfig.json
├── next.config.mjs
└── README.md                   # This file
```

---

## 15. Security notes

- **Passwords** are hashed with bcrypt (cost 12) before storage — never plaintext.
- **Admin routes** (`/admin/*`, `/api/admin/*`) are protected by Auth.js middleware; unauthenticated visitors are redirected to `/login`.
- **Every API input** is validated and sanitised with Zod schemas (`lib/validators.ts`) before touching the database, which prevents malformed data and SQL-injection-style issues (Prisma also parameterises all queries).
- **External links** use `rel="noopener noreferrer"` (fixes the tabnabbing exposure in the original site).
- **Secrets** (`DATABASE_URL`, `AUTH_SECRET`, API keys) live only in `.env.local` and the Vercel dashboard — never in frontend code and never committed.
- **Contact form** has a hidden honeypot field and per-IP rate limiting (5 messages / 10 minutes) to deter spam.
- **HTTPS** is enforced by Vercel automatically with redirect.
- `robots.ts` keeps `/admin`, `/api`, and `/login` out of search indexes.

---

## 16. Common errors and fixes

**`prisma migrate dev` fails with "database does not exist" / connection error**
→ Your `DATABASE_URL` is wrong, or you copied the non-pooler string. Re-copy the connection string from the Neon dashboard (the one with `-pooler` and `?sslmode=require`).

**`npm run prisma:seed` fails with "Environment variable not found: DATABASE_URL"**
→ `.env.local` is missing or `DATABASE_URL` is empty. The seed reads `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`. Make sure all three are set and re-run.

**Vercel build fails on `prisma migrate deploy`**
→ Two usual causes: (a) you did not commit the `prisma/migrations/` folder — run `git add prisma/migrations && git commit && git push`; (b) `DATABASE_URL` is not set in Vercel's environment variables for the Production environment.

**Login fails ("Invalid email or password")**
→ You used the wrong credentials, or the seed did not run against the database you're connecting to. Re-run the seed against that environment's `DATABASE_URL`.

**Blank page / "PrismaClientInitializationError" in production**
→ `prisma generate` did not run. Confirm the build command is `npm run build` (it runs `prisma generate` first). Also confirm `@prisma/client` is in `dependencies` (it is).

**`next/font` errors about fetching Google Fonts**
→ The build environment has no network. This is rare on Vercel (it has network at build). Locally, ensure you are online the first time you build; fonts are then cached.

**Images show the `+` placeholder**
→ The file is missing or the path is wrong. Gallery paths must start with `/images/...` and the file must exist in `public/images/`. Check exact filenames (the seed uses `hero photo.jpeg` with a space — that is intentional and URL-safe in `next/image`).

**Edits in the CMS don't appear on the site**
→ The public page is server-rendered on each request (`force-dynamic`), so changes appear on refresh. If you added ISR/caching, hard-refresh or wait for revalidation. If using `router.refresh()` in the admin and nothing changes, confirm the API returned `200`.

**Changing the admin password**
→ The CMS does not yet expose a password-change screen. Workaround: change `ADMIN_PASSWORD` in `.env.local` (or Vercel env), open `npx prisma studio`, delete the `User` row, and re-run the seed against that environment.

---

## Next steps after launch

- **Backups:** Neon takes automatic backups on the free tier (point-in-time restore for a limited window). For extra safety, periodically export: in Neon dashboard → your project → **Backup** or use `pg_dump` with the connection string.
- **Analytics:** add Vercel Analytics (one click in Vercel → Analytics tab) or Plausible.
- **Performance:** the public page is `force-dynamic` so edits show instantly. For higher traffic, switch `app/page.tsx` to `export const revalidate = 60;` (ISR, refreshes every 60s) and remove `force-dynamic`.

If something is not covered here, tell me the exact command you ran and the error message you got, and I will walk you through it.

# H&B Site CRM Setup

This project includes a lightweight CRM: **lead capture**, **analytics** (page views, clicks, shares, visitor country), **blog CMS**, **moderated comments**, **careers + applications**, and an **admin dashboard** at `/admin`.

## 1. Create Supabase project

1. Go to [supabase.com](https://supabase.com) and create a project.
2. Open **SQL Editor** and run the full script in `supabase/schema.sql`.
3. In **Project Settings → API**, copy:
   - Project URL
   - `anon` public key
   - `service_role` key (server only — never expose in the browser)

## 2. Environment variables

Copy `.env.example` to `.env.local` for local testing.

| Variable | Where | Purpose |
|----------|--------|---------|
| `VITE_SUPABASE_URL` | Vite + Vercel | Enables client tracking & forms |
| `VITE_SUPABASE_ANON_KEY` | Optional client | Future direct reads |
| `SUPABASE_URL` | Vercel server | API routes |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel server | Admin API |
| `SUPABASE_ANON_KEY` | Vercel server | Public inserts (track, leads) |
| `CRM_ADMIN_PASSWORD` | Vercel server | Login form password |
| `CRM_ADMIN_TOKEN` | Vercel server | Bearer token after login (use a long random string) |

Add the same variables in **Vercel → Project → Settings → Environment Variables** for Production (and Preview if you want).

## 3. Deploy

Push to GitHub; Vercel deploys `/api/*` serverless functions automatically with the static site.

## 4. Use the admin

1. Visit `https://handbsoftwaresolutions.com/admin/login`
2. Enter `CRM_ADMIN_PASSWORD`
3. Manage leads, analytics, blogs, comments, and careers

## 5. Click tracking

Add `data-track="unique-label"` on buttons or links. Clicks appear under **Admin → Analytics → Top clicks**.

## 6. Local full-stack dev

`npm run dev` starts **both**:

1. Local CRM API on port `3999` (reads `.env.local`, stores data in `.data/crm.json`)
2. Vite on `http://localhost:5173` (proxies `/api` to the CRM API)

Required in `.env.local` for admin login:

- `CRM_ADMIN_PASSWORD`
- `CRM_ADMIN_TOKEN`

Then open **http://localhost:5173/admin/login**.

Alternative: `npx vercel dev` when testing production-like serverless routes.

## Notes

- Static blog posts in `src/data/blogs.ts` remain; **CMS posts** from admin merge on the blog listing and can use new slugs.
- Comments require **approval** in Admin before they appear publicly when CRM is enabled.
- Contact form still opens **WhatsApp** and also saves a lead when CRM is configured.
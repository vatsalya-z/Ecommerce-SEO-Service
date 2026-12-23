# Deploying to Vercel

Status: **prepared, not deployed.** Nothing has been pushed or deployed, and
`ecommerceseoservice.in` did not resolve in DNS when checked on 2026-12-23.

## 1. Database (Supabase)
1. Create a project, preferably in the Mumbai region.
2. Apply `supabase/migrations/*.sql` in filename order (SQL editor, or `supabase db push`).
3. Copy the project URL and the service-role key.

## 2. Repository
Commit and push the branch, open a pull request and merge it to `main`.

## 3. Vercel project
Import the GitHub repository. Framework: Next.js. Install: `npm ci`.
Build: `npm run build`. Output: default. Region `bom1` is set in `vercel.json`.
Node version is in `.nvmrc`.

## 4. Environment variables
Names and notes are in `.env.example`. Never prefix a secret with `NEXT_PUBLIC_`.

| Variable | Production | Preview |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://ecommerceseoservice.in` | same |
| `ALLOW_INDEXING` | `true` once content is reviewed | `false` |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | required | use a separate test project |
| `UPSTASH_REDIS_REST_URL`, `_TOKEN` | recommended | optional |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `_PHONE`, `_WHATSAPP_NUMBER` | optional: default to Zoom Digital's public details | same |
| `NEXT_PUBLIC_CREDIT_URL` | optional: defaults to zoomdigital.in | same |
| `RESEND_API_KEY`, `EMAIL_FROM`, `LEAD_NOTIFICATION_EMAIL` | for email alerts | leave unset |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | from each console | unset |
| `NEXT_PUBLIC_GTM_ID` or `NEXT_PUBLIC_GA_ID` | optional | unset |
| `INDEXNOW_KEY` | optional | unset |

`NEXT_PUBLIC_*` and `ALLOW_INDEXING` are read at build time: redeploy after changing them.

## 5. Preview, then production
Check the preview deployment: submit each form and confirm the row appears in Supabase.
Then merge to deploy production.

## 6. Domain
Add `ecommerceseoservice.in` and `www` in Vercel, redirect `www` to the apex and set the
DNS records Vercel shows at your registrar. Vercel issues HTTPS automatically.

## 7. After launch
Verify Search Console and Bing, submit `/sitemap.xml`, run `npm run indexnow`, run
PageSpeed Insights, and mark `generate_lead` as a key event in GA4.

## Rollback
Promote the previous deployment in Vercel. The second migration renames columns, so
roll back code and database together if real leads already exist.

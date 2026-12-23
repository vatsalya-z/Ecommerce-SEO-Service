# Ecommerce SEO Service

Website for https://ecommerceseoservice.in/ — Next.js App Router, TypeScript, Tailwind CSS v4.
There is no admin panel: content lives in `src/content` and changes ship through Git.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

`npm run check` runs type checks, lint, tests and a production build.

## Layout

| Path | Holds |
|---|---|
| `src/app` | Routes. `(marketing)` is the public site, `api` the form endpoints |
| `src/content` | Page records per content type; `registry.ts` collects them |
| `src/data` | States, cities, navigation |
| `src/lib` | SEO, schema, sitemap, validation, security, Supabase |
| `src/components` | UI primitives, layout, page templates, forms |
| `supabase/migrations` | Database schema |

## Publishing a page

A record is `planned` (404), `draft` (visible, noindex) or `published`.
It is indexed and listed in the sitemap only when it is published, has `sections`,
has `lastReviewed`, and `ALLOW_INDEXING=true`. Tests require more than 250 words of
unique copy before a page can be published.

Switches that need an owner's decision:

- **Service copy:** add the slug and review date to `reviewed` in `src/content/services/index.ts`.
- **Pricing:** plans and deliverables are in `src/content/pricing`.
- **Lead capture, publishing, deployment:** see `docs/deployment.md`,
  `docs/seo-and-publishing.md` and `docs/report-final.md`.
- **Photographs:** save each file at the path in `src/content/images.ts` and set its status to `ready`.
- **Footer credit and social links:** `NEXT_PUBLIC_CREDIT_URL` and friends in `.env.example`.

City pages must each carry genuinely local, distinct content. Near-identical pages
with a swapped city name are doorway pages under Google's spam policies.

## Conventions

- URLs are lowercase, hyphenated, with a trailing slash. This includes API routes
  (`/api/leads/`).
- Server Components by default.
- Every page renders through `PageView`, which owns the single H1.

## Deploying (Vercel)

1. Apply the SQL in `supabase/migrations` to the Supabase project.
2. Set the variables from `.env.example`.
3. Keep `ALLOW_INDEXING=false` until content, legal pages and contact details are final.

## Before launch

- [ ] Page copy written and reviewed
- [ ] Privacy policy and terms supplied by the business (the forms collect personal data)
- [ ] Contact details, approved pricing deliverables, cookie policy
- [ ] Real testimonials and case studies, with consent
- [ ] Photography (`src/content/images.ts`)
- [ ] Supabase and Upstash configured, form submission tested end to end
- [ ] Content Security Policy and analytics, if wanted

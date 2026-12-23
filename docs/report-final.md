# Production readiness report (2026-12-23)

**Verdict: the code builds and passes its local checks. It is not ready to launch**,
because no page is approved for indexing, it is not deployed and several inputs are missing.

| # | Item | Status |
| --- | --- | --- |
| 1 | Pages | 141 HTML pages crawled; 167 build outputs |
| 2 | Service pages | 30 |
| 3 | Platform pages | 7 |
| 4 | Industry pages | 12 |
| 5 | City records | 936 cities, plus 36 states and union territories |
| 6 | Published city pages | 0 |
| 7 | City pages pending | All 58 generated location pages are noindex; 14 have research awaiting review; the rest of the records have no page |
| 8 | Blog articles | 0 published; 30 briefs |
| 9 | SEO | Metadata, canonicals, breadcrumbs, Open Graph, Twitter, robots: in place. Every page is noindex until reviewed |
| 10 | Schema | Parsed locally; not run through Google's Rich Results Test |
| 11 | Sitemaps | Work when pages are published (tested with samples); empty today |
| 12 | Lead generation | 20 end-to-end checks pass against a local stand-in; never run against real Supabase or Resend |
| 13 | Supabase security | RLS on, no policies, public roles denied (tested in an in-process Postgres) |
| 14 | Mobile and responsive | 155 pages at 1440, 1280, 1024, 768, 390, 360: no overflow, broken images or console errors |
| 15 | Lighthouse | Below |
| 16 | Build and deployment | Clean `npm ci` and `npm run check` pass (48 tests). Not committed, pushed or deployed |

## Lighthouse (local production build, not field data)
| Page | Performance mobile / desktop |
| --- | --- |
| Home | 93 / 100 |
| Service, pricing, audit form | 99 / 100 |
| Guide, FAQs, city | 100 / 100 |
| Glossary | 97 / 100 |

Accessibility 100 and best practices 100 on all of them. SEO 100 on the published sample
service; 66 elsewhere only because those pages are noindex. CLS 0, LCP under 1 s.
INP and PageSpeed Insights need a deployed site with visitors.

## Security
No secrets in client bundles, no admin or login routes, `npm audit` 0 vulnerabilities,
input validated on the server, cross-site posts refused, errors are generic.
Not present: a Content-Security-Policy. Rate limiting is per server instance until
Upstash is configured, and trusts `x-forwarded-for` as Vercel sets it.

## 17. Known issues and gaps
- **No images.** Every photo slot shows a placeholder; only a default social image exists.
- No blog articles, case studies, testimonials or author profiles.
- Legal pages are drafts; the 24-month retention period is a proposal to confirm.
- City sources have not been read and confirmed.
- Imported city records have not been checked one by one.
- Blog categories are a filter on the listing, not separate pages.
- One Shopify help link answers 403 to automated checks; open it by hand.
- The footer credit link is `#` until the URL is set.

## 18. Pending inputs
Public email, phone and WhatsApp number; Zoom Digital URL; Supabase project; Upstash
(optional); email provider and verified sender; analytics and verification codes;
Vercel and domain access; images; content approval.

## 19. Next actions
1. Commit, then review and approve content (home, services, pricing, legal first).
2. Supply images, or approve where they come from.
3. Set up Supabase and Vercel, deploy a preview and test the forms for real.
4. Point the domain, set `ALLOW_INDEXING=true`, submit the sitemap.
5. Publish cities and articles gradually, after review.

# Production readiness report (2026-12-24)

**Verdict: the code builds and passes its local checks. It is not ready to launch**,
because no page is approved for indexing, it is not deployed and several inputs are missing.

| # | Item | Status |
| --- | --- | --- |
| 1 | Pages | 143 HTML pages crawled; 169 build outputs |
| 2 | Service pages | 30 |
| 3 | Platform pages | 7 |
| 4 | Industry pages | 12 |
| 5 | City records | 936 cities, plus 36 states and union territories |
| 6 | Published city pages | 0 |
| 7 | City pages pending | All 57 generated location pages are noindex; 13 have research compared with sources, awaiting human review; the rest of the records have no page |
| 8 | Blog articles | 0 published; 3 drafts awaiting review (noindex, not listed); 30 briefs |
| 9 | SEO | Metadata, canonicals, breadcrumbs, Open Graph, Twitter, robots: in place. Every page is noindex until reviewed |
| 10 | Schema | Parsed locally; not run through Google's Rich Results Test |
| 11 | Sitemaps | Work when pages are published (tested with samples); empty today |
| 12 | Lead generation | 20 end-to-end checks pass against a local stand-in; never run against real Supabase or Resend |
| 13 | Supabase security | RLS on, no policies, public roles denied (tested in an in-process Postgres) |
| 14 | Mobile and responsive | 143 pages at 1440, 1280, 1024, 768, 390, 360: no overflow, broken images or console errors |
| 15 | Lighthouse | Below |
| 16 | Build and deployment | Clean `npm ci` and `npm run check` pass (49 tests). Not deployed |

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
A Content-Security-Policy is set; it allows inline scripts (pages are static) and was not tested with a live analytics tag. Rate limiting is per server instance until
Upstash is configured, and trusts `x-forwarded-for` as Vercel sets it.

## 17. Known issues and gaps
- **No images yet.** 96 prompts are in `docs/image-prompts.md`; a saved file appears after a rebuild.
- No published articles, case studies, testimonials or author profiles.
- Legal pages are drafts; the 24-month retention period is a proposal to confirm.
- Faridabad research was removed: its apparel claim could not be confirmed (official pages refused access).
- Lighthouse was last run before the images, security policy and drafts were added.
- Imported city records have not been checked one by one.
- Blog category pages appear only once a category has a published article (untested with real content).
- One Shopify help link answers 403 to automated checks; open it by hand.

## 18. Pending inputs
Confirmation of the contact details (info@zoomdigital.in and +91 85108 78729, taken from zoomdigital.in); office address and hours if wanted; Supabase project; Upstash
(optional); email provider and verified sender; analytics and verification codes;
Vercel and domain access; images; content approval.

## 19. Next actions
1. Review and approve content (home, services, pricing, legal, then the article drafts).
2. Generate images from `docs/image-prompts.md` and save them under `public/images`.
3. Set up Supabase and Vercel, deploy a preview and test the forms for real.
4. Point the domain, set `ALLOW_INDEXING=true`, submit the sitemap.
5. Publish cities and articles gradually, after review.

## Update, 24 December 2026: interface and drafts

- Mobile: new menu drawer, bottom action bar (hides on scroll down), popup that opens a two-step audit form on request.
- Hover, entrance and scroll effects, industry slider; all respect reduced motion.
- All 30 briefs now have a first draft (noindex, unlisted). Most are short and need expanding and fact-checking before publishing.
- Checked: `npm run check` (49 tests), lead-flow script, SEO audit (170 pages, 0 errors, 70 thin-content and orphan warnings from unpublished pages), 170 pages at 360, 390, 768, 1024, 1280 and 1440 px with no sideways overflow or console errors.
- Not done: photographs (no image generator available), Lighthouse rerun, real Supabase delivery, deployment.

import { definePage } from "@/content/define";
import type { ContentSection, PageRecord, SearchIntent } from "@/types/content";

// [path, title, h1, seoTitle, primaryKeyword, intent, intro, metaDescription]
type Row = [string, string, string, string, string, SearchIntent, string, string];

const rows: Row[] = [
  ["/", "Home", "Grow Your Ecommerce Business With SEO That Drives Real Organic Growth.", "Ecommerce SEO Agency in India | Ecommerce SEO Service", "ecommerce seo agency", "commercial",
    "We help online stores improve the visibility of their category and product pages across Google and AI search.",
    "Ecommerce SEO agency in India helping online stores improve category and product rankings, technical SEO and AI search visibility."],
  ["/about/", "About Us", "About Our Ecommerce SEO Agency", "About Us | Ecommerce SEO Service", "about ecommerce seo service", "navigational",
    "Who we are and how we approach organic growth for online stores.",
    "About Ecommerce SEO Service, an agency focused only on organic growth for online stores, and how we approach the work."],
  ["/our-process/", "Our Process", "Our Ecommerce SEO Process", "Our Ecommerce SEO Process, Step by Step", "ecommerce seo process", "informational",
    "How an engagement moves from audit to implementation and ongoing improvement.",
    "See how our ecommerce SEO process moves from audit and keyword mapping to implementation, content, authority and reporting."],
  ["/pricing/", "Pricing", "Ecommerce SEO Pricing", "Ecommerce SEO Pricing and Plans in India", "ecommerce seo pricing", "transactional",
    "Three monthly plans for online stores, from focused foundations to enterprise catalogues.",
    "Ecommerce SEO plans at ₹24,999, ₹49,999 and ₹99,999 per month plus GST, with deliverables, limits and a plan comparison."],
  ["/contact/", "Contact", "Contact Us", "Contact Our Ecommerce SEO Team", "contact ecommerce seo agency", "navigational",
    "Tell us about your store and what you want to improve.",
    "Contact our ecommerce SEO team to discuss your online store, its platform and what you want organic search to achieve."],
  ["/free-ecommerce-seo-audit/", "Free Ecommerce SEO Audit", "Get a Free Ecommerce SEO Audit", "Free Ecommerce SEO Audit for Your Store", "free ecommerce seo audit", "transactional",
    "Tell us about your store. Each audit request is reviewed, and our team contacts qualified enquiries.",
    "Request a free ecommerce SEO audit. Share your store URL and goals to get a review of visibility problems and opportunities."],
  ["/faqs/", "FAQs", "Ecommerce SEO FAQs", "Ecommerce SEO Questions and Answers", "ecommerce seo faq", "informational",
    "Common questions about SEO for online stores.",
    "Answers to common questions about ecommerce SEO: timelines, costs, platforms, reporting and what the work involves."],
  ["/testimonials/", "Testimonials", "Client Testimonials", "Client Testimonials | Ecommerce SEO Service", "ecommerce seo agency reviews", "commercial",
    "Feedback from businesses we have worked with, published with their permission.",
    "Testimonials from ecommerce businesses about working with our SEO team, published only with the client's permission."],
  ["/case-studies/", "Case Studies", "Ecommerce SEO Case Studies", "Ecommerce SEO Case Studies and Results", "ecommerce seo case studies", "commercial",
    "Documented work and outcomes, published with client approval.",
    "Ecommerce SEO case studies describing the starting point, the work done and measured outcomes, published with client approval."],
  ["/services/", "Services", "Our Ecommerce SEO Services", "All Ecommerce SEO Services", "ecommerce seo solutions", "commercial",
    "Every service we offer for online stores and marketplace sellers.",
    "Browse our ecommerce SEO services, from audits and technical SEO to product pages, content, links, marketplaces and AI search."],
  ["/platforms/", "Platforms", "SEO for Ecommerce Platforms", "Ecommerce Platform SEO Services", "ecommerce platform seo", "commercial",
    "Platform-specific SEO for the system your store runs on.",
    "Platform-specific SEO for Shopify, WooCommerce, Magento, BigCommerce, Wix, custom and headless ecommerce websites."],
  ["/industries/", "Industries", "Ecommerce SEO by Industry", "Industry-Specific Ecommerce SEO", "industry ecommerce seo", "commercial",
    "Search behaviour differs by product category. So does our approach.",
    "Ecommerce SEO for fashion, beauty, electronics, jewellery, furniture, grocery, footwear and other online retail industries."],
  ["/locations/", "Locations", "Ecommerce SEO Across India", "Ecommerce SEO Services Across India", "ecommerce seo company in india", "commercial",
    "We work with online stores across India and internationally.",
    "Ecommerce SEO services for online businesses across India's states and cities, and for international ecommerce brands."],
  ["/blog/", "Blog", "Ecommerce SEO Blog", "Ecommerce SEO Blog: Insights for Stores", "ecommerce seo blog", "informational",
    "Practical writing on organic growth for online stores.",
    "Practical articles on ecommerce SEO, product and category optimisation, technical issues and search changes affecting stores."],
  ["/guides/", "Guides", "Ecommerce SEO Guides", "Ecommerce SEO Guides for Store Owners", "ecommerce seo guide", "informational",
    "In-depth guides for store owners and marketing teams.",
    "In-depth ecommerce SEO guides for store owners and marketing teams, covering strategy, platforms and implementation."],
  ["/resources/", "Resources", "Ecommerce SEO Resources", "Free Ecommerce SEO Resources", "ecommerce seo resources", "informational",
    "Guides, checklists, definitions and tools in one place.",
    "Free ecommerce SEO resources: blog, guides, checklists, glossary, case studies, FAQs, tools and calculators."],
  ["/resources/checklists/", "SEO Checklists", "Ecommerce SEO Checklists", "Ecommerce SEO Checklists", "ecommerce seo checklist", "informational",
    "Step-by-step checks for common ecommerce SEO tasks.",
    "Ecommerce SEO checklists for launches, migrations, product pages, category pages and regular technical health checks."],
  ["/resources/tools/", "Tools and Calculators", "Ecommerce SEO Tools and Calculators", "Ecommerce SEO Tools and Calculators", "ecommerce seo tools", "informational",
    "Simple tools to support planning and prioritisation.",
    "Helpful ecommerce SEO tools and calculators to estimate opportunity, check pages and prioritise work on your online store."],
  ["/glossary/", "Glossary", "Ecommerce SEO Glossary", "Ecommerce SEO Glossary of Terms", "ecommerce seo glossary", "informational",
    "Plain-language definitions of ecommerce and search terms.",
    "Plain-language definitions of ecommerce SEO terms, from canonical tags and crawl budget to product feeds and structured data."],
  ["/privacy-policy/", "Privacy Policy", "Privacy Policy", "Privacy Policy | Ecommerce SEO Service", "privacy policy", "navigational",
    "How we handle the information you share with us.",
    "How Ecommerce SEO Service collects, uses, stores and protects the personal information you share through this website."],
  ["/terms-and-conditions/", "Terms and Conditions", "Terms and Conditions", "Terms and Conditions | Ecommerce SEO Service", "terms and conditions", "navigational",
    "The terms that apply to using this website.",
    "The terms and conditions that apply to your use of the Ecommerce SEO Service website and the information published on it."],
  ["/cookie-policy/", "Cookie Policy", "Cookie Policy", "Cookie Policy | Ecommerce SEO Service", "cookie policy", "navigational",
    "How this website uses cookies and similar technologies.",
    "How the Ecommerce SEO Service website uses cookies and similar technologies, and the choices available to you as a visitor."],
];

const section = (id: string, heading: string, paragraphs: string[], bullets?: string[]): ContentSection => ({ id, heading, paragraphs, bullets });

/*
 * LEGAL DRAFTS. These describe how the website behaves, but they are not legal
 * advice. The business must confirm them, especially the retention period and
 * its registered details, before the pages are marked published.
 */
const legal: Record<string, ContentSection[]> = {
  "/privacy-policy/": [
    section("collect", "What we collect", ["We collect what you enter in a form, and a small amount of context about how you reached it."], [
      "Contact details: name, email address, phone number and, if you give it, WhatsApp number",
      "Store details: website address, platform, product count, main problem, budget range, chosen plan and your message",
      "Context: the page you arrived on, the referring site and campaign tags in the link",
      "Newsletter: your email address",
    ]),
    section("why", "Why we collect it and how we use it", ["We use enquiry details to review your request, reply to you and prepare a proposal. Context information tells us which pages and campaigns bring enquiries. We rely on the consent you give with the form. We do not sell your information, and we do not ask for sensitive personal data."]),
    section("retention", "How long we keep it", ["Enquiries are kept for up to 24 months after our last contact with you, then deleted, unless the law requires a longer period or you become a client. Newsletter addresses are kept until you unsubscribe."]),
    section("rights", "Access, correction and deletion", ["You can ask for a copy of your information, ask us to correct or delete it, or withdraw consent. Send the request through our contact page from the email address concerned. We may ask you to confirm your identity."]),
    section("third", "Services we use", ["These providers process information for us:"], [
      "Vercel: website hosting, including ordinary server logs",
      "Supabase: storage of enquiries and newsletter addresses",
      "Upstash: rate limiting, using your IP address for a short period, where enabled",
      "Resend: delivery of enquiry emails, where enabled",
      "Google Analytics or Google Tag Manager: usage measurement, only if you accept analytics",
    ]),
    section("storage", "Storage in your browser", ["We remember your analytics choice, how you arrived during a visit and whether an offer has already been shown. See the cookie policy."]),
    section("security", "Security", ["Enquiries are sent over an encrypted connection and stored in a database that public visitors cannot read. No system can be guaranteed completely secure."]),
  ],
  "/terms-and-conditions/": [
    section("use", "Using this website", ["This website describes ecommerce SEO services and lets you send enquiries. Do not misuse it, attempt to disrupt it or submit information you have no right to share."]),
    section("services", "Services and pricing", ["Website content is general information, not an offer that binds either side. A service starts only under a written agreement or accepted proposal, which sets out scope, fees, taxes and terms. Published prices exclude applicable GST and may change."]),
    section("results", "No guarantee of results", ["Search engines and AI tools decide what they show. We do not guarantee rankings, traffic, revenue, citations or recommendations."]),
    section("content", "Content and names", ["Content on this site may not be copied for commercial use without permission. Platform and company names belong to their owners, and mentioning them does not imply endorsement or partnership."]),
    section("links", "Links and liability", ["We are not responsible for external websites we link to. To the extent the law allows, we are not liable for loss arising from reliance on general information on this site."]),
  ],
  "/cookie-policy/": [
    section("what", "What this site stores", ["This site does not set advertising cookies. It uses your browser's storage for the following:"], [
      "analytics-consent: your choice about analytics, kept until you clear it",
      "attribution: the page and campaign you arrived from, cleared when the tab closes",
      "prompt-shown: stops an offer appearing twice in one visit",
      "prompt-dismissed and lead-submitted: pauses offers after you close one or send a form",
    ]),
    section("analytics", "Analytics cookies", ["If analytics is switched on, you are asked first. Google's cookies are set only if you accept, and nothing changes if you decline."]),
    section("control", "Your choices", ["You can clear this site's data in your browser settings at any time. The site works without it."]),
  ],
};

const bodies: Record<string, ContentSection[]> = {
  ...legal,
  "/about/": [
    { id: "who", heading: "What we are", paragraphs: [
      "Ecommerce SEO Service is an ecommerce SEO agency. We work on one thing: helping online stores be found in unpaid search, on Google and in AI-assisted search tools.",
      "Our services cover ecommerce, product, category and technical SEO, Shopify and WooCommerce SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO), along with marketplace listings and Merchant Center.",
    ] },
    { id: "principles", heading: "How we work with you", paragraphs: ["These commitments apply to every engagement."], bullets: [
      "We do not guarantee rankings, traffic figures or AI recommendations",
      "We do not buy links or publish invented reviews",
      "We report what was done as well as what changed",
      "Your store, data and accounts stay under your control",
    ] },
  ],
  "/our-process/": [
    { id: "audit", heading: "1. Audit and baseline", paragraphs: ["We review how the store is crawled and indexed, how templates and priority pages are built and where organic visits come from today. That record becomes the baseline for later reporting."] },
    { id: "research", heading: "2. Keyword and competitor research", paragraphs: ["Buyer searches are grouped by intent and mapped to categories, products and guides. We study the pages that currently rank to judge which opportunities are realistic."] },
    { id: "plan", heading: "3. Strategy and planning", paragraphs: ["Work is ordered by likely impact and effort, with an owner for each item. You approve the plan before changes are made."] },
    { id: "optimise", heading: "4. Technical and on-page optimisation", paragraphs: ["Blockers such as duplicate URLs or missing links come first, followed by titles, copy, images and structured data on the pages closest to revenue."] },
    { id: "grow", heading: "5. Content and authority", paragraphs: ["Guides and comparisons answer the questions asked before buying, and relevant outreach earns mentions. No paid link schemes are used."] },
    { id: "improve", heading: "6. Tracking and improvement", paragraphs: ["Each month we report completed work, indexing, visibility and organic revenue, then adjust priorities from what the data shows."] },
  ],
};

export const staticPages: PageRecord[] = rows.map(
  ([path, title, h1, seoTitle, primaryKeyword, searchIntent, intro, metaDescription]) =>
    definePage<PageRecord>("page", {
      slug: path.replace(/^\/|\/$/g, ""),
      secondaryKeywords: path === "/pricing/" ? ["ecommerce seo packages"] : [],
      path, title, h1, seoTitle, primaryKeyword, searchIntent, intro, metaDescription,
      sections: bodies[path] ?? [],
    }),
);

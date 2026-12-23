import { definePage } from "@/content/define";
import { checklistGuides } from "@/content/guides/checklists";
import type { Guide } from "@/types/content";

type Input = {
  slug: string; title: string; seoTitle: string; category: string; primaryKeyword: string;
  intro: string; metaDescription: string; relatedServices: string[];
  /** [heading, paragraphs, bullets?] */
  body: [string, string[], string[]?][];
  /** Official documentation the advice rests on. */
  references: [string, string][];
  checklist?: string[];
};

// Drafts until reviewed. Set status, lastReviewed and publishedAt together.
function guide({ body, references, ...input }: Input): Guide {
  return definePage<Guide>("guide", {
    ...input,
    searchIntent: "informational",
    references: references.map(([title, url]) => ({ title, url })),
    sections: body.map(([heading, paragraphs, bullets], i) => ({ id: `part-${i + 1}`, heading, paragraphs, bullets })),
  });
}

export const guides: Guide[] = [
  ...checklistGuides.map(guide),
  guide({
    slug: "product-page-seo-guide", category: "Product SEO", primaryKeyword: "how to optimise product pages",
    title: "How to Optimise a Product Page for Search", seoTitle: "How to Optimise a Product Page for Search",
    intro: "A practical order of work for titles, descriptions, images, variants and structured data.",
    metaDescription: "A practical guide to optimising a product page: titles, original descriptions, images, variants, structured data and internal links.",
    relatedServices: ["ecommerce-product-seo", "product-image-seo"],
    references: [["Google: product structured data", "https://developers.google.com/search/docs/appearance/structured-data/product"], ["Google: image SEO best practices", "https://developers.google.com/search/docs/appearance/google-images"]],
    body: [
      ["Start with what the buyer types", ["Before editing, list how a shopper would describe the item: its type, brand, material, size, use and model. Your site search and Search Console queries are good sources. This tells you which facts belong in the title and which in the description.", "If two products would satisfy the same words, decide which is the main one, or whether they are variants of one product."]],
      ["Write a title that identifies the item", ["A useful title reads naturally and distinguishes the product from its neighbours. A common pattern is brand, product type and the one or two attributes that matter most. Avoid strings of synonyms and internal codes."], ["Say what it is before any marketing name", "Include the attribute buyers filter by", "Keep variant details consistent across the range"]],
      ["Describe it in your own words", ["Supplier copy appears on many sites, so it gives nobody a reason to prefer your page. Explain what the product is like to use, who it suits, how to choose a size and how to care for it. Put specifications in a list or table so they can be scanned.", "State only what you can support. Claims about safety, health or performance need evidence from the maker."]],
      ["Treat images as content", ["Show the product from several angles and in use. Name files descriptively, write alt text that says what the picture shows and serve appropriately sized modern formats. The main image should load early, because it is usually the largest element on the screen."]],
      ["Handle variants, stock and markup", ["Give variants one clear structure: either a single URL with options, or separate pages only where people search for that variation. Keep sold-out pages if the item returns, and redirect to a true replacement if it does not.", "Add Product and Offer structured data that matches the visible price and availability. Mark up ratings only when genuine reviews appear on the page, then validate with Google's Rich Results Test."]],
      ["Link it into the store", ["Every product should be reachable through category links, not only search. Link to related items and to any guide that helps someone choose. Finally, check in Search Console that the page is indexed and watch which queries it appears for."]],
    ],
  }),
  guide({
    slug: "ecommerce-technical-seo-checks", category: "Technical SEO", primaryKeyword: "ecommerce technical seo checklist",
    title: "Technical SEO Checks Every Online Store Should Run", seoTitle: "Technical SEO Checks for Online Stores",
    intro: "Find the indexing, duplication and crawling problems that most often hold catalogues back.",
    metaDescription: "Technical SEO checks for online stores: indexing, duplicate URLs, filters, pagination, rendering, redirects, sitemaps and speed.",
    relatedServices: ["ecommerce-technical-seo", "ecommerce-seo-audit"],
    references: [["Google: URL structure for ecommerce sites", "https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites"], ["Google: pagination and incremental loading", "https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading"]],
    body: [
      ["Compare what exists with what is indexed", ["Estimate how many category and product pages should be in search. Then open the Pages report in Search Console. A much larger number of known URLs usually points to parameters or duplicates. A much smaller indexed number points to access or quality problems.", "Use URL Inspection on a few important products to see the canonical Google chose."]],
      ["Look for duplicate addresses", ["Try reaching one product through different categories, with tracking parameters and with a variant selected. Each route should resolve to, or declare, one canonical URL. Internal links should point at that preferred address."]],
      ["Test filters and pagination", ["Apply several filters and watch the address bar. If every combination creates a new linked URL, crawlers can spend their time there. Decide which combinations have real demand.", "Then check that page two of a category is an ordinary link with its own URL, and that it does not claim page one as canonical."]],
      ["Check what renders", ["View the rendered HTML in URL Inspection. Product names, prices, descriptions and links should be there. Content that appears only after a click or scroll may never be seen."]],
      ["Clean up redirects and errors", ["Removed products should lead somewhere relevant or return a proper not-found status. Avoid redirecting everything to the home page. Update internal links so they do not pass through redirects."], ["Sitemaps contain only live, canonical pages", "Robots.txt does not block scripts or styles needed to render", "No staging noindex remains on the live store"]],
      ["Review speed where it matters", ["Check Core Web Vitals on mobile for the home, category and product templates. Fix the template with the most traffic first. Re-run these checks after theme updates, new apps or releases, since regressions usually arrive that way."]],
    ],
  }),
  guide({
    slug: "shopify-seo-basics", category: "Shopify SEO", primaryKeyword: "shopify seo basics",
    title: "Shopify SEO Basics for Store Owners", seoTitle: "Shopify SEO Basics for Store Owners",
    intro: "What Shopify handles for you, what it leaves to you and where stores commonly go wrong.",
    metaDescription: "Shopify SEO basics: collections, product URLs, titles, apps, redirects and theme speed, plus what the platform already handles for you.",
    relatedServices: ["ecommerce-category-seo", "ecommerce-speed-optimization"],
    references: [["Shopify Help Center: SEO", "https://help.shopify.com/en/manual/promoting-marketing/seo"]],
    body: [
      ["What the platform already does", ["Shopify generates a sitemap, serves a default robots.txt, adds canonical tags through most themes and provides HTTPS. These give a sound start, but they do not choose your keywords, write your copy or design your structure."]],
      ["Plan collections around demand", ["Collections are usually your best route to non-brand searches. Create them for ranges people actually look for, give each a clear title and a short useful description, and link them from navigation. Avoid many near-identical tag pages."]],
      ["Understand product paths", ["A product can be reached at a products path and also beneath a collection path. Themes normally canonicalise to the products path, but internal links may still use the longer one. Linking directly to the canonical URL is tidier."], ["Fixed prefixes such as /products/ and /collections/ cannot be removed", "Changing a handle should create a redirect", "Check redirects after bulk imports"]],
      ["Be selective with apps", ["Each app can add scripts to every page. Review what is installed, remove what you do not use and check that uninstalled apps have not left code in the theme. Watch for two apps adding conflicting structured data."]],
      ["Write your own titles and descriptions", ["Edit the search listing fields for priority products and collections. Replace supplier text, add alt text to images and use a blog for buying questions that link back to collections."]],
      ["Measure", ["Verify the domain in Search Console, submit the sitemap and connect analytics with ecommerce tracking. Review queries monthly and improve the pages that are close to being chosen."]],
    ],
  }),
  guide({
    slug: "ecommerce-organic-growth-plan", category: "Ecommerce Growth", primaryKeyword: "ecommerce seo strategy",
    title: "Building an Organic Growth Plan for an Online Store", seoTitle: "How to Build an Ecommerce SEO Growth Plan",
    intro: "How to decide what to do first when everything seems to need attention.",
    metaDescription: "How to build an ecommerce SEO growth plan: baseline, priorities, keyword mapping, page work, content, authority and review.",
    relatedServices: ["ecommerce-seo", "ecommerce-keyword-research"],
    references: [["Google: SEO starter guide", "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"]],
    body: [
      ["Record where you are", ["Note indexed pages, non-brand clicks, organic revenue and your main landing pages. Without this you cannot tell later whether anything worked, or separate SEO from seasonality."]],
      ["Choose where growth is worth having", ["Rank product areas by margin, stock reliability and existing demand. There is little point winning visibility for items you cannot supply profitably. Pick a few areas to lead."]],
      ["Remove blockers first", ["If pages cannot be crawled or are duplicated at scale, fix that before writing. It is the least visible work and often the most necessary."]],
      ["Improve the pages closest to revenue", ["Map searches to categories and products in your chosen areas. Strengthen titles, copy, images and internal links. Create missing categories where demand is clear."]],
      ["Widen reach", ["Publish guides that answer the questions asked before buying, and connect them to the relevant categories. Earn mentions from publications and partners your customers already trust."]],
      ["Review on a rhythm", ["Each month, look at what was shipped and what moved. Each quarter, revisit priorities. Expect uneven progress: some changes show within weeks, competitive terms take much longer, and no plan can promise a position."], ["One owner for each action", "A date to review its effect", "A record of releases that might explain changes"]],
    ],
  }),
  guide({
    slug: "ai-search-for-online-stores", category: "AI Search", primaryKeyword: "ai search for ecommerce",
    title: "Preparing an Online Store for AI Search", seoTitle: "How to Prepare an Online Store for AI Search",
    intro: "Sensible steps that improve how search assistants can understand your products.",
    metaDescription: "Prepare your online store for AI search with crawlable content, accurate product data, clear answers and honest measurement.",
    relatedServices: ["ecommerce-ai-seo", "ecommerce-geo", "ecommerce-aeo"],
    references: [["Google: AI features and your website", "https://developers.google.com/search/docs/appearance/ai-features"], ["OpenAI: crawlers", "https://developers.openai.com/api/docs/bots"]],
    body: [
      ["What changes for shoppers", ["People can describe a need in a sentence and receive a comparison. That rewards stores whose pages state who a product suits, how it differs and what it costs, in plain text."]],
      ["Make sure you can be read", ["Check robots rules, firewalls and bot protection. Providers document their crawlers, and some separate search access from training access. Decide deliberately. Keep important facts in HTML rather than only in images or scripts."]],
      ["Get the facts consistent", ["Your page, structured data and product feed should agree on name, price, availability and attributes. Conflicts give any system a reason to distrust or skip the information."]],
      ["Answer real questions", ["Use support messages to find what buyers ask. Put a direct answer on the most relevant page, then add detail. Attribute expert advice to a real person."]],
      ["Be worth mentioning", ["Assistants also draw on other sites. Original testing, clear guides and genuine coverage give them something to cite. Invented reviews and mass-produced pages damage trust."]],
      ["Measure with caution", ["Track referral visits from assistants and ask the same sample of questions periodically. Answers vary, so treat the results as indications. Nobody can guarantee that a tool will mention you, and no special file does it."]],
    ],
  }),
  guide({
    slug: "google-merchant-center-feed-guide", category: "Merchant Center", primaryKeyword: "merchant center product feed guide",
    title: "Fixing Common Merchant Center Feed Problems", seoTitle: "Fixing Common Merchant Center Feed Problems",
    intro: "Why products get disapproved and how to correct the data at its source.",
    metaDescription: "Fix common Google Merchant Center problems: price and availability mismatches, identifiers, images, titles and policy pages.",
    relatedServices: ["google-merchant-center-seo", "ecommerce-product-feed-optimization"],
    references: [["Google Merchant Center: product data specification", "https://support.google.com/merchants/answer/7052112"]],
    body: [
      ["Read diagnostics by cause", ["Open the product issues view and group items by the reason given. One mapping mistake can affect thousands of products, so fix the most widespread cause first."]],
      ["Price and availability mismatches", ["Google compares your data with the landing page. Mismatches often come from delayed feed updates, currency switching or variants that open at a different option. Link each item to a URL that preselects the right variant."]],
      ["Product identifiers", ["Supply the manufacturer's GTIN where one exists, with the correct brand. Do not invent or reuse codes. For custom goods without identifiers, say so through the appropriate attribute."]],
      ["Titles, images and descriptions", ["Titles should name the product and its distinguishing attributes without promotional text. Use clear images of the actual item without watermarks or overlaid offers."]],
      ["Store information and policies", ["Make contact details, delivery terms, returns and payment information easy to find and consistent with account settings. Account-level warnings often trace back to these."]],
      ["Keep it fixed", ["Correct problems in the store or feed rules, not by hand in Merchant Center, or the next upload may restore them. Check diagnostics after sales, imports and platform changes."], ["Schedule updates to match how often prices change", "Alert someone when disapprovals rise", "Review new categories before bulk upload"]],
    ],
  }),
];

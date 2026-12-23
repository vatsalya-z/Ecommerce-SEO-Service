import type { Faq } from "@/types/content";

/** Site-wide FAQs shown on /faqs/: a direct answer first, then a page with the detail. */
const base: Faq[] = [
  { question: "What is ecommerce SEO?", learnMore: "/services/ecommerce-seo/",
    answer: "Ecommerce SEO is the work of helping an online store's category, product and content pages appear in unpaid search results. It covers technical health, page content, internal links and the store's reputation elsewhere on the web." },
  { question: "How much does ecommerce SEO cost in India?", learnMore: "/pricing/",
    answer: "There is no standard market price; it depends on catalogue size, platform, competition and scope. Our plans are ₹24,999, ₹49,999 and ₹99,999 per month, with applicable taxes additional, and larger stores are quoted individually." },
  { question: "How do you optimise an ecommerce product page?", learnMore: "/guides/product-page-seo-guide/",
    answer: "Give it a title that identifies the item, an original description, clear images with accurate alt text, one canonical URL, structured data that matches the visible price and stock, and links from its category." },
  { question: "Why are my Shopify products not indexed?", learnMore: "/platforms/shopify-seo/",
    answer: "Common reasons are that the product is new, has no internal links, duplicates another page, carries a noindex tag or is not published to the online store. Use URL Inspection in Google Search Console to see which applies." },
  { question: "How can I improve category page rankings?", learnMore: "/services/ecommerce-category-seo/",
    answer: "Match each category to a real search, give it a descriptive heading and title, add short buying help, link to it from navigation and related pages, and stop filters from creating competing copies." },
  { question: "How do you fix duplicate ecommerce URLs?", learnMore: "/services/ecommerce-technical-seo/",
    answer: "Choose one address for each page, point internal links and the canonical tag at it, redirect retired versions and limit crawlable filter and sort parameters." },
  { question: "What is technical ecommerce SEO?", learnMore: "/guides/ecommerce-technical-seo-checks/",
    answer: "It is the work that lets search engines crawl, render and index the right pages once each: URL control, sitemaps, canonicals, pagination, rendering, redirects, structured data and speed." },
  { question: "How does product schema work?", learnMore: "/services/ecommerce-schema-markup/",
    answer: "Product structured data states facts such as name, price, availability and identifiers in a machine-readable format. It can make a page eligible for richer results, but must match what visitors see and guarantees nothing." },
  { question: "What is the difference between SEO and AEO?", learnMore: "/services/ecommerce-aeo/",
    answer: "SEO is the whole practice of earning visibility in search. Answer Engine Optimization is the part that makes content answer specific questions directly, so it can be used in answer features and assistants." },
  { question: "How does GEO work for ecommerce?", learnMore: "/services/ecommerce-geo/",
    answer: "Generative Engine Optimization makes your brand and product facts consistent, crawlable and worth citing, and tracks how AI tools describe you. No provider can guarantee a mention or recommendation." },
];

const more: Faq[] = [
  { question: "How does ecommerce SEO work?", learnMore: "/our-process/",
    answer: "A store is audited, buyer searches are mapped to categories, products and guides, technical blockers are fixed, pages are improved and results are measured, then the cycle repeats." },
  { question: "Why do ecommerce websites need SEO?", learnMore: "/services/ecommerce-seo/",
    answer: "Shoppers search by type, material, price and comparison. Pages that can be found for those searches reach buyers without paying for each click, and catalogues often have technical problems that stop that happening." },
  { question: "How long does ecommerce SEO take?", learnMore: "/guides/ecommerce-organic-growth-plan/",
    answer: "Some technical fixes show within weeks. Competitive category terms usually take several months or longer. It depends on your site, market and how quickly changes go live, and no date can be promised." },
  { question: "What is included in ecommerce SEO packages?", learnMore: "/pricing/",
    answer: "Our plans include auditing, keyword research, product and category optimisation, technical work, structured data, content and reporting, with monthly limits on pages and articles that rise by plan." },
  { question: "Is ecommerce SEO a one-time or monthly service?", learnMore: "/pricing/",
    answer: "It is usually monthly, because catalogues, competitors and search engines keep changing. A one-off audit or project can be quoted separately." },
  { question: "Why are my products not ranking?", learnMore: "/guides/product-page-seo-guide/",
    answer: "Check first that the page is indexed. Common causes then include copied descriptions, weak internal links, duplicate URLs, a vague title and strong competition for the search." },
  { question: "What is product schema?", learnMore: "/guides/ecommerce-schema-guide/",
    answer: "Product schema is structured data that states a product's name, image, price, availability and identifiers in a form search engines can read." },
  { question: "Is Shopify good for SEO?", learnMore: "/platforms/shopify-seo/",
    answer: "Yes, it provides a sound technical base, with some fixed URL rules. Results still depend on structure, content, theme quality and competition." },
  { question: "Is WooCommerce good for SEO?", learnMore: "/platforms/woocommerce-seo/",
    answer: "It can be very good because it is flexible, provided hosting, plugins and archive pages are kept under control." },
  { question: "Can you optimize custom ecommerce websites?", learnMore: "/platforms/custom-ecommerce-seo/",
    answer: "Yes. We write requirements for your developers covering rendering, URLs, canonicals, sitemaps and structured data, and check them before release." },
  { question: "Why are product pages not indexed?", learnMore: "/guides/ecommerce-technical-seo-checks/",
    answer: "Typical reasons are a noindex tag, blocked crawling, no internal links, a canonical pointing elsewhere, near-duplicate content or simply that the page is new. URL Inspection in Search Console shows which." },
  { question: "What is canonicalization?", learnMore: "/glossary/#canonical-url",
    answer: "Canonicalization is how a search engine chooses one address to represent several URLs with the same or very similar content. A canonical tag, consistent internal links and redirects signal your preference." },
  { question: "What is ecommerce AEO?", learnMore: "/services/ecommerce-aeo/",
    answer: "Ecommerce Answer Engine Optimization is writing and structuring store content so that specific buyer questions get clear, direct answers that answer features and assistants can use." },
  { question: "What is ecommerce GEO?", learnMore: "/services/ecommerce-geo/",
    answer: "Ecommerce Generative Engine Optimization is improving how AI search tools can access, understand and cite a store and its products. It cannot guarantee a mention." },
  { question: "Can ecommerce products appear in AI search?", learnMore: "/guides/ai-search-for-online-stores/",
    answer: "Yes, products can be mentioned or linked in AI-generated answers. Crawlable pages and accurate product data help, but each tool decides what to show." },
];

const all = new Map([...base, ...more].map((faq) => [faq.question, faq]));
const pick = (...questions: string[]) =>
  questions.map((question) => {
    const faq = all.get(question);
    if (!faq) throw new Error(`No answer for: ${question}`);
    return faq;
  });

export const faqCategories: { id: string; title: string; faqs: Faq[] }[] = [
  { id: "general", title: "General ecommerce SEO", faqs: pick("What is ecommerce SEO?", "How does ecommerce SEO work?", "Why do ecommerce websites need SEO?", "How long does ecommerce SEO take?") },
  { id: "pricing", title: "Pricing", faqs: pick("How much does ecommerce SEO cost in India?", "What is included in ecommerce SEO packages?", "Is ecommerce SEO a one-time or monthly service?") },
  { id: "product", title: "Product SEO", faqs: pick("How do you optimise an ecommerce product page?", "Why are my products not ranking?", "What is product schema?", "How does product schema work?", "How can I improve category page rankings?") },
  { id: "platforms", title: "Platforms", faqs: pick("Is Shopify good for SEO?", "Is WooCommerce good for SEO?", "Can you optimize custom ecommerce websites?", "Why are my Shopify products not indexed?") },
  { id: "technical", title: "Technical SEO", faqs: pick("Why are product pages not indexed?", "What is canonicalization?", "How do you fix duplicate ecommerce URLs?", "What is technical ecommerce SEO?") },
  { id: "ai", title: "AI search", faqs: pick("What is ecommerce AEO?", "What is ecommerce GEO?", "Can ecommerce products appear in AI search?", "What is the difference between SEO and AEO?", "How does GEO work for ecommerce?") },
];

export const generalFaqs: Faq[] = faqCategories.flatMap((category) => category.faqs);

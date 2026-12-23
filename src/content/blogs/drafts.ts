import { articleBriefs } from "@/content/blogs/backlog";
import { compactDrafts } from "@/content/blogs/drafts-more";
import { definePage } from "@/content/define";
import type { BlogArticle, ContentSection, Faq } from "@/types/content";

/*
 * First drafts awaiting a person's review. They are noindex and not listed on /blog/.
 * To publish one: review it, then set status "published", publishedAt and lastReviewed
 * in this file. Process: docs/content-quality.md.
 */
function draft(
  slug: string,
  body: { intro: string; directAnswer: string; sections: ContentSection[]; faqs: Faq[]; references: BlogArticle["references"] },
): BlogArticle {
  const brief = articleBriefs.find((item) => item.slug === slug)!;
  return definePage<BlogArticle>("blog", {
    slug,
    title: brief.title,
    seoTitle: brief.title,
    metaDescription: brief.metaDescription,
    primaryKeyword: brief.primaryKeyword,
    secondaryKeywords: brief.secondaryKeywords,
    category: brief.category,
    relatedServices: [brief.service],
    publishedAt: "2026-12-24",
    ...body,
  });
}

const starterGuide = { title: "Google Search Central: SEO starter guide", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" };
const ecommerceDocs = { title: "Google Search Central: ecommerce", url: "https://developers.google.com/search/docs/specialty/ecommerce" };
const productData = { title: "Google Search Central: product structured data", url: "https://developers.google.com/search/docs/appearance/structured-data/product" };

const firstDrafts: BlogArticle[] = [
  draft("what-is-ecommerce-seo", {
    intro: "An online store has thousands of possible pages and only some of them deserve to be found. Ecommerce SEO is the work of choosing those pages and making them clear and useful.",
    directAnswer: "Ecommerce SEO is the practice of helping an online store's category, product and supporting pages get crawled, understood and chosen in search results. It does not buy placement, and no one can guarantee a ranking.",
    sections: [
      { id: "differences", heading: "How it differs from SEO for other websites", paragraphs: [
        "A store changes constantly. Products arrive, sell out and return, prices move, and filters can create huge numbers of addresses that show nearly the same items. Much of the work is therefore about structure: which addresses should exist, which should be indexed and how they link to one another.",
        "The visitor is also usually closer to buying. A page has to answer practical questions about size, material, price, delivery and returns, not only explain a topic.",
      ] },
      { id: "page-types", heading: "The pages that do the work", paragraphs: ["Each type of page answers a different kind of search."], table: {
        head: ["Page", "Typical search", "What it needs"],
        rows: [
          ["Category", "cotton kurtas for women", "A clear name, a useful selection and links to sub-categories"],
          ["Product", "a named model or a very specific item", "Original description, specifications, price and availability"],
          ["Guide", "how to choose a mattress size", "A direct answer and links to the matching products"],
        ],
      } },
      { id: "order", heading: "Where to start", paragraphs: ["A sensible order for a small or medium store:"], bullets: [
        "Set up Search Console and confirm that important pages can be indexed.",
        "Name categories in the words buyers use, and give each a clear purpose.",
        "Improve the descriptions and images of the products that matter most to the business.",
        "Deal with duplicate addresses from filters, variants and sorting.",
        "Measure organic sessions, add-to-cart and orders, not rankings alone.",
      ] },
      { id: "time", heading: "What to expect", paragraphs: [
        "Search engines need time to crawl and reassess changes, and competitors keep working too. Some fixes, such as removing an accidental block on indexing, can show an effect quickly. Building visibility for competitive categories usually takes months.",
      ] },
    ],
    faqs: [
      { question: "Is ecommerce SEO a one-time job?", answer: "No. Catalogues change, so new categories, discontinued products and theme updates need attention." },
      { question: "Does it replace advertising?", answer: "Not necessarily. Advertising can bring visits at once, while organic visibility builds more slowly and has no cost per click. Many stores use both." },
    ],
    references: [starterGuide, ecommerceDocs],
  }),
  draft("optimize-product-pages-for-google", {
    intro: "A product page has to be understood by a search engine and trusted by a shopper. The same clear information usually serves both.",
    directAnswer: "Give each product a specific title, an original description, complete specifications, good images with accurate alt text, current price and stock, and matching Product structured data. Make sure the page can be reached through ordinary links and is indexable.",
    sections: [
      { id: "title", heading: "Write a title that identifies the item", paragraphs: [
        "Name the product type and the attributes a buyer chooses by. “Men's full-grain leather belt, 35 mm, brown” says far more than a model code. Do not repeat keywords to fill space.",
      ] },
      { id: "description", heading: "Describe what the photograph cannot", paragraphs: [
        "Supplier copy often appears on many sites, which gives a search engine little reason to choose yours. Write about fit, feel, use and care, and state what is included.",
        "Start with the products that already sell or have the best margin. Rewriting an entire catalogue at once rarely pays.",
      ] },
      { id: "images", heading: "Images and alt text", paragraphs: ["Show the product from the angles a buyer needs. Compress images so they load quickly on a phone, and write alt text that describes what is visible."] },
      { id: "data", heading: "Price, stock and structured data", paragraphs: [
        "Product structured data can make a page eligible for richer search results, but it does not guarantee them. The values must match what the shopper sees on the page. Never mark up ratings or reviews that do not exist.",
      ] },
      { id: "checklist", heading: "A short check before publishing", paragraphs: ["Run through these for one product:"], bullets: [
        "The title is unique on the store.",
        "Size, material and other deciding facts are written as text.",
        "Delivery and return information is easy to find.",
        "The page is linked from its category.",
        "The structured data passes Google's Rich Results Test.",
      ] },
    ],
    faqs: [
      { question: "How long should a product description be?", answer: "Long enough to answer a buyer's questions. There is no target word count that makes a page rank." },
      { question: "What should happen when a product is out of stock?", answer: "If it will return, keep the page and say so. If it is gone for good, redirect to a close replacement, or let the address return a not-found status." },
    ],
    references: [productData, ecommerceDocs],
  }),
  draft("product-page-vs-category-page-seo", {
    intro: "Stores often try to make a product page rank for a broad term, or leave a category page with nothing but a grid. Each page type has its own job.",
    directAnswer: "Category pages usually suit broad searches where the shopper wants to compare, such as running shoes. Product pages suit specific searches for one item, model or variant. Decide which page should answer each search so that they do not compete.",
    sections: [
      { id: "intent", heading: "Read the search first", paragraphs: [
        "Type the phrase into Google and look at what appears. If the results are mostly collections, a single product is unlikely to satisfy that search. If they are mostly individual items, a category may be too broad.",
      ] },
      { id: "compare", heading: "What each page needs", paragraphs: ["The two pages share basics but emphasise different things."], table: {
        head: ["Area", "Category page", "Product page"],
        rows: [
          ["Search", "Broad type, use or audience", "Name, model, exact attributes"],
          ["Content", "Short helpful introduction and buying pointers", "Full description and specifications"],
          ["Links", "Sub-categories and related categories", "Parent category and alternatives"],
          ["Structured data", "Breadcrumbs", "Product and breadcrumbs"],
        ],
      } },
      { id: "conflict", heading: "Signs that two pages are competing", paragraphs: ["Check the queries report in Search Console for these patterns:"], bullets: [
        "The same query shows a category one week and a product the next.",
        "A product title is worded like a category name.",
        "Several near-identical categories differ only in word order.",
      ] },
      { id: "fix", heading: "Settling it", paragraphs: [
        "Give the broad phrase to the category. Make product titles specific, and link each product back to its category using natural wording. Where two categories mean the same thing, merge them and redirect the weaker address.",
      ] },
    ],
    faqs: [
      { question: "Should category pages have long text?", answer: "Only as much as helps a shopper choose. A long block written for search engines pushes products down and adds little." },
      { question: "Which should be improved first?", answer: "Usually the categories with real demand and enough stock, followed by the best-selling products inside them." },
    ],
    references: [ecommerceDocs, starterGuide],
  }),
];

/** Titles for the official pages the briefs cite. */
function reference(url: string) {
  const name = url.split("/").filter(Boolean).pop()!.replace(/-/g, " ");
  const publisher = url.includes("openai") ? "OpenAI" : url.includes("shopify") ? "Shopify Help Center"
    : url.includes("support.google") ? "Google Merchant Center Help" : "Google Search Central";
  return { title: `${publisher}: ${/^\d+$/.test(name) ? "product data specification" : name}`, url };
}

export const draftArticles: BlogArticle[] = [
  ...firstDrafts,
  ...compactDrafts.map(([slug, intro, directAnswer, sections, answers]) => {
    const brief = articleBriefs.find((item) => item.slug === slug)!;
    return draft(slug, {
      intro,
      directAnswer,
      sections: sections.map(([id, heading, paragraphs, bullets]) => ({ id, heading, paragraphs, bullets })),
      faqs: brief.faqs.map((question, i) => ({ question, answer: answers[i]! })),
      references: brief.references.map(reference),
    });
  }),
];

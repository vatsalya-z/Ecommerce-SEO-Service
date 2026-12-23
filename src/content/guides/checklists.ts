/** Checklist-style guides. The list itself is the download at /guides/[slug]/checklist.txt. */
export interface ChecklistGuideInput {
  slug: string; title: string; seoTitle: string; category: string; primaryKeyword: string;
  intro: string; metaDescription: string; relatedServices: string[];
  body: [string, string[], string[]?][];
  references: [string, string][];
  checklist: string[];
}

const google = "https://developers.google.com/search/docs/";

export const checklistGuides: ChecklistGuideInput[] = [
  {
    slug: "shopify-seo-checklist", title: "Shopify SEO Checklist", seoTitle: "Shopify SEO Checklist for Store Owners",
    category: "Shopify SEO", primaryKeyword: "shopify seo checklist",
    intro: "A tick-list for checking a Shopify store's collections, products, apps and indexing.",
    metaDescription: "A Shopify SEO checklist covering indexing, collections, product pages, redirects, apps, theme speed and measurement.",
    relatedServices: ["ecommerce-category-seo", "ecommerce-technical-seo"],
    references: [["Shopify Help Center: SEO", "https://help.shopify.com/en/manual/promoting-marketing/seo"]],
    body: [["How to use this list", ["Work through one collection and its products first, so problems in the theme show up before you repeat the work across the catalogue. Note the address where you found each issue."]]],
    checklist: [
      "Domain verified in Search Console and sitemap submitted", "Storefront password removed on the live store",
      "One primary domain, with the others redirecting", "Each main collection matches a real search",
      "Collection titles and descriptions written by you", "Product titles identify type and key attribute",
      "Supplier copy replaced on priority products", "Image alt text added to priority products",
      "Internal links point to /products/ addresses", "Redirect created for every changed handle",
      "Unused apps removed and leftover theme code checked", "Only one source of Product structured data",
      "Mobile Core Web Vitals reviewed for home, collection and product templates", "Ecommerce tracking records purchases",
    ],
  },
  {
    slug: "woocommerce-technical-seo-checklist", title: "WooCommerce Technical SEO Checklist", seoTitle: "WooCommerce Technical SEO Checklist",
    category: "WooCommerce SEO", primaryKeyword: "woocommerce technical seo checklist",
    intro: "Settings, archives, plugins and performance checks for a WooCommerce store.",
    metaDescription: "A WooCommerce technical SEO checklist: permalinks, one SEO plugin, archives, filters, sitemaps, caching and redirects.",
    relatedServices: ["ecommerce-technical-seo", "ecommerce-speed-optimization"],
    references: [["Google: URL structure for ecommerce sites", `${google}specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites`]],
    body: [["Before you change anything", ["Take a full backup and try changes on a staging copy. Permalink and plugin changes can alter many addresses at once."]]],
    checklist: [
      "WordPress is not set to discourage search engines", "HTTPS everywhere with one preferred domain",
      "Permalink structure chosen and redirects in place for old ones", "Only one SEO plugin active",
      "Tag, author and attribute archives reviewed for indexing", "Cart, checkout and account pages excluded",
      "Filter parameters not creating endless crawlable URLs", "Paginated category pages linked and self-canonical",
      "XML sitemap lists only canonical, live pages", "Page caching configured with cart pages excluded",
      "Images resized and lazy loaded below the fold", "Plugin updates tested on staging",
    ],
  },
  {
    slug: "ecommerce-migration-checklist", title: "Ecommerce Migration Checklist", seoTitle: "Ecommerce SEO Migration Checklist",
    category: "Technical SEO", primaryKeyword: "ecommerce migration checklist",
    intro: "What to record, map and test before and after moving or rebuilding a store.",
    metaDescription: "An ecommerce migration checklist to protect organic traffic: URL inventory, redirect map, content parity, launch and monitoring.",
    relatedServices: ["ecommerce-website-migration-seo"],
    references: [["Google: site moves with URL changes", `${google}crawling-indexing/site-move-with-url-changes`]],
    body: [["When to start", ["Start before design and platform decisions are fixed. URL structure and templates are cheap to influence early and expensive to repair after launch."]]],
    checklist: [
      "Full list of current URLs exported", "Traffic, rankings and revenue baseline saved", "Every old URL mapped to its closest new page",
      "Titles, copy, images and structured data carried over", "Staging blocked from search engines", "Redirects tested on staging",
      "Staging blocks removed at launch", "New sitemap submitted", "Top landing pages checked by hand on launch day",
      "404s and indexing monitored for several weeks", "Old domain and redirects kept in place",
    ],
  },
  {
    slug: "product-page-checklist", title: "Product Page Optimization Checklist", seoTitle: "Product Page Optimization Checklist",
    category: "Product SEO", primaryKeyword: "product page optimization checklist",
    intro: "A quick pass for any product page before you call it finished.",
    metaDescription: "A product page optimisation checklist: title, description, images, price, stock, variants, structured data and links.",
    relatedServices: ["ecommerce-product-seo", "ecommerce-conversion-optimization"],
    references: [["Google: product structured data", `${google}appearance/structured-data/product`]],
    body: [["Who it is for", ["Use it for your most important products first, then turn anything that fails repeatedly into a template fix."]]],
    checklist: [
      "One clear H1 naming the product", "Unique page title and description", "Original description answering fit, use and care",
      "Specifications in a list or table", "Several images with accurate alt text", "Price, availability and delivery visible",
      "Returns information linked", "Variants handled with a clear canonical", "Product and Offer markup matching the page",
      "Reviews shown only if genuine", "Breadcrumb and category links present", "Page checked on a phone",
    ],
  },
  {
    slug: "category-page-seo-checklist", title: "Category Page SEO Checklist", seoTitle: "Category Page SEO Checklist",
    category: "Ecommerce SEO", primaryKeyword: "category page seo checklist",
    intro: "Checks that make a category page findable and useful to someone choosing.",
    metaDescription: "A category page SEO checklist: search demand, headings, introductory copy, filters, pagination and internal links.",
    relatedServices: ["ecommerce-category-seo", "ecommerce-faceted-navigation-seo"],
    references: [["Google: pagination and incremental loading", `${google}specialty/ecommerce/pagination-and-incremental-page-loading`]],
    body: [["Judge it as a shopper", ["Open the page on a phone and ask whether someone could narrow the range and choose without leaving. Then check what a crawler can follow."]]],
    checklist: [
      "Category matches a search people make", "No other page targets the same search", "Descriptive H1 and title",
      "Short helpful introduction", "Products link with ordinary anchor elements", "Enough products to be worth visiting",
      "Filter indexing decided", "Page two and beyond reachable by links", "Breadcrumbs present",
      "Links to related categories and guides", "Empty or seasonal states planned",
    ],
  },
  {
    slug: "ecommerce-schema-guide", title: "Ecommerce Schema Guide", seoTitle: "Ecommerce Schema Markup Guide",
    category: "Technical SEO", primaryKeyword: "ecommerce schema guide",
    intro: "Which structured data types suit which store pages, and how to keep them accurate.",
    metaDescription: "A guide to ecommerce structured data: Product, Offer, ProductGroup, BreadcrumbList and Organization, with testing checks.",
    relatedServices: ["ecommerce-schema-markup"],
    references: [["Google: product structured data", `${google}appearance/structured-data/product`], ["Google: product variants", `${google}appearance/structured-data/product-variants`]],
    body: [
      ["Match the type to the page", ["Use Product with Offer on a page selling one item, ProductGroup where variants share a parent, BreadcrumbList to show position and Organization once for the business.", "Do not mark up a category page as though it were a single product."]],
      ["Keep it truthful", ["Markup must describe what a visitor can see. Ratings belong only where genuine reviews are displayed, and price and availability must stay current."]],
    ],
    checklist: [
      "One source of markup per page", "Name, image and offer present on product pages", "Currency and availability correct",
      "Identifiers included where they exist", "Breadcrumb markup matches visible breadcrumbs", "No invented ratings or reviews",
      "Validated with the Rich Results Test", "Search Console enhancement reports checked",
    ],
  },
];

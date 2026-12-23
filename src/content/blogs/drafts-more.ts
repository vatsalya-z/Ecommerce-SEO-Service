/*
 * The remaining backlog written as first drafts. Same rules as ./drafts.ts: noindex,
 * not listed on /blog/, and a person reviews each one before it is published.
 */
type Section = [id: string, heading: string, paragraphs: string[], bullets?: string[]];
export type CompactDraft = [slug: string, intro: string, directAnswer: string, sections: Section[], faqAnswers: [string, string]];

export const compactDrafts: CompactDraft[] = [
  ["ecommerce-seo-guide-2027",
    "Ecommerce SEO is easier to manage as a sequence than as a list of tricks. This guide follows that sequence, from measuring where you stand to a plan for the first ninety days.",
    "Start by measuring, then map searches to pages, fix what blocks crawling and indexing, improve categories and products, and support them with useful content. Review the results monthly and change the plan when the data says so.",
    [
      ["baseline", "Measure before changing anything", ["Set up Search Console and analytics with ecommerce events. Record organic sessions, revenue, indexed pages and the queries you already appear for, so later changes have something to be compared with."]],
      ["structure", "Map searches to pages", ["Each search you care about needs one obvious page. Broad product types belong to categories, specific items to products and questions to guides. Gaps in the map become new pages, and overlaps become merges."]],
      ["pages", "Categories and products first", ["Name categories as buyers do, link subcategories clearly and write short copy that helps a choice. On products, replace thin supplier text where the business case is strongest."]],
      ["technical", "Remove technical blocks", ["Check indexing, duplicate addresses from filters and variants, status codes, sitemaps and speed by page template."]],
      ["ai", "AI search", ["Google says its AI features need no special markup beyond ordinary search fundamentals. Clear facts, crawlable pages and accurate product data remain the useful work."]],
      ["plan", "An illustrative 90-day plan", ["For an imaginary store with 500 products. Adjust it to your own findings."], [
        "Days 1–30: tracking, audit, indexing fixes and a keyword map.",
        "Days 31–60: top ten categories, duplicate addresses and internal links.",
        "Days 61–90: priority products, two buying guides and a first review of results.",
      ]],
    ],
    ["Check dated announcements on the Google Search Central blog. Treat any change you cannot find there, or observe in your own data, as unconfirmed.", "Measurement and anything that stops important pages being indexed. Content work cannot help a page search engines cannot reach."]],

  ["category-page-seo-guide",
    "Categories answer the searches where a shopper has not chosen a product yet. They often carry more demand than any single item.",
    "Build categories around the way people search for your range, give each a clear heading and a little helpful copy, control filters and pagination, and link to them from navigation, related categories and guides.",
    [
      ["demand", "Match categories to searches", ["Look at the queries you already receive and the phrases buyers use. A category is worth creating when there is real demand and enough products to fill it."]],
      ["hierarchy", "Keep the hierarchy readable", ["A shopper should understand where they are from the breadcrumb. As an illustration, a single “Footwear” category might split into men's running shoes, women's sandals and school shoes, each with its own searches."]],
      ["copy", "Headings and short copy", ["Use one clear heading. Add a few sentences on who the range is for and how to choose. Longer advice can sit below the products or in a linked guide."]],
      ["filters", "Filters and pagination", ["Decide which filter combinations deserve their own page and keep the rest out of the index. Give each page of a long category its own address reachable through ordinary links."]],
      ["links", "Internal links", ["Link important categories from the menu, from sibling categories and from relevant guides."]],
    ],
    ["As much as helps a shopper choose. There is no word count that makes a category rank.", "Keep a brief introduction above the products and put longer advice underneath, so products stay visible."]],

  ["shopify-seo-complete-guide",
    "Shopify takes care of several basics and fixes some others in place. Good Shopify SEO knows which is which.",
    "Organise products into meaningful collections, write your own titles and descriptions, keep the theme fast, limit apps, publish useful content and redirect any address you change.",
    [
      ["handles", "What the platform handles", ["Shopify generates a sitemap and robots.txt and adds canonical tags through standard themes. URL prefixes such as /products/ and /collections/ are fixed."]],
      ["collections", "Collections", ["Create a collection when shoppers search for that grouping. A tag filter is better for a narrow preference that nobody searches for, such as a minor colour within a small range."]],
      ["paths", "Product paths", ["A product can be linked inside a collection path while its canonical points to the plain product address. Check which your theme links to, and prefer the canonical one."]],
      ["speed", "Metadata, apps and speed", ["Edit the search listing for important pages. Remove unused apps and check that their code is gone from the theme."]],
      ["content", "Blog and redirects", ["Use the blog for buying questions and link to collections. When a handle changes, create a redirect."]],
    ],
    ["No. The main prefixes are set by the platform. You can change the handle that follows them.", "Unique titles for key collections and products, Search Console, the preferred domain and redirects for old addresses."]],

  ["woocommerce-seo-complete-guide",
    "WooCommerce gives a store a great deal of control, which also means more ways to create problems.",
    "Set readable permalinks, use one SEO plugin, build categories that match searches, decide which archives should be indexed, write proper product copy and keep hosting and caching healthy.",
    [
      ["settings", "Settings to check", ["Confirm that search engines are not discouraged under Reading settings, and that the site loads over HTTPS on one domain."]],
      ["permalinks", "Permalinks", ["Choose a readable structure early. Changing it later means redirecting every old address."]],
      ["plugin", "One SEO plugin", ["Running two can output conflicting titles, canonicals and markup. Pick one and configure it."]],
      ["archives", "Categories, attributes and tags", ["Index an attribute archive only if people search for it and it holds a useful selection. A colour archive with two products usually should not be indexed."]],
      ["hosting", "Product pages, caching and hosting", ["Write original descriptions. Cache pages but exclude cart and checkout, and test after plugin updates."]],
    ],
    ["Either can do the job. Choose the one your team will maintain, and do not install both.", "Only when a tag page is genuinely useful and distinct from your categories. Most are not."]],

  ["ecommerce-technical-seo-audit-checklist",
    "A technical audit looks for reasons search engines cannot reach, read or choose your pages.",
    "Compare indexed pages with the pages you expect, then check duplicates, filters, rendering, status codes, sitemaps and speed. Rank every finding by impact, effort and owner.",
    [
      ["index", "Indexing and duplicates", ["In Search Console, compare indexed and excluded pages with your catalogue. Look for parameter, variant and category-path duplicates."]],
      ["render", "Rendering and links", ["Check that product names, prices and links appear in the rendered page and that navigation uses real links."]],
      ["status", "Status codes and sitemaps", ["Find broken links, redirect chains and soft 404s. A sitemap should list only canonical, indexable addresses."]],
      ["findings", "Recording findings", ["Each finding needs an impact, an effort estimate and an owner. For example:"], [
        "Filtered URLs indexed: high impact, medium effort, developer.",
        "Missing alt text on priority products: medium impact, low effort, catalogue team.",
      ]],
    ],
    ["A full audit once or twice a year and after major changes, with lighter monthly checks in Search Console.", "Search Console, a site crawler and a speed testing tool cover most of it. Server logs help on large stores."]],

  ["fix-duplicate-content-ecommerce",
    "Online stores often show the same item at several addresses, usually without anyone intending it.",
    "Choose one preferred address for each item, link to it consistently, point alternatives to it with a canonical or redirect, and make supplier-based descriptions your own.",
    [
      ["sources", "Where duplicates come from", ["Tracking and sort parameters, category paths, variants and both http and https or www versions. One illustrative product might load at its plain address, under a category path, with a sort parameter and with a campaign tag."]],
      ["canonical", "Choose the canonical", ["Usually the shortest stable product address. Every variation should name it, and the sitemap and internal links should use it."]],
      ["redirect", "Redirect or canonical", ["Redirect addresses nobody needs to visit. Use a canonical where the alternative must keep working, as with campaign parameters."]],
      ["copy", "Supplier descriptions", ["Text shared with many sellers is not fixed by a canonical on your site. Rewrite it for priority products."]],
    ],
    ["Ordinary duplication is not a penalty. It can split signals and lead a search engine to show an address you did not choose.", "Redirect when the old address should disappear. Use a canonical when both must remain accessible."]],

  ["product-schema-markup-explained",
    "Structured data describes a page in a format machines can read. For products it states what is sold, at what price and whether it is available.",
    "Add Product structured data with an Offer containing price, currency and availability that match the visible page. Test it, and add ratings only when they come from genuine reviews shown on that page.",
    [
      ["what", "Product and Offer", ["Product carries the name, image, description and identifiers. Offer carries price, currency and availability. JSON-LD is the usual format."]],
      ["example", "A minimal example", ["With illustrative values: {\"@context\":\"https://schema.org\",\"@type\":\"Product\",\"name\":\"Blue cotton bedsheet\",\"offers\":{\"@type\":\"Offer\",\"price\":\"1299\",\"priceCurrency\":\"INR\",\"availability\":\"https://schema.org/InStock\"}}"]],
      ["variants", "Variants and conflicts", ["ProductGroup can describe variants. Check that the theme and an app are not both emitting different product data."]],
      ["limits", "Testing and limits", ["Use the Rich Results Test and Search Console reports. Valid markup makes a page eligible for richer results; it does not guarantee them."]],
    ],
    ["It is not a way to buy rankings. It helps search engines understand the offer and can change how a result looks.", "Stars depend on eligible, genuine review data and on Google's decision to show them."]],

  ["improve-ecommerce-website-speed",
    "Shoppers on phones notice a slow store immediately, especially on category and product pages.",
    "Measure each page template, then fix the largest cause: usually heavy images, third-party scripts or slow server responses. Core Web Vitals targets are LCP within 2.5 seconds, INP within 200 milliseconds and CLS within 0.1.",
    [
      ["measure", "Measure by template", ["Test home, category, product and cart separately, on a mobile profile."], [
        "Template, LCP, INP, CLS, main cause, owner.",
      ]],
      ["images", "Images", ["Serve the size the screen needs in a modern format, reserve space to avoid layout shift and do not lazy-load the main image."]],
      ["scripts", "Third-party scripts", ["Review every chat widget, tracker and app. Remove what nobody uses and delay what is not needed at first."]],
      ["server", "Server, caching and regressions", ["Cache what you can and test again after theme or app changes."]],
    ],
    ["Field data reflects real visitors and is what Core Web Vitals assess. Lab tests help diagnose a cause.", "They can, when they add scripts to every page. Test before and after installing one."]],

  ["ecommerce-seo-cost-india",
    "Quotes for ecommerce SEO vary widely because the work they describe varies widely.",
    "Cost depends on catalogue size, platform, technical condition, competition and how much content and development work is included. Compare written deliverables, not only the monthly figure.",
    [
      ["drivers", "What drives the cost", ["A small store with a sound theme needs less than a large catalogue with indexing problems and many filters."]],
      ["ours", "Our published plans", ["Our monthly plans are Silver at ₹24,999, Gold at ₹49,999 and Platinum at ₹99,999. These are our prices, not a market average; see the pricing page for scope."]],
      ["scope", "What a scope should list", ["Pages or categories per month, technical work and who implements it, content quantity, link approach, reporting and exit terms."]],
      ["flags", "Warning signs and questions", ["Ask who does the work, what you own at the end and how results are measured."], [
        "Guaranteed rankings.",
        "Undisclosed or bulk link building.",
        "Reports with rankings only and no business measures.",
      ]],
    ],
    ["Scope, seniority and implementation differ. Two proposals with the same title may contain very different work.", "Ask each provider to state in writing whether the figure includes GST."]],

  ["rank-shopify-products-on-google",
    "A product that does not appear in Google has a different problem from one that appears low down. Find out which you have first.",
    "Check the product address in URL Inspection. If it is not indexed, strengthen internal links and content and remove any block. If it is indexed but not competing, improve the title, description, images and product data.",
    [
      ["status", "Check indexing", ["URL Inspection shows whether the page is indexed, which canonical Google chose and when it was crawled."]],
      ["links", "Internal links", ["Make sure the product is linked from a collection that is itself in the menu."]],
      ["content", "Titles and copy", ["Describe the item specifically and replace shared supplier text."]],
      ["merchant", "Merchant listings and patience", ["A Merchant Center feed can show products in free listings. Then record the change and watch over several weeks."]],
    ],
    ["It varies from days to weeks or longer, and Google may choose not to index a page at all.", "No. A sitemap helps discovery but does not guarantee indexing."]],

  ["optimize-product-images-for-seo",
    "Product images sell the item and can also be found in image search.",
    "Use clear original photographs, descriptive file names, alt text that says what is visible, correct dimensions in modern formats and lazy loading for images below the first screen.",
    [
      ["photos", "Original photography", ["Your own photographs show the item as delivered and set your page apart from others using supplier images."]],
      ["names", "File names and alt text", ["Prefer blue-cotton-bedsheet-king.jpg to IMG_4821.jpg. Weak alt text reads “product image”; better is “King size blue cotton bedsheet with two pillow covers on a bed”."]],
      ["size", "Dimensions, formats and loading", ["Supply a size close to what is displayed, use WebP or AVIF where supported and set width and height."]],
      ["sitemap", "Discovery", ["Use standard image tags. An image sitemap can help when images are loaded in unusual ways."]],
    ],
    ["WebP or AVIF for most photographs, with the platform serving a fallback if needed.", "Only where they describe the picture naturally. Alt text is for people who cannot see the image."]],

  ["ecommerce-keyword-research-guide",
    "Keyword research for a store is mainly about deciding which page should answer which search.",
    "Collect searches from Search Console, site search, customers and keyword tools, group those with the same intent and give each group one category, product or guide.",
    [
      ["sources", "Sources", ["Your own data is the most relevant: Search Console queries, on-site searches and questions sent to support."]],
      ["intent", "Intent and grouping", ["Phrases that return the same kind of results usually belong on one page."]],
      ["map", "Mapping to pages", ["An illustrative map, without volume figures:"], [
        "cotton bedsheets → category page.",
        "king size blue cotton bedsheet → product page.",
        "which fabric is best for summer bedsheets → guide.",
      ]],
      ["priority", "Avoid overlap and prioritise", ["One primary group per page. Start where demand, margin and stock meet."]],
    ],
    ["Google Keyword Planner and paid SEO tools give estimates. Treat them as relative, not exact.", "One clear topic per page, with the natural variations that mean the same thing."]],

  ["optimize-product-variants-for-seo",
    "Colour, size and material options raise a simple question: one page or many?",
    "Give a variant its own address only when people search for it specifically and you can show distinct content. Otherwise keep one product page with options.",
    [
      ["test", "The demand test", ["Look for searches naming the variant and ask whether the page would differ in images, text or price."]],
      ["decide", "A simple decision", ["As a starting point:"], [
        "Colour with its own demand and photographs: consider separate addresses.",
        "Clothing size: usually options on one page.",
        "Capacity or model with different specifications: often separate.",
      ]],
      ["signals", "Canonicals and markup", ["A standalone variant page canonicalises to itself. A parameter that only preselects an option usually points to the main product. ProductGroup markup can describe the relationship."]],
      ["stock", "Out-of-stock options", ["Keep the page and show availability honestly."]],
    ],
    ["Rarely. Shoppers seldom need a separate page per clothing size.", "Itself if it is meant to rank on its own, otherwise the main product address."]],

  ["google-merchant-center-seo-guide",
    "Merchant Center tells Google what you sell in a structured way, and that data can appear beyond paid ads.",
    "Provide an accurate feed with clear titles and identifiers, keep price and availability identical to your landing pages and fix disapprovals promptly.",
    [
      ["free", "Free listings", ["Eligible products can appear in free listings. Eligibility depends on policies and data, and appearance is not guaranteed."]],
      ["feed", "Attributes and identifiers", ["A title might combine brand, product type, key attribute and size, such as “Brand cotton bedsheet, blue, king”. Supply GTINs where they exist and do not invent them."]],
      ["match", "Landing page consistency", ["Mismatched price or stock is a common cause of trouble."]],
      ["upkeep", "Diagnostics and maintenance", ["Check diagnostics regularly and automate feed updates."]],
    ],
    ["Free listings do not charge per click. Preparing and maintaining the data still takes work.", "Common reasons include price or availability mismatches, missing identifiers, image problems and policy issues. The diagnostics page states the reason."]],

  ["ecommerce-internal-linking-strategy",
    "Internal links show shoppers and crawlers how your store fits together and which pages matter.",
    "Link important categories from navigation, use breadcrumbs, connect related products and point guides to the categories they discuss, all with descriptive anchor text.",
    [
      ["nav", "Navigation and breadcrumbs", ["The menu should reflect how people shop. Breadcrumbs link each page back up the hierarchy."]],
      ["cluster", "A link map for one cluster", ["For an illustrative bedding cluster:"], [
        "Bedding links to Bedsheets, Comforters and Pillows.",
        "Bedsheets links to its products and to the fabric guide.",
        "The fabric guide links back to Bedsheets.",
      ]],
      ["anchor", "Anchor text", ["Say where the link goes. “Cotton bedsheets” is more useful than “click here”."]],
      ["orphans", "Find orphan pages", ["Compare a crawl with your product list. A page only in the sitemap needs a real link."]],
    ],
    ["There is no fixed limit. Too many makes pages hard to use and dilutes what stands out.", "They help people reach key areas. Do not fill the footer with keyword lists."]],

  ["ecommerce-pagination-seo",
    "Large categories have to be split somehow. The method decides whether deeper products can be found.",
    "Give each page a unique address, link pages with ordinary links, let each page canonicalise to itself and provide the same links when using load more or infinite scroll.",
    [
      ["urls", "Unique addresses", ["For example /sarees/?page=2. Fragments after # are not treated as separate pages."]],
      ["canonical", "Canonicals", ["Page two should name page two as canonical. Pointing every page to page one can stop deeper products being considered."]],
      ["scroll", "Load more and infinite scroll", ["Google does not click buttons to load more. Keep crawlable page links behind the experience."]],
      ["test", "Testing", ["Turn off JavaScript or inspect the rendered HTML and confirm that the next page is reachable."]],
    ],
    ["Usually not. Keeping pages indexable helps their product links be followed.", "Not for shoppers by itself. It is a problem when there are no addresses or links behind it."]],

  ["faceted-navigation-seo-explained",
    "Filters help shoppers narrow a range, and every combination can create another address.",
    "Allow indexing only for filter combinations with real search demand and enough products, and stop the rest multiplying through consistent linking and crawl rules.",
    [
      ["multiply", "How addresses multiply", ["Brand, colour, size, price and sorting combine into thousands of near-identical pages."]],
      ["decide", "An indexing decision", ["Illustrative choices:"], [
        "Brand within a category, with demand: index with its own heading and title.",
        "Colour: index only the popular ones.",
        "Price ranges and sort order: do not index.",
      ]],
      ["controls", "robots.txt and noindex differ", ["robots.txt stops crawling, so a crawler never sees a noindex on a blocked page. noindex needs the page to be crawled."]],
      ["monitor", "Monitoring", ["Watch crawl statistics and indexed parameter addresses after changes."]],
    ],
    ["Block combinations you never want crawled once you have checked that none of them earns useful visits.", "Yes, when it has a stable address, a distinct heading, enough products and links to it."]],

  ["ecommerce-migration-checklist-article",
    "A replatform or redesign can change addresses, content and markup at once. Preparation limits the damage.",
    "Record every important address, map each to its new equivalent, keep content and markup equal or better, test on a protected staging site, then redirect and monitor closely.",
    [
      ["inventory", "Inventory and redirect map", ["Collect addresses from a crawl, sitemaps, Search Console and analytics. A sample mapping:"], [
        "/shop/blue-bedsheet → /products/blue-bedsheet (permanent redirect).",
        "/shop/category/bedding → /collections/bedding (permanent redirect).",
      ]],
      ["parity", "Parity and staging", ["Compare titles, headings, copy, structured data and internal links. Keep staging out of search with a password."]],
      ["launch", "Launch day", ["Enable redirects, remove noindex rules, submit sitemaps and place test orders."]],
      ["monitor", "Monitoring", ["Check crawl errors, indexed pages and organic revenue daily at first."]],
    ],
    ["Some fluctuation is common while pages are recrawled. A careful redirect map reduces avoidable loss but cannot promise none.", "As long as possible, and at least a year."]],

  ["ecommerce-aeo-guide",
    "Shoppers increasingly ask complete questions. Answer engine optimisation is about answering them plainly.",
    "Ecommerce AEO means finding the questions buyers ask and answering each directly on the most relevant page, supported by accurate detail. It builds on SEO rather than replacing it.",
    [
      ["find", "Finding questions", ["Use support messages, reviews you genuinely received, site search and Search Console."]],
      ["write", "Answer first", ["Vague: “Our range suits every need.” Direct: “Percale cotton feels crisp and breathable, which suits hot weather; check the stated weave before buying.”"]],
      ["place", "Where answers belong", ["Product facts on product pages, choosing advice on categories or guides, policies on their own pages."]],
      ["measure", "Markup limits and measurement", ["Markup does not force an answer to be shown. Track impressions and clicks for question queries."]],
    ],
    ["It is better treated as part of SEO, with more attention to clear, direct answers.", "Google shows FAQ rich results very rarely. Write FAQs for readers."]],

  ["ecommerce-geo-strategy",
    "Generative tools summarise what they can find and trust. A store can improve what there is to find, but cannot control the summary.",
    "Allow the crawlers you want, state product and brand facts consistently, publish evidence others can cite, earn genuine mentions and check answers periodically. No one can guarantee a citation.",
    [
      ["control", "What you can influence", ["Access, clarity and accuracy are within your control. Which sources a tool picks is not."]],
      ["access", "Crawler access", ["Providers document their crawlers. OpenAI, for example, separates the crawler used for search from the one used for training, so decide on each."]],
      ["facts", "Consistent facts and evidence", ["Keep specifications, prices and policies aligned across site and feed. Publish original measurements or guidance where you have them."]],
      ["track", "Tracking", ["Keep a monthly sheet of fixed prompts, the date, the tool and whether you were mentioned. Answers vary between runs, so read it as a rough signal."]],
    ],
    ["No. Anyone promising guaranteed citations is promising something they do not control.", "It is optional. Google Search does not require it, and it does not replace accessible pages."]],

  ["brand-visibility-in-ai-search",
    "An assistant can only describe a brand well if the information about it is clear and consistent.",
    "Use the same name and facts everywhere, publish thorough about and policy pages, add information only you can provide, earn real coverage and monitor what assistants say.",
    [
      ["entity", "Consistency", ["Compare name, address, contact details and product names across your site, profiles and feed."]],
      ["pages", "About and policy pages", ["State who you are, what you sell, where you ship and how returns work."]],
      ["original", "Original information and coverage", ["Test results, fit data and expert guidance give others a reason to mention you. Coverage should be genuine."]],
      ["monitor", "Monitoring", ["Ask the same questions monthly, note errors and correct the source pages behind them."]],
    ],
    ["Paid placements should be disclosed and are not a reliable way to be recommended.", "Ask neutral questions a buyer would ask, several times, and record the answers with dates."]],

  ["ecommerce-seo-vs-google-ads",
    "Both bring shoppers from search, but they are bought and built in different ways.",
    "Google Ads can bring traffic quickly and stops when spending stops. SEO takes longer and needs ongoing work, but visits are not charged per click. Many stores use both.",
    [
      ["compare", "Side by side", ["The practical differences:"], [
        "Speed: ads in days, SEO usually months.",
        "Cost: ads per click, SEO as ongoing work.",
        "Control: ads allow exact targeting; organic results are chosen by the search engine.",
        "Durability: ads stop with the budget; good pages can keep earning visits.",
      ]],
      ["both", "Using both", ["Ad search terms show which queries convert and can guide SEO priorities."]],
      ["stage", "Deciding by stage", ["A new store may need ads for early sales while it builds foundations. An established one can use organic growth to depend less on them."]],
    ],
    ["No. Buying ads does not improve organic rankings.", "Usually set up SEO basics from the start and use a controlled ad budget for early feedback."]],

  ["increase-ecommerce-organic-traffic",
    "More organic traffic usually comes from removing obstacles and covering demand, in that order.",
    "Diagnose where you stand, fix indexing blocks, build categories that match demand, improve product quality, add helpful content, earn relevant links and measure what sells.",
    [
      ["diagnose", "Diagnose first", ["Separate a ranking drop from seasonality, tracking errors or stock problems."]],
      ["matrix", "Impact and effort", ["Sort the work:"], [
        "High impact, low effort: indexing blocks, weak category titles.",
        "High impact, high effort: architecture and copy at scale.",
        "Low impact: leave for later.",
      ]],
      ["grow", "Coverage, content and links", ["Add categories people search for, write guides that lead to them and earn mentions through things worth citing."]],
      ["measure", "Measure", ["Follow organic revenue and orders alongside sessions."]],
    ],
    ["Technical fixes can show sooner; competitive categories usually take months. No date can be guaranteed.", "Look for site changes, tracking problems, lost pages, seasonal demand, search updates and competitor movement."]],

  ["amazon-seo-vs-google-ecommerce-seo",
    "A marketplace listing and a store page sell the same item in very different places.",
    "Amazon search ranks listings inside a marketplace using its own signals, while Google ranks pages across the web. Keyword research and clear product information help both; the controls differ.",
    [
      ["context", "Ranking context", ["Marketplace results are tied closely to buying behaviour, price and availability. Google considers page content, links and many other signals."]],
      ["control", "What you control", ["On a marketplace you control listing fields. On your store you control the whole page, its structure and its links."]],
      ["content", "Content differences", ["A listing uses a structured title and short bullet points within marketplace rules. Your own page can explain use, care and comparisons at more length."]],
      ["overlap", "Overlap and duplication", ["Share the facts, but write the store page in its own words."]],
    ],
    ["Do both if both channels are profitable after fees and you can maintain them.", "Copying adds nothing for your store page. Rewrite it with more useful detail."]],

  ["best-ecommerce-seo-tools",
    "Tools show problems and opportunities. None of them does the work.",
    "Start with Google Search Console, analytics and PageSpeed Insights, add a crawler, then add a paid keyword tool or feed tool only when a clear job needs it.",
    [
      ["free", "A starter stack", ["Free or with a free tier at the time of drafting; check current limits:"], [
        "Search Console: queries and indexing.",
        "Google Analytics: behaviour and sales.",
        "PageSpeed Insights: speed.",
        "Merchant Center diagnostics: feed problems.",
      ]],
      ["paid", "Crawlers and keyword tools", ["A crawler finds broken links and duplicates. Keyword tools estimate demand and show competitors."]],
      ["choose", "Choosing", ["Consider catalogue size, export options, who will use it and cost. This list is not sponsored."]],
    ],
    ["Often enough for a small store. Large catalogues usually need stronger crawling and reporting.", "No tool named here has paid to be included."]],

  ["seo-for-fashion-ecommerce-brands",
    "Fashion changes with the season, and search demand moves before the sale does.",
    "Plan pages ahead of each season, answer fit and fabric questions, make lookbooks crawlable and handle sold-out styles deliberately.",
    [
      ["season", "Seasonal planning", ["An illustrative calendar:"], [
        "Festive collection pages live two to three months before the festival.",
        "Summer fabrics guide published in late winter.",
        "Wedding season categories refreshed before search demand rises.",
      ]],
      ["fit", "Fit and fabric", ["Size charts with measurements in text, fabric behaviour and care reduce doubt."]],
      ["lookbooks", "Lookbooks", ["Add real text and links to the products shown; an image-only page says little."]],
      ["sold", "Sold-out styles", ["Keep pages that will return. Redirect retired styles only to close equivalents."]],
    ],
    ["They can, when they have descriptive text and link to products.", "Keep a lasting collection address where possible and update it, rather than creating a new one every season."]],

  ["seo-for-jewellery-stores",
    "Jewellery buyers want certainty about what they are paying for. Content that provides it also serves search.",
    "Publish clear material guides, explain hallmarks and certificates accurately, give size guidance, plan for gifting occasions and photograph pieces honestly.",
    [
      ["materials", "Materials and certificates", ["Explain purity, stones and hallmarking, and check every statement against the official source. State certification only where it applies to the piece."]],
      ["size", "A ring size guide outline", ["What a useful guide covers:"], [
        "How to measure an existing ring.",
        "How to measure a finger, and when.",
        "A size chart in text.",
        "Resizing and return terms.",
      ]],
      ["gifting", "Gifting calendar", ["Prepare occasion pages well before the dates buyers shop for."]],
      ["photos", "Photography", ["Show scale on a hand or neck and keep colours true."]],
    ],
    ["Purity, origin, certification, weight and any value claim need evidence.", "They help buyers decide and can lead them to products. Measure that in your own analytics."]],
];

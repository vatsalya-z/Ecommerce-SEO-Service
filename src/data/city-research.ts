import type { CityResearch, Source } from "@/types/content";

/*
 * REVIEW REQUIRED. These sources were identified through web search results on
 * 2026-12-23; the pages themselves have not been opened and read. Before a city
 * is published, a person must open each source, confirm every statement in
 * `context`, and correct anything out of date. No statistics are quoted.
 */
const source = (title: string, url: string): Source => ({ title, url, accessed: "2026-12-23" });

const ftp = source("Press Information Bureau: Foreign Trade Policy 2023 announcement", "https://pib.gov.in/PressReleasePage.aspx?PRID=1912572");
const giSearch = source("Geographical Indications Registry: public search", "https://search.ipindia.gov.in/GIRPublicSearch/");

type Entry = [
  focus: string,
  context: string[],
  opportunities: [string, string][],
  industries: string[],
  faqs: [string, string][],
  sources: Source[],
];

const entries: Record<string, Entry> = {
  surat: [
    "textiles, diamonds and zari",
    ["Surat Municipal Corporation describes textile manufacturing, diamond cutting and polishing, and zari work as parts of the city's economic base. For an online seller, that points to two very different catalogues: fabric and apparel on one side, stones and jewellery on the other."],
    [["Fabric-led category structure", "Sarees and dress material are searched by fabric, work, colour and occasion. Categories should follow those words, not internal design numbers."], ["From trade buyer to retail buyer", "A manufacturer selling online directly needs retail product pages with single-piece details, care and returns, separate from any wholesale enquiry pages."], ["Verifiable jewellery detail", "Stone and metal listings need certificate and specification information a buyer can check."]],
    ["fashion", "jewellery"],
    [["We sell to retailers and to consumers. Should one page serve both?", "Usually not. Wholesale buyers look for minimum quantities and ranges, consumers for one item. Separate pages with clear links serve each better."], ["Our catalogue changes every week. How is that handled?", "With permanent category pages that stay live while products rotate, and rules for what happens to sold-out designs."]],
    [source("Surat Municipal Corporation: the city's contribution", "https://www.suratmunicipal.gov.in/TheCity/Contribution")],
  ],
  jaipur: [
    "block printing, blue pottery and gemstone jewellery",
    ["Rajasthan's investment portal describes Jaipur as known for block printing, blue pottery and gemstone jewellery. The district portal also notes Bagru, near the city, for block printing."],
    [["Craft names as search terms", "Buyers search by technique and place, such as Bagru print or Jaipur blue pottery. Use those names only where the product genuinely qualifies."], ["Explain the handmade difference", "A guide on how to recognise hand block printing answers a real question and supports the range."], ["Gemstone clarity", "State stone, treatment where known, weight and metal plainly on each product."]],
    ["jewellery", "fashion", "home-decor"],
    [["Can we call our products hand block printed?", "Only if they are. Screen or digital prints should be described as such, both for trust and consumer law."], ["Do overseas buyers search differently?", "Often, using terms such as Indian block print fabric. International keyword research checks that before pages are built."], ["Is a blog worthwhile for a craft brand?", "It can be, when posts explain technique, care and styling and link to the matching products. Short posts published only to add keywords do not help."]],
    [source("Rising Rajasthan: handlooms and handicrafts", "https://rising.rajasthan.gov.in/handlooms-and-handicrafts"), source("Jaipur district portal", "https://jaipur.rajasthan.gov.in/home/dptHome")],
  ],
  jodhpur: [
    "wooden furniture, wrought iron and handicrafts",
    ["Rajasthan's investment portal describes Jodhpur as a major hub for carved wooden furniture, wrought iron and handicrafts, with a dedicated handicraft special economic zone."],
    [["Dimensions and wood type", "Furniture buyers need size, wood, finish and weight in text before they can consider an online order."], ["Delivery as content", "Shipping bulky items raises questions about packaging, assembly and damage. Answer them on the site."], ["Separate export and domestic journeys", "Export buyers and Indian households need different information and often different pages."]],
    ["furniture", "home-decor"],
    [["We mostly export. Is SEO still relevant?", "Yes, if buyers research suppliers online. The pages then target trade searches and show capability rather than only retail products."], ["Should every finish be its own product?", "Only where buyers search for that finish. Otherwise offer finishes on one well-described product."], ["What content reduces hesitation for furniture buyers?", "Clear measurements, finish photographs, assembly and damage policies, and realistic delivery timelines on the product page itself."]],
    [source("Rising Rajasthan: handlooms and handicrafts", "https://rising.rajasthan.gov.in/handlooms-and-handicrafts")],
  ],
  tiruppur: [
    "cotton knitwear",
    ["A Ministry of MSME industrial profile and a Ministry of Textiles district export action plan both describe Tiruppur as a leading centre for cotton knitwear and its export."],
    [["Manufacturer to brand", "A knitwear unit launching its own store competes on fabric weight, fit and pack value, which should be stated on every product."], ["Attribute-rich categories", "GSM, neck style, sleeve and pack size are natural filters; only some deserve indexable pages."], ["Bulk and custom enquiries", "Custom and corporate orders justify their own pages with minimum quantities and process."]],
    ["fashion", "baby-products", "sports"],
    [["Can a factory rank for retail T-shirt searches?", "Broad terms are competitive. Specific fabric, fit and pack searches are usually a more realistic start."], ["Do we need separate sites for export and retail?", "Not necessarily. Clear sections can work; separate domains add cost and split authority."], ["Which pages should a new knitwear brand build first?", "The categories it can keep in stock in every size, followed by the product pages inside them."]],
    [source("DC MSME: brief industrial profile of Tiruppur", "https://dcmsme.gov.in/dips/2016-17/DIP.TIRUPUR.2015.16.pdf"), source("Ministry of Textiles: Tiruppur district export action plan", "https://www.texmin.gov.in/static/uploads/2026/08/537b04b301d62084a4bb706a60233538.pdf")],
  ],
  ludhiana: [
    "knitwear and hosiery",
    ["A Textile Commissioner cluster document describes Ludhiana as a city of acrylic and woollen knitwear, with a large number of hosiery and knit garment units."],
    [["Winter demand planning", "Woollen ranges need category pages ready and crawled before the cold season, not created when it starts."], ["Men's, women's and children's ranges", "A clear hierarchy stops sweaters, jackets and thermals competing with one another."], ["Fabric honesty", "State the composition. Acrylic and wool searches have different intent and buyer expectations."]],
    ["fashion", "baby-products"],
    [["Should winter pages be removed in summer?", "No. Keep the addresses, update stock and offers, and they return next season with their history."], ["Is wholesale SEO different?", "Yes. It targets trade terms and leads to enquiries rather than a cart."], ["How early should winter pages be ready?", "Several weeks to months ahead, so they can be crawled, linked and improved before buyers start comparing."]],
    [source("Office of the Textile Commissioner: Ludhiana cluster", "https://www.txcindia.gov.in/html/Ludhiana%20mod.cluster.pdf")],
  ],
  agra: [
    "leather footwear",
    ["Ministry of MSME cluster and district profiles describe Agra as a major centre of leather footwear manufacturing."],
    [["Fit before style", "Size charts, width notes and exchange terms reduce hesitation for buyers ordering shoes unseen."], ["Material accuracy", "Distinguish genuine leather from synthetic clearly in titles and attributes."], ["Own store alongside marketplaces", "Marketplace listings and your own product pages should not be word-for-word copies."]],
    ["footwear"],
    [["We sell on marketplaces already. Why build our own store traffic?", "Your own store keeps the customer relationship and margin, though it has to earn visibility that a marketplace provides by default."], ["How do we handle many sizes?", "As options on one product, with accurate availability per size."], ["Do footwear size guides need their own page?", "A shared guide is useful, with the relevant measurements also shown or linked on each product so shoppers do not have to leave."]],
    [source("DC MSME: Agra leather footwear cluster diagnostic report", "https://www.dcmsme.gov.in/tcsp/Program%20Overview/Agra_V2.pdf")],
  ],
  kanpur: [
    "leather and leather goods",
    ["Ministry of MSME district profiles list leather and leather products among Kanpur Nagar's established industries, including saddlery and footwear."],
    [["Niche product vocabulary", "Saddlery, belts and safety footwear have specialist buyers who search with technical terms."], ["Business and consumer paths", "Industrial or equestrian buyers need specifications and enquiry forms; consumers need price and checkout."], ["Care content", "Leather care and maintenance questions are a natural source of helpful pages."]],
    ["footwear", "sports"],
    [["Can specialised products get search traffic?", "Demand is smaller but specific, and competition is often lighter than for general fashion."], ["Do export pages need another language?", "Only where buyers in a target market search in it. Research that before translating."], ["Do standards and certifications help search?", "Stating genuine, current certifications answers buyer questions and matches specific searches. Never list one you cannot show."], ["How should industrial and consumer ranges be organised?", "As separate sections with their own categories, so specification-led buyers and everyday shoppers each find suitable pages."]],
    [source("DC MSME: brief industrial profile of Kanpur Nagar", "https://dcmsme.gov.in/dips/2016-17/DIP%20Kanpur%20Nagar%20RK%20Prakash%20%20AD%203.6.2016.pdf")],
  ],
  panipat: [
    "blankets, carpets and handloom textiles",
    ["The Panipat district website describes the city as a major centre for blankets and carpets, with a handloom weaving industry."],
    [["Size-first furnishing searches", "Buyers search by bed, rug and curtain size. Put dimensions in titles where they matter."], ["Room and season categories", "Organise by use and season so blankets, rugs and covers each have a clear home."], ["Texture through images and text", "Close-up photography and plain descriptions of weave and weight help buyers judge remotely."]],
    ["home-decor", "furniture"],
    [["Is handloom a claim we can use freely?", "Use it only for genuinely handwoven goods; powerloom products should not be labelled handloom."], ["Should institutional orders have a page?", "Yes if you serve hotels or bulk buyers, since their questions differ from a household's."], ["Which pages usually matter most for furnishings?", "Categories that combine product type with size or material, because that is often how a buyer narrows the choice before comparing designs."], ["How should colour options be listed?", "As options on one well-described product, unless a particular colour is searched for and stocked deeply enough to justify its own page."]],
    [source("Panipat district website: industries", "https://panipat.gov.in/industries/"), source("Panipat district website: about the district", "https://panipat.gov.in/about-district/")],
  ],
  noida: [
    "electronics and readymade garments",
    ["A Press Information Bureau release and the Census district handbook identify electronic goods and readymade garments among the notable products of Gautam Buddha Nagar, the district that includes Noida."],
    [["Specification-led electronics pages", "Model numbers, compatibility and warranty terms are what buyers of electronic goods check."], ["Apparel labels going direct", "Garment makers launching a consumer store need original product copy and a category plan from the start."], ["Keep product data in step", "Feeds, pages and stock must agree, particularly where prices move often."]],
    ["electronics", "fashion"],
    [["Are Noida and Delhi treated as one market?", "For many online searches location barely matters. This page addresses businesses based in Noida; national keyword targeting is planned separately."], ["Do you need to visit our office?", "No. The work is delivered remotely using your platform, analytics and Search Console."], ["Should marketplace descriptions be reused on our store?", "Better not. Write fuller, original information for your own pages so there is a reason to choose them."]],
    [source("Press Information Bureau: district export products", "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1780245&reg=48&lang=2"), source("Census of India 2011: Gautam Buddha Nagar district handbook", "https://censusindia.gov.in/nada/index.php/catalog/1212/download/3862/DH_2011_0910_PART_A_DCHB_GAUTAM_BUDDHA_NAGAR.pdf")],
  ],
  varanasi: [
    "handloom sarees and handicrafts",
    ["The district website and the Geographical Indications programme recognise Banaras brocades and sarees. Foreign Trade Policy 2023 also designated Varanasi a Town of Export Excellence for handloom and handicraft."],
    [["Authenticity content", "Buyers want to know how to tell a handwoven Banarasi from an imitation. A careful guide answers that and builds confidence."], ["Weave and fabric categories", "Katan, organza and other weaves can each form a category where demand supports it."], ["Careful use of the GI name", "Use the protected name only for goods entitled to it."]],
    ["fashion"],
    [["How should one-of-a-kind sarees be handled?", "Keep a lasting category for the weave and decide in advance how sold pieces are retired or redirected."], ["Can small weaver brands compete online?", "Specific weave, colour and authenticity searches offer more room than the single broad term."], ["Should prices be shown for handwoven sarees?", "Showing them helps shoppers and allows accurate product data. Where a piece is made to order, explain how pricing and lead time work."]],
    [source("Varanasi district website: art and craft", "https://varanasi.nic.in/art-craft-varanasi/"), ftp],
  ],
  moradabad: [
    "metal handicrafts",
    ["Foreign Trade Policy 2023 designated Moradabad a Town of Export Excellence for handicrafts."],
    [["Material and finish naming", "Brass, copper, aluminium and finish types should be explicit in titles and filters."], ["Decor and utility separated", "Kitchen and table items need food-safety information; decor needs size and finish."], ["Trade catalogue to online store", "Item codes from an export catalogue need descriptive names before they can be found."]],
    ["home-decor"],
    [["Our products only have item codes. Where do we start?", "Group them by what buyers would call them, then write names and attributes for the priority ranges."], ["Do you help with export marketplaces?", "Our work covers search visibility; marketplace account and export compliance are separate."], ["Do we need food-safety wording on kitchen items?", "State materials, coatings and care accurately, and claim food safety only where testing supports it."], ["Should export and domestic catalogues be separate?", "Separate them where prices, pack sizes or compliance differ, with clear links, so each buyer sees what applies."]],
    [ftp],
  ],
  faridabad: [
    "apparel manufacturing",
    ["Foreign Trade Policy 2023 designated Faridabad a Town of Export Excellence for apparel."],
    [["Contract maker to own label", "Manufacturers starting a consumer brand have no search history, so early work focuses on specific product searches."], ["Fit and fabric information", "New labels earn trust by being precise about measurements and materials."], ["Brand name visibility", "Make the label, the company and the store clearly connected across pages and profiles."]],
    ["fashion"],
    [["How long before a new store is visible?", "Brand searches can appear soon after indexing; product and category terms take considerably longer."], ["Is a page for Delhi needed too?", "Not for the same business. One accurate page about where you are is better than several near-copies."], ["What should a new apparel label measure first?", "Whether its pages are indexed, which searches show them and which products get added to the cart. Those three tell you where the next effort belongs."], ["Can a factory's existing website become the store?", "It can, if retail pages are kept distinct from the trade and capability content, and old addresses are redirected when they change."]],
    [ftp],
  ],
  mirzapur: [
    "handmade carpets and dari",
    ["Foreign Trade Policy 2023 designated Mirzapur a Town of Export Excellence for handmade carpet and dari."],
    [["Construction details", "Knotted, tufted and flat-woven rugs differ in price and use. Say which each one is."], ["Size and room guidance", "A rug size guide answers the commonest buying doubt."], ["International discovery", "Carpet buyers abroad may search with different words; research each market before writing."]],
    ["home-decor", "furniture"],
    [["Should we show maker stories?", "Where they are true and the people agree. They help shoppers understand the price of handmade work."], ["How do we list custom sizes?", "On a dedicated page explaining lead time and how to request a quote."], ["Which searches suit a small rug seller?", "Specific combinations of construction, material, size and room, which are usually less contested than the broad word carpet."], ["Do sample swatches belong on the site?", "If you offer them, say how to order. It helps buyers judge colour and texture before a larger purchase."]],
    [ftp],
  ],
  firozabad: [
    "glassware and bangles",
    ["Firozabad glass, covering glassware and bangles, appears in the Geographical Indications Registry's records."],
    [["Fragile-goods confidence", "Packaging, breakage and replacement terms belong on product pages."], ["Two distinct catalogues", "Bangles are searched by colour, size and occasion; glassware by use and set size."], ["Set and size clarity", "State how many pieces are included and their measurements."]],
    ["home-decor", "fashion"],
    [["Do bangle sizes need separate pages?", "No. Treat sizes as options and provide a measuring guide."], ["Can we mention the GI?", "Only after checking the current registration and whether your goods are authorised to use it."], ["Which searches suit a new bangle store?", "Colour, occasion and set searches that match products you can keep in stock, before broad terms that large marketplaces dominate."], ["Should bulk wedding orders have a page?", "Yes if you handle them: give minimum quantity, customisation options, lead time and how to enquire."], ["What photographs matter for glass?", "Show scale, the full set and the finish in natural light, with alt text that describes each view."]],
    [giSearch],
  ],
};

/** Advice on where a local seller would begin. Makes no factual claim about the place. */
const startingPoints: Record<string, string> = {
  surat: "A sensible first step for a Surat seller is to separate the catalogue by buyer: retail shoppers, resellers and bulk customers. Then check which fabric and design searches each group would type, and whether any page on the store answers them today. Stores built from a wholesale catalogue often have codes where names should be, one image per design and no statement of fabric length or blouse piece. Fixing those basics on the best-selling designs usually matters before any wider content or outreach work begins.",
  jaipur: "A sensible first step for a Jaipur brand is to list its crafts and materials and confirm what can truthfully be claimed for each product. Then group products so that a shopper can browse by technique, by use and by occasion without the store creating a separate page for every combination. Photographs that show the hand-made variation, with a sentence explaining it, reduce returns as well as doubt. Overseas demand, if it matters to you, should be researched on its own instead of assumed to match Indian search wording.",
  jodhpur: "A sensible first step for a Jodhpur furniture seller is to check that every priority product states dimensions, wood, finish, weight, assembly and delivery coverage in text. Many catalogues hold these details only in a price list or a drawing, where neither a shopper nor a crawler can use them. After that, decide which room and type categories deserve their own pages, and which finishes are simply options. Buyers take time over large purchases, so comparison and care content gives them a reason to return.",
  tiruppur: "A sensible first step for a Tiruppur knitwear brand is to agree a naming pattern covering garment, fabric, weight, fit and pack size, and to apply it before the catalogue grows further. Then decide which combinations have enough demand and stock to be landing pages. A units-first business often has strong production knowledge that never reaches the website: how a fabric behaves after washing, how sizes run and what custom printing involves. Writing that down gives product and guide pages something competitors cannot copy.",
  ludhiana: "A sensible first step for a Ludhiana knitwear seller is to plan the year around the season: which category pages must be indexed before winter, which products carry over and what the store shows in warmer months. Review last season's search queries in Search Console where they exist. Where the store is new, start with a small set of well-described ranges instead of uploading every design with the same short text, and state composition, weight and wash care consistently.",
  agra: "A sensible first step for an Agra footwear brand is to make fit information reliable, because it affects both returns and whether a page deserves to rank. Record how each last runs, publish a measurement chart and explain exchanges. Next, rewrite the titles of priority styles so that type, material, gender and occasion are clear. If the same shoes are sold on marketplaces, give your own store fuller descriptions, more angles and care advice so that it offers something the listing does not.",
  kanpur: "A sensible first step for a Kanpur leather goods business is to decide who the website is for. An industrial buyer of safety footwear, a rider looking for saddlery and a shopper wanting a belt use different words and need different proof. Map those groups to separate sections, add the standards, sizes and materials each needs, and only then work on rankings. Specialist vocabulary from your own order enquiries is often a better research source than a generic keyword tool.",
  panipat: "A sensible first step for a Panipat home textile seller is to standardise sizes, materials and weights across the catalogue so that filters and titles are dependable. Then separate household retail ranges from institutional supply, since a hotel buyer and a family choosing a blanket ask different questions. Seasonal pages should be permanent addresses that are updated, and close-up photographs should be large enough to judge the weave while still loading quickly on a phone.",
  noida: "A sensible first step for a Noida-based electronics or apparel seller is to check product data at its source: identifiers, specifications, sizes, price and stock. Those fields drive titles, structured data and shopping feeds, so errors there appear everywhere. Then review whether the store's own pages add anything beyond what marketplaces already show, such as compatibility help, fit guidance or clear warranty terms, and prioritise the ranges where you can offer that reliably.",
  varanasi: "A sensible first step for a Varanasi saree seller is to record fabric, weave, zari type, length and origin for each piece and to agree which words the store will use. Buyers paying for handwork look for that detail and for honest photographs of colour and border. Because many pieces are unique, plan the life of a product page in advance: what stays when it sells, where visitors are sent and how the weave category keeps its value through constant change.",
  moradabad: "A sensible first step for a Moradabad manufacturer going online is to translate an internal catalogue into shopper language. Choose a few ranges with dependable stock, name them by object, material and use, state size and care, and photograph them in context. Build categories from those words. It is better to launch fifty products that can be understood than several thousand entries that differ only by a code and compete with one another in search.",
  faridabad: "A sensible first step for a new Faridabad apparel label is to choose a narrow range where it can be specific, such as a fabric, a fit or a use, and to describe it better than larger sellers do. Set up Search Console and ecommerce tracking before launch so early queries are not lost. Keep the company name, brand name and store details consistent across the site, social profiles and listings, so that searches for the brand lead to one clear source.",
  mirzapur: "A sensible first step for a Mirzapur rug seller is to describe construction, material, pile, size and origin consistently, then decide whether the store serves households, designers or bulk importers, or each through its own section. Those buyers compare different things. Large images matter but must be served responsively. Where custom sizes are offered, explain the process and timeline on a permanent page and link to it from every relevant product.",
  firozabad: "A sensible first step for a Firozabad glass or bangle seller is to separate the two catalogues and give each its own naming rules. Bangles need colour, size, finish and set count; glassware needs use, capacity, piece count and care. State packing and breakage terms where the buying decision is made. Then check which of those details appear as searches, and build categories only for the groups that have both demand and dependable stock.",
};

export const cityResearch: Record<string, CityResearch> = Object.fromEntries(
  Object.entries(entries).map(([slug, [focus, context, opportunities, industries, faqs, sources]]) => [
    slug,
    {
      focus, context, sources,
      startingPoint: startingPoints[slug]!,
      industries: industries.map((name) => `${name}-ecommerce-seo`),
      opportunities: opportunities.map(([title, text]) => ({ title, text })),
      faqs: faqs.map(([question, answer]) => ({ question, answer })),
    },
  ]),
);

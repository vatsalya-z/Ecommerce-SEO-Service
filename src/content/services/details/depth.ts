import type { ContentSection } from "@/types/content";

const section = (heading: string, paragraphs: string[], bullets?: string[]): ContentSection => ({
  id: heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  heading,
  paragraphs,
  bullets,
});

/** Service-specific guidance shown under the problem list. */
export const depthSections: Record<string, ContentSection> = {
  "flipkart-seo": section("What to check on a listing before changing it", [
    "Start with the facts a buyer would filter on or ask about, because a clever title cannot compensate for a missing attribute. Compare your listing with the leading ones in the same category and note what they answer that yours does not.",
    "Change a manageable batch of products at a time and keep a record of what was edited and when. That makes it possible to tell whether a rise or fall followed the listing change, a price change, a sale event or a stock gap.",
  ], ["Category and sub-category are correct", "Mandatory and optional attributes are filled", "Title states brand, type and the deciding attribute", "Images show scale, detail and contents", "Price, stock and dispatch time are dependable"]),
  "amazon-seo": section("Relevance and performance work together", [
    "Listing text helps a product qualify for a search. Whether it keeps its place depends on what shoppers then do, so an accurate main image, clear variation setup and sensible price matter as much as keywords.",
    "Avoid repeating the same term across every field, claims the category does not permit and other brands' names in search terms. These can suppress a listing. Check the current style guide for your category and marketplace before rewriting, as rules and character limits differ.",
  ], ["Use search term reports to find real buyer wording", "Group variations so reviews and choices sit together", "Answer size, fit and compatibility in images as well as text"]),
  "ecommerce-product-feed-optimization": section("Fix data at the source", [
    "It is tempting to patch a rejected item inside the channel that rejected it. The patch is usually lost at the next sync and the other channels keep the fault. Correct the product record, or apply one documented rule between the store and the channel.",
    "Each rule should have an owner and a reason. Without that, feed tools accumulate overrides that nobody dares remove, and a new product range silently inherits the wrong category or title pattern.",
  ], ["Identifiers, brand and condition come from reliable fields", "Every variant has its own image, price and availability", "Changes are tested on a sample before the full catalogue"]),
  "ecommerce-aeo": section("How to write an answer that helps", [
    "Put the direct answer in the first sentence, in words the buyer used. Follow it with the condition or exception that changes the answer, then the detail. A reader should be able to stop after the first line and still be correctly informed.",
    "Keep each answer on the page where the decision happens. Fit questions belong on the product, choosing questions on the category, and longer how-to questions in a guide that both link to. Publishing the same answer on hundreds of pages adds length without adding help.",
  ], ["One question, one clear answer", "Facts confirmed by someone who knows the product", "Review answers when the product or policy changes"]),
  "ecommerce-conversion-optimization": section("Start from the searcher's expectation", [
    "Someone arriving from a search for a specific material or size expects to see it immediately. If the landing page opens on an unrelated banner, a popup or an unfiltered range, the visit is often lost before design quality matters.",
    "Group organic landing pages by type and look at each separately. A guide reader, a category browser and a product searcher need different next steps, so one average conversion rate hides where the problem is.",
  ], ["The searched attribute is visible without scrolling", "Price and availability are clear", "Popups do not cover content on entry"]),
  "product-image-seo": section("Set rules the whole team can follow", [
    "Image work only lasts if new uploads follow the same standard. A short written rule for file names, alt text, dimensions and background, shared with photographers and catalogue staff, prevents the problem from returning.",
    "Alt text should describe the specific view: front, back, detail or in use. Decorative images can have empty alt text so that screen readers skip them.",
  ], ["Name files before uploading", "Keep a consistent aspect ratio per category", "Do not place important text only inside an image"]),
  "ecommerce-local-seo": section("Online delivery areas are not shop locations", [
    "Delivering to a city does not make you a local business there. Be accurate about which places a customer can visit and which you only ship to, both on your pages and in business listings.",
    "For delivery areas, useful content is practical: realistic timelines, charges, cash on delivery availability, installation and how returns are collected. If those are identical everywhere, one clear delivery page serves people better than many near-copies.",
  ]),
  "ecommerce-link-building": section("Which pages deserve links", [
    "Links are easiest to earn for pages that inform and hardest for pages that sell. A sensible plan earns references to guides and research, then uses internal links to pass value to the categories that matter commercially.",
    "Keep anchor text natural. Publishers should describe a link in their own words; repeating an exact commercial phrase across many sites is a recognisable sign of manipulation.",
  ]),
  "ecommerce-off-page-seo": section("What we will not do", [
    "Shortcuts in off-page work carry a lasting cost: links may be ignored, pages can be demoted and a brand's name ends up on sites nobody reads. Cleaning that up later takes far longer than building it.",
  ], ["Paid links intended to pass ranking credit", "Private blog networks", "Automated comment, forum or directory spam", "Fake reviews or invented coverage", "Undisclosed sponsorships"]),
  "ecommerce-website-migration-seo": section("Launch day checks", [
    "Most serious migration losses come from a few simple faults that can be caught within hours if someone is looking for them. Agree beforehand who checks what, and what would justify rolling back.",
  ], ["Noindex and password protection are removed", "Redirects for top pages resolve in one step", "Robots.txt allows the pages and resources needed", "New sitemaps are submitted", "Analytics and ecommerce tracking record orders", "Product feeds point to the new URLs"]),
  "ecommerce-review-seo": section("Make reviews useful, not just numerous", [
    "A review that says what the buyer used the item for, their size or their room is more helpful than a rating alone. Ask open, neutral questions that prompt that detail without steering the verdict.",
    "Reply to problems factually and fix what can be fixed. Visible, reasonable handling of a complaint often reassures a shopper more than an unbroken line of praise.",
  ]),
  "ecommerce-geo": section("Measuring something that varies", [
    "Choose a fixed set of questions a buyer might ask, record which brands and sources appear, and repeat on a schedule using the same method. One screenshot proves little; a pattern over months is worth discussing.",
    "Report the limits alongside the numbers: which tools were sampled, when, in what language and how many times. That keeps decisions grounded and avoids claiming progress that is only noise.",
  ]),
  "ecommerce-ai-seo": section("Where to begin", [
    "Most stores do not need a new programme on day one. They need to confirm that the basics are not blocking them, then improve the product facts they already hold.",
  ], ["Confirm search crawlers can fetch product pages", "Move size, material and compatibility data into text", "Align page, markup and feed values", "Add direct answers for the most common buyer questions"]),
  "ecommerce-pagination-seo": section("A quick test you can run", [
    "Turn JavaScript off, open your largest category and try to reach the last product using links alone. If you cannot, crawlers may struggle too. Then open page two directly by its address and check that it shows different products and declares its own canonical.",
  ]),
  "ecommerce-content-seo": section("Refresh, merge or remove", [
    "An older blog often holds more opportunity than a new one. Update pages that still earn impressions, merge posts that answer the same question and redirect the weaker ones, and retire pages with no visitors, links or purpose.",
    "Do not delete on traffic figures alone. A page may support a sale, hold valuable links or answer a question customer service relies on.",
  ]),
  "ecommerce-schema-markup": section("One source of truth", [
    "Markup drifts when it is typed by hand or generated separately from the page. Build it from the same fields that render the price, stock and title, so a change updates both at once.",
    "After any theme update or new app, test one product with variants, one on sale and one out of stock. Those three catch most faults.",
  ]),
};

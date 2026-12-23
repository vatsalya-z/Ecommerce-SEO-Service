/** Writes docs/keyword-map.csv and docs/location-report.json from the content. */
import { mkdirSync, writeFileSync } from "node:fs";

import { articleBriefs } from "@/content/blogs/backlog";
import { clusters } from "@/content/clusters";
import { glossaryTerms } from "@/content/glossary";
import { guides } from "@/content/guides";
import { imageAssets } from "@/content/images";
import { locations } from "@/content/locations";
import { services } from "@/content/services";
import { allPages } from "@/content/registry";
import { isIndexable } from "@/lib/seo/indexability";
import { keywordMap } from "@/lib/seo/keywords";
import { locationBlockers } from "@/lib/seo/location-gate";

mkdirSync("docs", { recursive: true });

const cell = (value: unknown) => `"${String(value ?? "").replaceAll('"', '""')}"`;
const rows = keywordMap(allPages);
writeFileSync(
  "docs/keyword-map.csv",
  [
    "keyword,role,intent,target_url,related_keywords,page_type,priority,research_status,search_volume,keyword_difficulty",
    ...rows.map((r) =>
      [r.keyword, r.role, r.intent, r.targetUrl, r.related.join("; "), r.pageType, r.priority, r.researchStatus, r.searchVolume, r.keywordDifficulty].map(cell).join(","),
    ),
  ].join("\n") + "\n",
);

const duplicates = (values: string[]) => [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
const cities = locations.filter((l) => l.locationType === "city");
const report = {
  totalRecords: locations.length,
  cityRecords: cities.length,
  stateAndUnionTerritoryRecords: locations.length - cities.length,
  target: 600,
  generatedPages: locations.filter((l) => l.status !== "planned").length,
  reservedSlugsOnly: locations.filter((l) => l.status === "planned").length,
  published: locations.filter((l) => l.status === "published").length,
  indexable: locations.filter(isIndexable).length,
  reviewRequired: locations.filter((l) => l.reviewState === "review-required").length,
  noindex: locations.filter((l) => l.status !== "planned" && !isIndexable(l)).length,
  missingLocalContent: locations.filter((l) => l.status !== "planned" && !l.research).map((l) => l.slug),
  duplicateSlugs: duplicates(locations.map((l) => l.slug)),
  duplicateTitles: duplicates(locations.map((l) => l.seoTitle)),
  duplicateDescriptions: duplicates(locations.map((l) => l.metaDescription)),
  reviewQueue: locations.filter((l) => l.research).map((l) => ({ slug: l.slug, blockers: locationBlockers(l) })),
};
writeFileSync("docs/location-report.json", JSON.stringify(report, null, 2) + "\n");

console.log(`keyword map: ${rows.length} rows`);
console.log(`locations: ${report.totalRecords} records, ${report.generatedPages} generated, ${report.published} published, ${report.reviewRequired} review-required`);

writeFileSync(
  "docs/content-backlog.md",
  `# Content backlog\n\n${articleBriefs.length} briefs. None is written or published. Generated from \`src/content/blogs/backlog.ts\`.\n\n` +
    articleBriefs.map((b, i) => [
      `## ${i + 1}. ${b.title}`,
      `- Category: ${b.category}. Intent: ${b.intent}`,
      `- Primary keyword: ${b.primaryKeyword}. Secondary: ${b.secondaryKeywords.join(", ")}`,
      `- URL when published: /blog/${b.slug}/`,
      `- Description: ${b.metaDescription}`,
      `- Answer directly: ${b.question}`,
      `- Cover: ${b.outline.join("; ")}`,
      `- Example: ${b.example}`,
      `- FAQs: ${b.faqs.join(" ")}`,
      `- Service CTA: /services/${b.service}/`,
      `- References: ${b.references.join(" ")}`,
      `- Cover image (not yet made): ${b.coverImage.prompt}`,
    ].join("\n")).join("\n\n") + "\n",
);

const ref = (item: { title: string; briefSlug?: string; path?: string }) =>
  `${item.title}: ${[item.path && `page ${item.path}`, item.briefSlug && `brief ${item.briefSlug}`].filter(Boolean).join(", ") || "not yet briefed"}`;
writeFileSync(
  "docs/content-map.md",
  "# Content clusters and internal links\n\n" +
    clusters.map((c) => [`## ${c.name}`, `Leads to: ${c.target.join(", ")}`, `Pillar. ${ref(c.pillar)}`, ...c.supporting.map((s) => `- ${ref(s)}`)].join("\n")).join("\n\n") +
    "\n\n## Internal linking\n\n| From | To | How |\n| --- | --- | --- |\n" +
    [
      "Article | Its services, related articles, guides | Automatic, by service and category",
      "Service | Related services; guides that name it | Automatic",
      "Guide | Its services; published articles on the same services | Automatic",
      "Case study | Services involved | From the record",
      "Glossary term | Related terms and one covering page | From the record",
      "FAQ | One page with the detail | From the record",
    ].map((row) => `| ${row} |`).join("\n") +
    "\n\n### Service to guide\n\n" +
    services.map((s) => `- ${s.path}: ${guides.filter((g) => g.relatedServices.includes(s.slug)).map((g) => g.path).join(", ") || "none"}`).join("\n") +
    "\n\n### Glossary\n\n" + glossaryTerms.map((t) => `- ${t.term}: ${t.resource}`).join("\n") + "\n",
);

const imageStyle =
  "Ultra-realistic photograph, shot on a full-frame camera, 35mm lens, natural soft daylight, true-to-life colour, " +
  "realistic skin texture and correct hands, shallow depth of field, clean light interior with subtle blue accents, " +
  "Indian setting and people where people appear. Landscape 3:2. No text, letters, numbers, logos, brand names, watermarks or readable screens.";
writeFileSync(
  "docs/image-prompts.md",
  `# Image prompts (${imageAssets.length} images)

## Images kaise lagayein
1. Neeche se prompt copy karke kisi image generator me chalayein (3:2 landscape, kam se kam 1600x1067).
2. File ko bilkul diye gaye naam se us folder me save karein. Extension .jpg, .png, .webp ya .avif chalega.
3. Site dobara build ya deploy karein. Image apne aap sahi jagah lag jayegi.

Har file 1 MB se chhoti rakhein. Image me ajeeb haath, text ya logo dikhe to dobara banayein.
Kisi asli insaan, brand ya client jaisi dikhne wali image na lagayein. Pehle home page, services aur industries ki images banayein.

` +
    imageAssets.map((image, i) => [
      `## ${i + 1}. ${image.id}${image.src ? " (lag chuki hai)" : ""}`,
      `Save as: \`public${image.file}.jpg\``,
      `Alt text: ${image.alt}`,
      "```text",
      `${image.prompt.replace(/\.$/, "")}. ${imageStyle}`,
      "```",
    ].join("\n")).join("\n\n") + "\n",
);

import { isRoutable } from "@/content/registry";
import { siteConfig } from "@/lib/seo/config";
import { isIndexable } from "@/lib/seo/indexability";
import { absoluteUrl } from "@/lib/seo/url";
import type { PageRecord, TitledText } from "@/types/content";

const link = (page: PageRecord) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.intro}`;

/** A short map of the public site. Optional for consumers; not a ranking signal. */
export function llmsText(pages: PageRecord[]) {
  const open = pages.filter(isRoutable);
  const at = (paths: string[]) => paths.flatMap((path) => open.filter((page) => page.path === path));
  const sections: [string, PageRecord[]][] = [
    ["Main services", open.filter((p) => p.kind === "service")],
    ["Platforms supported", open.filter((p) => p.kind === "platform")],
    ["Industries served", open.filter((p) => p.kind === "industry")],
    ["Guides", open.filter((p) => p.kind === "guide")],
    ["Company and resources", at(["/about/", "/our-process/", "/pricing/", "/faqs/", "/resources/", "/blog/", "/contact/"])],
  ];
  return [
    `# ${siteConfig.name}`,
    `> ${siteConfig.description}`,
    `Category: ${siteConfig.category}. Primary market: India, also serving international ecommerce businesses.`,
    ...sections.filter(([, list]) => list.length).map(([title, list]) => `## ${title}\n\n${list.map(link).join("\n")}`),
  ].join("\n\n") + "\n";
}

function bodyLines(page: PageRecord) {
  const titled = (items: TitledText[]) => items.map((i) => `- ${i.title}: ${i.text}`).join("\n");
  const lines = page.sections.map((s) => [`### ${s.heading}`, ...s.paragraphs, ...(s.bullets ?? []).map((b) => `- ${b}`)].join("\n"));
  if ("detail" in page) {
    const detail = page.detail as Record<string, unknown>;
    for (const key of ["what", "overview"]) if (detail[key]) lines.push((detail[key] as string[]).join("\n"));
    for (const key of ["deliverables", "coverage"]) if (detail[key]) lines.push(titled(detail[key] as TitledText[]));
  }
  lines.push(...page.faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`));
  return lines;
}

/** Full text of reviewed pages only, so unreviewed drafts are never offered up. */
export function llmsFullText(pages: PageRecord[]) {
  const reviewed = pages.filter(isIndexable);
  const body = reviewed.map((page) => [`## ${page.title}`, `URL: ${absoluteUrl(page.path)}`, page.intro, ...bodyLines(page)].join("\n\n"));
  return [
    `# ${siteConfig.name}: full text`,
    `> ${siteConfig.description}`,
    ...(body.length ? body : ["No pages have completed editorial review yet."]),
  ].join("\n\n") + "\n";
}

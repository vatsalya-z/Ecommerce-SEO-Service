/**
 * Crawls a running build of the site and writes reports/seo-report.json.
 *
 *   npm run build && npx next start -p 3218
 *   npm run seo:audit -- http://localhost:3218
 *
 * Exits 1 when there are errors. Warnings are for editorial follow-up.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { parse } from "node-html-parser";

const base = (process.argv[2] ?? "http://localhost:3218").replace(/\/$/, "");
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ecommerceseoservice.in").replace(/\/$/, "");
const THIN_WORDS = 250;

type Issue = { level: "error" | "warning"; check: string; page: string; detail: string };
const issues: Issue[] = [];
const report = (level: Issue["level"], check: string, page: string, detail = "") =>
  issues.push({ level, check, page, detail });

interface Page {
  title: string;
  description: string;
  noindex: boolean;
  words: number;
  links: string[];
  text: string;
}

const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
const built = Object.keys(manifest.routes)
  .filter((route) => !/\.\w+$|^\/_|^\/og\//.test(route))
  .map((route) => (route === "/" ? "/" : `${route}/`));

const pages = new Map<string, Page>();
const statuses = new Map<string, number>();
const queue = ["/", ...built];

async function status(path: string) {
  if (!statuses.has(path)) {
    statuses.set(path, (await fetch(base + path, { redirect: "manual" })).status);
  }
  return statuses.get(path)!;
}

while (queue.length) {
  const path = queue.shift()!;
  if (pages.has(path)) continue;
  const response = await fetch(base + path, { redirect: "manual" });
  statuses.set(path, response.status);
  if (response.status !== 200) {
    if (built.includes(path)) report("error", "page-status", path, String(response.status));
    continue;
  }
  if (!response.headers.get("content-type")?.includes("text/html")) continue;
  const root = parse(await response.text());

  const title = root.querySelector("title")?.text.trim() ?? "";
  const description = root.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
  const noindex = /noindex/.test(root.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "");
  if (!title) report("error", "missing-title", path);
  if (!description) report("error", "missing-description", path);

  const h1 = root.querySelectorAll("h1").length;
  if (h1 !== 1) report("error", h1 ? "multiple-h1" : "missing-h1", path, String(h1));

  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute("href");
  if (!canonical) report("error", "missing-canonical", path);
  else if (canonical.replace(/\/$/, "") !== (siteUrl + path).replace(/\/$/, "")) report("error", "invalid-canonical", path, canonical);

  if (!root.querySelector('meta[property="og:title"]')) report("error", "missing-open-graph", path);
  if (!root.querySelector('meta[property="og:image"]')) report("error", "missing-social-image", path);
  if (path !== "/" && !root.querySelector('nav[aria-label="Breadcrumb" i]')) report("error", "missing-breadcrumbs", path);

  for (const img of root.querySelectorAll("img")) {
    if (img.getAttribute("alt") === undefined) report("error", "missing-alt", path, img.getAttribute("src") ?? "");
  }

  const types: string[] = [];
  for (const script of root.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(script.text);
      if (!data["@context"] || !data["@type"]) report("error", "invalid-json-ld", path, "no @context or @type");
      types.push(String(data["@type"]));
    } catch (error) {
      report("error", "invalid-json-ld", path, String(error));
    }
  }
  if (!types.length) report("error", "missing-json-ld", path);
  for (const type of ["Organization", "BreadcrumbList", "Service"]) {
    if (types.filter((t) => t === type).length > 1) report("error", "duplicate-entity", path, type);
  }

  const links = root
    .querySelectorAll("a[href]")
    .map((a) => a.getAttribute("href")!.split("#")[0]!.split("?")[0]!)
    .filter((href) => href.startsWith("/") && !href.startsWith("//"));
  queue.push(...links.filter((href) => !pages.has(href) && !/\.\w+$/.test(href)));

  const main = root.querySelector("main") ?? root;
  main.querySelectorAll("script, style, form, nav").forEach((node) => node.remove());
  const text = main.structuredText.replace(/\s+/g, " ").trim();
  pages.set(path, { title, description, noindex, words: text.split(" ").length, links, text });
}

for (const [path, page] of pages) {
  for (const href of new Set(page.links)) {
    const code = await status(href);
    if (code >= 400) report("error", "broken-link", path, `${href} (${code})`);
    else if (code >= 300) report("warning", "redirecting-link", path, href);
  }
  if (page.words < THIN_WORDS) {
    report(page.noindex ? "warning" : "error", "thin-content", path, `${page.words} words`);
  }
}

for (const field of ["title", "description", "text"] as const) {
  const seen = new Map<string, string>();
  for (const [path, page] of pages) {
    const other = seen.get(page[field]);
    if (other) report("error", field === "text" ? "duplicate-content" : `duplicate-${field}`, path, `same as ${other}`);
    else seen.set(page[field], path);
  }
}

// Orphan: nothing else links to it.
const linked = new Set([...pages].flatMap(([path, page]) => page.links.filter((href) => href !== path)));
for (const path of pages.keys()) {
  if (path !== "/" && !linked.has(path)) {
    report(pages.get(path)!.noindex ? "warning" : "error", "orphan-page", path);
  }
}

// Sitemaps: every listed URL must be a 200, indexable, self-canonical page.
const locs = async (path: string) =>
  [...(await (await fetch(base + path)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.replace(siteUrl, ""));
const inSitemap: string[] = [];
for (const file of await locs("/sitemap.xml")) inSitemap.push(...(await locs(file)));
for (const path of inSitemap) {
  const page = pages.get(path);
  if ((await status(path)) !== 200) report("error", "invalid-sitemap-url", path, String(await status(path)));
  else if (page?.noindex) report("error", "noindex-in-sitemap", path);
  if (inSitemap.indexOf(path) !== inSitemap.lastIndexOf(path)) report("error", "duplicate-sitemap-url", path);
}
for (const [path, page] of pages) {
  if (!page.noindex && !inSitemap.includes(path)) report("warning", "indexable-not-in-sitemap", path);
}

const count = (level: Issue["level"]) => issues.filter((i) => i.level === level).length;
const byCheck: Record<string, number> = {};
for (const issue of issues) byCheck[issue.check] = (byCheck[issue.check] ?? 0) + 1;

const summary = {
  crawledPages: pages.size,
  indexablePages: [...pages.values()].filter((p) => !p.noindex).length,
  noindexPages: [...pages.values()].filter((p) => p.noindex).length,
  sitemapUrls: inSitemap.length,
  errors: count("error"),
  warnings: count("warning"),
  byCheck,
};
mkdirSync("reports", { recursive: true });
writeFileSync("reports/seo-report.json", JSON.stringify({ generatedFor: base, summary, issues }, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
process.exitCode = summary.errors ? 1 : 0;

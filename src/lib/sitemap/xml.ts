import type { SitemapEntry } from "@/lib/sitemap/entries";
import { absoluteUrl } from "@/lib/seo/url";

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const lastmod = (date?: string) => (date ? `<lastmod>${date}</lastmod>` : "");

const document = (root: string, body: string) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<${root} xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</${root}>\n`;

export function urlsetXml(entries: SitemapEntry[]) {
  return document(
    "urlset",
    entries.map((e) => `<url><loc>${escape(e.url)}</loc>${lastmod(e.lastModified)}</url>`).join("\n"),
  );
}

/** Lists only segments that have URLs. */
export function indexXml(segments: Record<string, SitemapEntry[]>) {
  return document(
    "sitemapindex",
    Object.entries(segments)
      .filter(([, entries]) => entries.length > 0)
      .map(([name, entries]) => {
        const latest = entries.map((e) => e.lastModified ?? "").sort().at(-1);
        return `<sitemap><loc>${escape(absoluteUrl(`/sitemaps/${name}.xml`))}</loc>${lastmod(latest || undefined)}</sitemap>`;
      })
      .join("\n"),
  );
}

export const xmlResponse = (body: string) =>
  new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });

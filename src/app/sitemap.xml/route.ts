import { allPages } from "@/content/registry";
import { sitemapSegments } from "@/lib/sitemap/entries";
import { indexXml, xmlResponse } from "@/lib/sitemap/xml";

export const dynamic = "force-static";

export function GET() {
  return xmlResponse(indexXml(sitemapSegments(allPages)));
}

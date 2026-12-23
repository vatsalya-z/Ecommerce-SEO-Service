import { allPages } from "@/content/registry";
import { sitemapSegments } from "@/lib/sitemap/entries";
import { urlsetXml, xmlResponse } from "@/lib/sitemap/xml";

export const dynamic = "force-static";
export const dynamicParams = false;

const segments = sitemapSegments(allPages);

export function generateStaticParams() {
  return Object.keys(segments).map((name) => ({ file: `${name}.xml` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return xmlResponse(urlsetXml(segments[file.replace(/\.xml$/, "")] ?? []));
}

import { guides } from "@/content/guides";
import { siteConfig } from "@/lib/seo/config";
import { absoluteUrl } from "@/lib/seo/url";

export const dynamic = "force-static";
export const dynamicParams = false;

const lists = guides.filter((guide) => guide.checklist);

export function generateStaticParams() {
  return lists.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = lists.find((item) => item.slug === slug);
  if (!guide) return new Response("Not found", { status: 404 });
  const body = [guide.title, `${siteConfig.name}: ${absoluteUrl(guide.path)}`, "", ...guide.checklist!.map((item) => `[ ] ${item}`)].join("\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Disposition": `attachment; filename="${slug}.txt"`, "X-Robots-Tag": "noindex" },
  });
}

import { allPages } from "@/content/registry";
import { llmsFullText } from "@/lib/seo/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullText(allPages), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

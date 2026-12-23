import { BlogIndex } from "@/components/editorial/blog-index";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata(getStaticPage("/blog/"));

export default function BlogPage() {
  return <BlogIndex number={1} />;
}

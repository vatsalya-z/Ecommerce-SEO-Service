import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { blogArticles } from "@/content/blogs";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/blog/");

export const metadata = buildMetadata(page);

export default function BlogPage() {
  return (
    <PageView page={page}>
      <LinkGrid pages={blogArticles.filter(isRoutable)} />
    </PageView>
  );
}

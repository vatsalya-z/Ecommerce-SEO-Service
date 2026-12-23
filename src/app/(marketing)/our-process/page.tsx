import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/our-process/");

export const metadata = buildMetadata(page);

export default function OurProcessPage() {
  return <PageView page={page} image="process" />;
}

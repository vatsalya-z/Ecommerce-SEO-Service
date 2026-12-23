import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { services } from "@/content/services";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/services/");

export const metadata = buildMetadata(page);

export default function ServicesPage() {
  return (
    <PageView page={page}>
      <LinkGrid pages={services.filter(isRoutable)} />
    </PageView>
  );
}

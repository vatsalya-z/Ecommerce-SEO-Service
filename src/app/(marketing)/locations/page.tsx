import { LinkGrid } from "@/components/content/link-grid";
import { PageView } from "@/components/pages/page-view";
import { locations } from "@/content/locations";
import { getStaticPage, isRoutable } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/locations/");

export const metadata = buildMetadata(page);

export default function LocationsPage() {
  const routable = locations.filter(isRoutable);
  return (
    <PageView page={page}>
      <section className="space-y-5">
        <h2 className="text-h2">Cities</h2>
        <LinkGrid pages={routable.filter((item) => item.locationType === "city")} />
      </section>
      <section className="space-y-5">
        <h2 className="text-h2">States and union territories</h2>
        <LinkGrid pages={routable.filter((item) => item.locationType !== "city")} />
      </section>
    </PageView>
  );
}

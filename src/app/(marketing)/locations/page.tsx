import Link from "next/link";

import { CityLinks } from "@/components/locations/city-links";
import { PageView } from "@/components/pages/page-view";
import { citiesInState, routableLocations } from "@/content/locations/queries";
import { getStaticPage } from "@/content/registry";
import { regions } from "@/data/regions";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/locations/");

export const metadata = buildMetadata(page);

export default function LocationsPage() {
  const states = routableLocations.filter((item) => item.locationType !== "city");
  return (
    <PageView page={page}>
      <nav aria-label="Regions" className="flex flex-wrap gap-3 text-sm font-semibold">
        {regions.map((region) => (
          <a key={region} href={`#${region.toLowerCase()}`} className="rounded-md border border-border px-4 py-2.5 text-primary">{region} India</a>
        ))}
      </nav>
      {regions.map((region) => (
        <section key={region} id={region.toLowerCase()} className="space-y-6">
          <h2 className="text-h2">{region} India</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {states.filter((state) => state.region === region).map((state) => (
              <div key={state.path} className="space-y-3">
                <h3 className="text-h3"><Link href={state.path} className="hover:text-primary">{state.title}</Link></h3>
                <CityLinks items={citiesInState(state.slug)} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </PageView>
  );
}

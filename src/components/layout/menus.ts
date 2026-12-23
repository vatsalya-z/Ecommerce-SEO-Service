import { getPage } from "@/content/registry";
import { featuredCities } from "@/data/locations-featured";
import { industryMenu, platformMenu, resourceMenu, type NavMenu } from "@/data/navigation";
import { serviceGroups } from "@/data/service-groups";

const title = (path: string) => getPage(path)?.title ?? path;

export const cityLinks = featuredCities.map((slug) => {
  const path = `/locations/${slug}/`;
  return { label: title(path), path };
});

/** Built on the server so page content never reaches the browser bundle. */
export const menus: NavMenu[] = [
  {
    label: "Services",
    path: "/services/",
    groups: serviceGroups.map((group) => ({
      label: group.label,
      links: group.slugs.map((slug) => ({ label: title(`/services/${slug}/`), path: `/services/${slug}/` })),
    })),
  },
  { label: "Platforms", path: "/platforms/", groups: [{ links: platformMenu }] },
  { label: "Industries", path: "/industries/", groups: [{ links: industryMenu }] },
  { label: "Locations", path: "/locations/", groups: [{ links: cityLinks }] },
  { label: "Resources", path: "/resources/", groups: [{ links: resourceMenu }] },
];

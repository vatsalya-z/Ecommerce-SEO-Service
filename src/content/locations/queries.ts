import { locations } from "@/content/locations";
import type { LocationPage } from "@/types/content";

export const routableLocations = locations.filter((item) => item.status !== "planned");
export const routableCities = routableLocations.filter((item) => item.locationType === "city");

export function citiesInState(stateSlug: string) {
  return routableCities.filter((item) => item.stateSlug === stateSlug);
}

/** Same urban area first, then the same state, then the same region. */
export function relatedCities(page: LocationPage, limit = 6) {
  const score = (other: LocationPage) =>
    (page.metroArea && other.metroArea === page.metroArea ? 4 : 0) +
    (other.stateSlug === (page.stateSlug ?? page.slug) ? 2 : 0) +
    (other.region === page.region ? 1 : 0);
  return routableCities
    .filter((other) => other.slug !== page.slug && score(other) > 0)
    .sort((a, b) => score(b) - score(a) || a.title.localeCompare(b.title))
    .slice(0, limit);
}

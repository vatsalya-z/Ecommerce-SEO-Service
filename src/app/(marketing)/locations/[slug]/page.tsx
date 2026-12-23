import { notFound } from "next/navigation";

import { LocationView } from "@/components/locations/location-view";
import { createDetailRoute } from "@/components/pages/detail-route";
import { locations } from "@/content/locations";
import { routableLocations } from "@/content/locations/queries";

const route = createDetailRoute(locations);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = routableLocations.find((item) => item.slug === slug) ?? notFound();
  return <LocationView page={page} />;
}

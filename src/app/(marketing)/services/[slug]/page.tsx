import { notFound } from "next/navigation";

import { createDetailRoute } from "@/components/pages/detail-route";
import { ServiceView } from "@/components/services/service-view";
import { services } from "@/content/services";

const route = createDetailRoute(services);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = services.find((service) => service.slug === slug) ?? notFound();
  return <ServiceView page={page} />;
}

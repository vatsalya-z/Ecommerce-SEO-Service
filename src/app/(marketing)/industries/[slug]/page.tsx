import { notFound } from "next/navigation";

import { createDetailRoute } from "@/components/pages/detail-route";
import { TopicView } from "@/components/topics/topic-view";
import { industries } from "@/content/industries";

const route = createDetailRoute(industries);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = industries.find((item) => item.slug === slug) ?? notFound();
  return <TopicView page={page} />;
}

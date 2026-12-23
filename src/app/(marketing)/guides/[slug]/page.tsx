import { notFound } from "next/navigation";

import { GuideView } from "@/components/editorial/guide-view";
import { createDetailRoute } from "@/components/pages/detail-route";
import { guides } from "@/content/guides";
import { isRoutable } from "@/content/registry";

const route = createDetailRoute(guides);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = guides.find((item) => item.slug === slug && isRoutable(item)) ?? notFound();
  return <GuideView guide={page} />;
}

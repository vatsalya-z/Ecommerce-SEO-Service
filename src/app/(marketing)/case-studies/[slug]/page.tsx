import { notFound } from "next/navigation";

import { CaseStudyView } from "@/components/editorial/case-study-view";
import { createDetailRoute } from "@/components/pages/detail-route";
import { caseStudies } from "@/content/case-studies";
import { isRoutable } from "@/content/registry";

const route = createDetailRoute(caseStudies);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = caseStudies.find((item) => item.slug === slug && isRoutable(item)) ?? notFound();
  return <CaseStudyView study={page} />;
}

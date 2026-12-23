import { createDetailRoute } from "@/components/pages/detail-route";
import { caseStudies } from "@/content/case-studies";

const route = createDetailRoute(caseStudies);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

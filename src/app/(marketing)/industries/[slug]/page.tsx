import { createDetailRoute } from "@/components/pages/detail-route";
import { industries } from "@/content/industries";

const route = createDetailRoute(industries);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

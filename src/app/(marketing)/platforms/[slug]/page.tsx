import { createDetailRoute } from "@/components/pages/detail-route";
import { platforms } from "@/content/platforms";

const route = createDetailRoute(platforms);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

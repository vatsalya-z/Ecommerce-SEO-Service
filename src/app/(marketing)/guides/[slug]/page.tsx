import { createDetailRoute } from "@/components/pages/detail-route";
import { guides } from "@/content/guides";

const route = createDetailRoute(guides);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

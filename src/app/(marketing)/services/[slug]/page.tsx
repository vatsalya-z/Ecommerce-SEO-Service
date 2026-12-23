import { createDetailRoute } from "@/components/pages/detail-route";
import { services } from "@/content/services";

const route = createDetailRoute(services);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

import { createDetailRoute } from "@/components/pages/detail-route";
import { locations } from "@/content/locations";

const route = createDetailRoute(locations);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

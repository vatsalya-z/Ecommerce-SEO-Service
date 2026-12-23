import { createDetailRoute } from "@/components/pages/detail-route";
import { blogArticles } from "@/content/blogs";

const route = createDetailRoute(blogArticles);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

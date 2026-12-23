import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/seo/config";
import { trainingCrawlers } from "@/lib/seo/crawlers";

export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.allowIndexing) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...(siteConfig.allowAiTraining ? [] : [{ userAgent: trainingCrawlers, disallow: "/" }]),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}

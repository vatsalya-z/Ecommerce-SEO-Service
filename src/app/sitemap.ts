import type { MetadataRoute } from "next";

import { allPages } from "@/content/registry";
import { sitemapEntries } from "@/lib/sitemap/entries";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(allPages);
}

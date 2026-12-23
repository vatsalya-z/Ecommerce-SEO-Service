/** Submits sitemap URLs to IndexNow (Bing and others). Run after publishing on production. */
import { allPages } from "@/content/registry";
import { siteConfig } from "@/lib/seo/config";
import { sitemapEntries } from "@/lib/sitemap/entries";

const key = process.env.INDEXNOW_KEY;
const urlList = sitemapEntries(allPages).map((entry) => entry.url);

if (!key) console.log("INDEXNOW_KEY is not set. Nothing sent.");
else if (!siteConfig.allowIndexing) console.log("ALLOW_INDEXING is not true. Nothing sent.");
else if (urlList.length === 0) console.log("No published URLs. Nothing sent.");
else {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(siteConfig.url).host, key, keyLocation: `${siteConfig.url}/indexnow-key.txt`, urlList }),
  });
  console.log(`IndexNow responded ${response.status} for ${urlList.length} URLs`);
}

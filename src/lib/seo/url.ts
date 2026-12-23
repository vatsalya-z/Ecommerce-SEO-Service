import { siteConfig } from "@/lib/seo/config";

/** Absolute URL following the site's trailing-slash rule (files keep their extension). */
export function absoluteUrl(path = "/") {
  const clean = `/${path}`.replace(/\/{2,}/g, "/");
  const isFile = /\.[a-z0-9]+$/i.test(clean);
  const normalised = isFile || clean.endsWith("/") ? clean : `${clean}/`;
  return `${siteConfig.url}${normalised}`;
}

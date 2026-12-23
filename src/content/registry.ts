import { blogArticles } from "@/content/blogs";
import { caseStudies } from "@/content/case-studies";
import { guides } from "@/content/guides";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";
import { staticPages } from "@/content/pages";
import { platforms } from "@/content/platforms";
import { services } from "@/content/services";
import type { PageRecord } from "@/types/content";

/** Every page the site knows about. SEO, sitemap, links and tests read from here. */
export const allPages: PageRecord[] = [
  ...staticPages,
  ...services,
  ...platforms,
  ...industries,
  ...locations,
  ...blogArticles,
  ...guides,
  ...caseStudies,
];

const byPath = new Map(allPages.map((page) => [page.path, page]));

export function isRoutable(page: PageRecord) {
  return page.status !== "planned";
}

export function getPage(path: string): PageRecord | undefined {
  return byPath.get(path);
}

export function getStaticPage(path: string): PageRecord {
  const page = byPath.get(path);
  if (!page) throw new Error(`No content record for ${path}`);
  return page;
}

export function serviceLinks(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const page = byPath.get(`/services/${slug}/`);
    return page && isRoutable(page) ? [page] : [];
  });
}

export function resourceLinks(paths: string[]) {
  return paths.flatMap((path) => {
    const page = byPath.get(path);
    return page && isRoutable(page) ? [page] : [];
  });
}

import { getPage } from "@/content/registry";
import type { Breadcrumb, PageRecord } from "@/types/content";

/** Home, then each ancestor that has a page of its own, then the page itself. */
export function getBreadcrumbs(page: PageRecord): Breadcrumb[] {
  if (page.breadcrumbs) return page.breadcrumbs;

  const segments = page.path.split("/").filter(Boolean);
  const ancestors = segments.slice(0, -1).flatMap((_, i) => {
    const parent = getPage(`/${segments.slice(0, i + 1).join("/")}/`);
    return parent ? [{ name: parent.title, path: parent.path }] : [];
  });

  if (page.path === "/") return [{ name: "Home", path: "/" }];
  return [{ name: "Home", path: "/" }, ...ancestors, { name: page.title, path: page.path }];
}

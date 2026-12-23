import type { ReactNode } from "react";

import { ContentSections } from "@/components/content/content-sections";
import { FaqList } from "@/components/content/faq-list";
import { LinkGrid } from "@/components/content/link-grid";
import { Media } from "@/components/content/media";
import { JsonLd } from "@/components/schema/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Container } from "@/components/ui/container";
import { resourceLinks, serviceLinks } from "@/content/registry";
import { pageSchemas } from "@/lib/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import type { Guide, PageRecord } from "@/types/content";

/** Shared page layout. It renders the only H1 on the page. */
export function PageView({ page, image, children }: { page: PageRecord; image?: string; children?: ReactNode }) {
  const breadcrumbs = getBreadcrumbs(page);
  const services = serviceLinks(page.relatedServices);
  const resources = resourceLinks(page.relatedResources);

  return (
    <>
      {pageSchemas(page, breadcrumbs).map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}

      <header className="page-hero border-b border-border py-10 sm:py-14">
        <Container className="space-y-5">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="max-w-3xl text-h1">{page.h1}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
        </Container>
      </header>

      <Container className="space-y-14 py-12 sm:py-16">
        {image && <Media id={image} optional priority sizes="(min-width: 1024px) 896px, 100vw" className="max-w-4xl rounded-lg" />}
        {page.sections.length > 0 && <ContentSections sections={page.sections} />}

        {"references" in page && (
          <section className="max-w-3xl space-y-3">
            <h2 className="text-h3">References</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {(page as Guide).references?.map((item) => (
                <li key={item.url}><a href={item.url} rel="noopener" target="_blank" className="underline hover:text-primary">{item.title}</a></li>
              ))}
            </ul>
          </section>
        )}

        {children}

        {page.faqs.length > 0 && (
          <section className="max-w-3xl space-y-5">
            <h2 className="text-h2">Frequently asked questions</h2>
            <FaqList faqs={page.faqs} />
          </section>
        )}
        {services.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-h2">Related services</h2>
            <LinkGrid pages={services} />
          </section>
        )}
        {resources.length > 0 && (
          <section className="space-y-5">
            <h2 className="text-h2">Related resources</h2>
            <LinkGrid pages={resources} />
          </section>
        )}
      </Container>
    </>
  );
}

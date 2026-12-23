import type { ReactNode } from "react";

import { FaqList } from "@/components/content/faq-list";
import { LinkGrid } from "@/components/content/link-grid";
import { JsonLd } from "@/components/schema/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Container } from "@/components/ui/container";
import { resourceLinks, serviceLinks } from "@/content/registry";
import { pageSchemas } from "@/lib/schema";
import { getBreadcrumbs } from "@/lib/seo/breadcrumbs";
import type { PageRecord } from "@/types/content";

/** Shared page layout. It renders the only H1 on the page. */
export function PageView({ page, children }: { page: PageRecord; children?: ReactNode }) {
  const breadcrumbs = getBreadcrumbs(page);
  const services = serviceLinks(page.relatedServices);
  const resources = resourceLinks(page.relatedResources);

  return (
    <>
      {pageSchemas(page, breadcrumbs).map((schema, i) => (
        <JsonLd key={i} data={schema} />
      ))}

      <header className="border-b border-border bg-surface py-10 sm:py-14">
        <Container className="space-y-5">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="max-w-3xl text-h1">{page.h1}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
        </Container>
      </header>

      <Container className="space-y-14 py-12 sm:py-16">
        {page.sections.map((section) => (
          <section key={section.id} id={section.id} className="max-w-3xl space-y-4">
            <h2 className="text-h2">{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="leading-relaxed">{text}</p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-2 pl-5">
                {section.bullets.map((text) => <li key={text}>{text}</li>)}
              </ul>
            )}
          </section>
        ))}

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

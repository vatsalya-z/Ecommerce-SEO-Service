import { FaqList } from "@/components/content/faq-list";
import { PageView } from "@/components/pages/page-view";
import { JsonLd } from "@/components/schema/json-ld";
import { faqCategories, generalFaqs } from "@/content/faqs";
import { getStaticPage } from "@/content/registry";
import { faqSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/faqs/");

export const metadata = buildMetadata(page);

export default function FaqsPage() {
  return (
    <PageView page={page}>
      <JsonLd data={faqSchema(generalFaqs)} />
      <nav aria-label="Question categories" className="flex flex-wrap gap-2">
        {faqCategories.map((category) => (
          <a key={category.id} href={`#${category.id}`} className="rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-primary">{category.title}</a>
        ))}
      </nav>
      {faqCategories.map((category) => (
        <section key={category.id} id={category.id} className="max-w-3xl space-y-5">
          <h2 className="text-h2">{category.title}</h2>
          <FaqList faqs={category.faqs} />
        </section>
      ))}
    </PageView>
  );
}

import { FaqList } from "@/components/content/faq-list";
import { JsonLd } from "@/components/schema/json-ld";
import { generalFaqs } from "@/content/faqs";
import { faqSchema } from "@/lib/schema";
import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/faqs/");

export const metadata = buildMetadata(page);

export default function FaqsPage() {
  return (
    <PageView page={page}>
      {generalFaqs.length > 0 && (
        <>
          <JsonLd data={faqSchema(generalFaqs)} />
          <FaqList faqs={generalFaqs} />
        </>
      )}
    </PageView>
  );
}

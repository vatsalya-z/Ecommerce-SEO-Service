import { testimonials } from "@/content/testimonials";
import { PageView } from "@/components/pages/page-view";
import { getStaticPage } from "@/content/registry";
import { buildMetadata } from "@/lib/seo/metadata";

const page = getStaticPage("/testimonials/");

export const metadata = buildMetadata(page);

export default function TestimonialsPage() {
  return (
    <PageView page={page}>
      {testimonials.length === 0 ? (
        <p className="text-muted-foreground">No testimonials have been published yet.</p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {testimonials.map((item) => (
            <li key={item.id} className="rounded-lg border border-border p-6 shadow-card">
              <blockquote>{item.quote}</blockquote>
              <p className="mt-4 text-sm text-muted-foreground">
                {item.personName}, {item.role}, {item.company}
              </p>
            </li>
          ))}
        </ul>
      )}
    </PageView>
  );
}

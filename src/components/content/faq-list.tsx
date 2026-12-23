import { Plus } from "lucide-react";
import Link from "next/link";

import type { Faq } from "@/types/content";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
      {faqs.map((faq) => (
        <details key={faq.question} className="smooth-details group p-5 transition-colors open:bg-accent-subtle/50 hover:bg-surface">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold">
            {faq.question}
            <Plus aria-hidden className="mt-0.5 size-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="mt-3 leading-relaxed text-muted-foreground">{faq.answer}</p>
          {faq.learnMore && (
            <p className="mt-2 text-sm font-semibold">
              <Link href={faq.learnMore} className="text-primary underline">
                Read more<span className="sr-only">: {faq.question}</span>
              </Link>
            </p>
          )}
        </details>
      ))}
    </div>
  );
}

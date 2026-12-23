import Link from "next/link";

import type { Faq } from "@/types/content";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-border rounded-lg border border-border">
      {faqs.map((faq) => (
        <details key={faq.question} className="group p-5">
          <summary className="cursor-pointer font-semibold">{faq.question}</summary>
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

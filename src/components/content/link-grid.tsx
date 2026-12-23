import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { PageRecord } from "@/types/content";

export function LinkGrid({ pages }: { pages: PageRecord[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((page) => (
        <li key={page.path}>
          <Link
            href={page.path}
            className="card-line group flex h-full flex-col gap-2 rounded-lg border border-border bg-background p-5 shadow-card transition duration-300 hover:border-accent hover:shadow-raised motion-safe:hover:-translate-y-1"
          >
            <span className="flex items-center justify-between gap-3 font-heading font-semibold">
              {page.title}
              <ArrowRight aria-hidden className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </span>
            <span className="text-sm leading-relaxed text-muted-foreground">{page.intro}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

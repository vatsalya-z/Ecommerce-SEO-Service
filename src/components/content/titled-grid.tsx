import { Check } from "lucide-react";

import type { TitledText } from "@/types/content";

export function TitledGrid({ items }: { items: TitledText[] }) {
  return (
    <ul className="reveal-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="card-line rounded-lg border border-border bg-background p-5 shadow-card transition-shadow duration-300 hover:shadow-raised">
          <h3 className="flex gap-2 text-base">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-success" />
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function Section({
  id, eyebrow, title, intro, tone = "white", center, className, children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "white" | "surface" | "blue";
  center?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 sm:py-20",
        tone === "surface" && "border-y border-border bg-surface",
        tone === "blue" && "border-y border-border bg-accent-subtle",
        className,
      )}
    >
      <Container className="space-y-10">
        {title && (
          <div className={cn("reveal max-w-2xl space-y-3", center && "mx-auto text-center")}>
            {eyebrow && <p className="text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>}
            <h2 className="text-h2 text-balance">{title}</h2>
            {intro && <p className="text-lg leading-relaxed text-muted-foreground">{intro}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

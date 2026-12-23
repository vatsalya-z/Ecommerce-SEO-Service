import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function CtaBand({
  title, text, label = "Get Your Free SEO Audit", href = "/free-ecommerce-seo-audit/",
}: {
  title: string;
  text: string;
  label?: string;
  href?: string;
}) {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="reveal flex flex-col items-start gap-6 rounded-lg border border-border bg-accent-subtle p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-h2 text-balance text-deep">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">{text}</p>
          </div>
          <Link href={href} className={buttonVariants({ className: "shrink-0" })}>{label}</Link>
        </div>
      </Container>
    </section>
  );
}

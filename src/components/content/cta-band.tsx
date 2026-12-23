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
        <div className="reveal flex flex-col items-start gap-6 relative isolate overflow-hidden rounded-2xl bg-linear-to-br from-deep to-primary-hover p-8 text-primary-foreground shadow-raised sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <span aria-hidden className="float absolute -top-16 -right-10 -z-10 size-56 rounded-full bg-background/10" />
          <span aria-hidden className="absolute -bottom-20 left-1/3 -z-10 size-48 rounded-full bg-background/5" />
          <div className="max-w-2xl space-y-3">
            <h2 className="text-h2 text-balance">{title}</h2>
            <p className="leading-relaxed text-primary-foreground/90">{text}</p>
          </div>
          <Link href={href} className={buttonVariants({ variant: "outline", className: "btn-shine shrink-0 border-transparent" })}>{label}</Link>
        </div>
      </Container>
    </section>
  );
}

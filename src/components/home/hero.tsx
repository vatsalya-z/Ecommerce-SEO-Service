import { ArrowRight, Search, ShoppingBag, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";

import { Media } from "@/components/content/media";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { imageAssets } from "@/content/images";

/** Stand-in for the hero photograph. Carries no figures, brands or results. */
function HeroIllustration() {
  return (
    <figure className="rounded-lg border border-border bg-background p-4 shadow-raised sm:p-5">
      <div className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-muted-foreground">
        <Search aria-hidden className="size-4 text-primary" /> cotton kurta for women
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {["Category page", "Product page", "Buying guide"].map((label) => (
          <div key={label} className="rounded-md border border-border p-2">
            <div className="flex aspect-square items-center justify-center rounded-sm bg-accent-subtle">
              <ShoppingBag aria-hidden className="size-7 text-deep/60" strokeWidth={1.25} />
            </div>
            <p className="mt-2 text-xs font-semibold">{label}</p>
            <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-muted" />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-md border border-border p-4">
        <p className="flex items-center gap-2 text-xs font-semibold">
          <TrendingUp aria-hidden className="size-4 text-success" /> Organic visibility over time
        </p>
        <svg aria-hidden viewBox="0 0 300 90" className="mt-2 w-full">
          <path d="M0 75H300M0 45H300M0 15H300" className="stroke-border" />
          <path d="M0 76C40 72 60 74 90 62S150 58 180 42 250 34 300 10V90H0Z" className="fill-accent-subtle" />
          <path d="M0 76C40 72 60 74 90 62S150 58 180 42 250 34 300 10" fill="none" className="stroke-primary" strokeWidth="2.5" />
        </svg>
      </div>
      <figcaption className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <Sparkles aria-hidden className="size-3.5" /> Illustrative interface, not client data.
      </figcaption>
    </figure>
  );
}

export function Hero({ title }: { title: string }) {
  const photoReady = imageAssets.some((image) => image.id === "home-hero" && image.src);

  return (
    <section className="hero-surface py-12 sm:py-20">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-copy space-y-6">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">Ecommerce SEO Agency</p>
          <h1 className="text-display text-balance text-deep">{title}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            From product page optimisation and technical SEO to Shopify growth and AI search visibility, we help
            ecommerce brands build stronger organic visibility and attract more qualified customers.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/free-ecommerce-seo-audit/" className={buttonVariants()}>
              Get Free Ecommerce SEO Audit <ArrowRight aria-hidden className="size-4" />
            </Link>
            <Link href="/services/" className={buttonVariants({ variant: "outline" })}>Explore Our SEO Services</Link>
          </div>
          <p className="text-sm font-medium text-muted-foreground">
            Ecommerce SEO | Product SEO | Technical SEO | AI Search Optimization
          </p>
        </div>
        <div className="hero-art relative">
          {photoReady ? (
            <Media id="home-hero" icon={ShoppingBag} priority sizes="(min-width: 1024px) 45vw, 100vw" className="rounded-2xl shadow-raised" />
          ) : (
            <HeroIllustration />
          )}
          <p aria-hidden className="float absolute -top-4 -left-3 hidden items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold shadow-raised sm:flex">
            <Search className="size-4 text-primary" /> Category and product SEO
          </p>
          <p aria-hidden className="float absolute -right-2 -bottom-4 hidden items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold shadow-raised [animation-delay:-3s] sm:flex">
            <Sparkles className="size-4 text-primary" /> AI search ready
          </p>
        </div>
      </Container>
    </section>
  );
}

import {
  Apple, ArrowRight, Baby, BadgeCheck, BarChart3, Bot, Boxes, Braces, ClipboardCheck, Code2, Cpu,
  CupSoda, Dumbbell, FileSearch, Footprints, Gem, HeartPulse, Lamp, LayoutGrid, LineChart, ListChecks,
  MapPin, MessagesSquare, Package, PackageSearch, PenLine, Puzzle, ServerCog, Settings2, Shirt,
  ShoppingBag, ShoppingCart, Sofa, Sparkles, Store, Swords, Tags, TrendingDown, Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { IconCard } from "@/components/content/icon-card";
import { Media } from "@/components/content/media";
import { cityLinks } from "@/components/layout/menus";
import { PricingCards } from "@/components/pricing/pricing-cards";
import { Slider } from "@/components/ui/slider";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { caseStudies } from "@/content/case-studies";
import { guides } from "@/content/guides";
import { testimonials } from "@/content/testimonials";
import { readingMinutes } from "@/lib/content/reading-time";

export function TrustBar() {
  const items: [LucideIcon, string][] = [
    [ShoppingBag, "Ecommerce-only SEO focus"],
    [Store, "Shopify and WooCommerce specialisation"],
    [Wrench, "Hands-on technical SEO"],
    [BarChart3, "Transparent reporting"],
    [LineChart, "Data-led priorities"],
  ];
  return (
    <section aria-label="What we offer" className="border-y border-border bg-surface py-6">
      <Container>
        <ul className="reveal-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(([Icon, label]) => (
            <li key={label} className="group flex items-center gap-3 rounded-md p-2 text-sm font-semibold transition hover:bg-background hover:shadow-card">
              <Icon aria-hidden className="size-5 shrink-0 text-primary transition-transform group-hover:scale-125" strokeWidth={1.75} />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Problems() {
  const items: [LucideIcon, string, string][] = [
    [PackageSearch, "Products not ranking on Google", "Product pages are thin, duplicated from suppliers or never indexed."],
    [TrendingDown, "Low organic traffic", "Most visits come from paid ads, so growth stops when the budget does."],
    [LayoutGrid, "Invisible category pages", "Collections have no clear keyword target, copy or internal links."],
    [ServerCog, "Technical and indexing issues", "Filters and variants create thousands of near-identical URLs."],
    [Swords, "Crowded search results", "Marketplaces and bigger brands occupy the results you want."],
    [Bot, "Low visibility in AI search", "Assistants describe your category without mentioning your products."],
  ];
  return (
    <Section title="Is Your Ecommerce Store Struggling to Grow Organically?" intro="These are the problems we are usually asked to solve." center>
      <ul className="reveal-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([icon, title, text]) => <li key={title}><IconCard icon={icon} title={title} text={text} /></li>)}
      </ul>
    </Section>
  );
}

export function Services() {
  const items: [LucideIcon, string, string, string][] = [
    [ShoppingCart, "Ecommerce SEO", "One programme across technical health, pages, content and authority.", "/services/ecommerce-seo/"],
    [Package, "Product SEO", "Titles, descriptions, images and markup that help individual products get found.", "/services/ecommerce-product-seo/"],
    [LayoutGrid, "Category SEO", "Collection pages built around the way shoppers search a range.", "/services/ecommerce-category-seo/"],
    [Settings2, "Technical SEO", "Crawling, indexing and duplication fixes for large catalogues.", "/services/ecommerce-technical-seo/"],
    [Store, "Shopify SEO", "Work that fits Shopify's themes, apps and URL structure.", "/platforms/shopify-seo/"],
    [Puzzle, "WooCommerce SEO", "Plugin, taxonomy and template optimisation for WordPress stores.", "/platforms/woocommerce-seo/"],
    [PenLine, "Ecommerce Content SEO", "Buying guides and comparisons that lead readers to products.", "/services/ecommerce-content-seo/"],
    [MessagesSquare, "Ecommerce AEO", "Clear answers to the questions shoppers ask before buying.", "/services/ecommerce-aeo/"],
    [Sparkles, "Ecommerce GEO", "A brand and catalogue that generative tools can describe accurately.", "/services/ecommerce-geo/"],
    [Tags, "Google Merchant Center SEO", "Healthier feeds for free product listings and Shopping.", "/services/google-merchant-center-seo/"],
    [Boxes, "Marketplace SEO", "Listing optimisation for sellers on Amazon and Flipkart.", "/services/amazon-seo/"],
    [ClipboardCheck, "Ecommerce SEO Audit", "A prioritised list of what is holding your store back.", "/services/ecommerce-seo-audit/"],
  ];
  return (
    <Section tone="surface" eyebrow="Services" title="Complete Ecommerce SEO Services to Grow Your Store">
      <ul className="reveal-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([icon, title, text, href]) => <li key={href}><IconCard icon={icon} title={title} text={text} href={href} /></li>)}
      </ul>
    </Section>
  );
}

export function Platforms() {
  const items: [LucideIcon, string, string, string][] = [
    [Store, "Shopify", "Collections, themes, apps and duplicate product paths.", "shopify-seo"],
    [Puzzle, "WooCommerce", "Plugins, taxonomy, hosting and template performance.", "woocommerce-seo"],
    [Boxes, "Magento", "Layered navigation, store views and very large catalogues.", "magento-seo"],
    [ShoppingCart, "BigCommerce", "Category architecture, URL settings and theme speed.", "bigcommerce-seo"],
    [LayoutGrid, "Wix", "Page settings, redirects and structured data for Wix stores.", "wix-ecommerce-seo"],
    [Code2, "Custom Ecommerce", "Developer-ready specifications for bespoke builds.", "custom-ecommerce-seo"],
  ];
  return (
    <Section eyebrow="Platforms" title="SEO Solutions Built for Your Ecommerce Platform" intro="Each platform limits and allows different things, so the work differs too.">
      <ul className="reveal-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([icon, title, text, slug]) => (
          <li key={slug}><IconCard icon={icon} title={title} text={text} href={`/platforms/${slug}/`} linkLabel="Platform SEO" /></li>
        ))}
      </ul>
    </Section>
  );
}

export function Industries() {
  const items: [LucideIcon, string, string, string][] = [
    [Shirt, "Fashion and Apparel", "fashion-ecommerce-seo", "industry-fashion"],
    [Sparkles, "Beauty and Skincare", "beauty-ecommerce-seo", "industry-beauty"],
    [Gem, "Jewellery", "jewellery-ecommerce-seo", "industry-jewellery"],
    [Cpu, "Electronics", "electronics-ecommerce-seo", "industry-electronics"],
    [Sofa, "Furniture", "furniture-ecommerce-seo", "industry-furniture"],
    [Lamp, "Home Decor", "home-decor-ecommerce-seo", "industry-home-decor"],
    [Apple, "Grocery", "grocery-ecommerce-seo", "industry-grocery"],
    [HeartPulse, "Health and Wellness", "health-wellness-ecommerce-seo", "industry-health-wellness"],
    [Dumbbell, "Sports and Fitness", "sports-ecommerce-seo", "industry-sports"],
    [Baby, "Baby Products", "baby-products-ecommerce-seo", "industry-baby-products"],
    [CupSoda, "Food and Beverage", "food-beverage-ecommerce-seo", "industry-food-beverage"],
    [Footprints, "Footwear", "footwear-ecommerce-seo", "industry-footwear"],
  ];
  return (
    <Section tone="surface" eyebrow="Industries" title="Ecommerce SEO for Every Industry">
      <Slider label="Industries">
        {items.map(([icon, title, slug, image]) => (
          <li key={slug} className="w-[68%] shrink-0 snap-start sm:w-[42%] md:w-[31%] lg:w-[23.5%]">
            <Link href={`/industries/${slug}/`} className="card-line group block h-full overflow-hidden rounded-lg border border-border bg-background shadow-card transition duration-300 hover:shadow-raised">
              <Media id={image} icon={icon} sizes="(min-width: 1024px) 25vw, 50vw" />
              <h3 className="flex items-center justify-between gap-2 p-3 text-sm font-semibold sm:p-4">
                {title}
                <ArrowRight aria-hidden className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </h3>
            </Link>
          </li>
        ))}
      </Slider>
    </Section>
  );
}

export function Process() {
  const steps = [
    ["Ecommerce SEO Audit", "Find what blocks crawling, indexing and sales."],
    ["Keyword and Competitor Research", "Map buyer searches and see who owns them."],
    ["SEO Strategy and Planning", "Order the work by impact and effort."],
    ["Technical and On-Page Optimization", "Fix templates, categories and product pages."],
    ["Content and Authority Building", "Publish useful guides and earn relevant mentions."],
    ["Performance Tracking and Improvement", "Report, learn and adjust every month."],
  ];
  return (
    <Section eyebrow="How we work" title="Our Ecommerce SEO Growth Process">
      <ol className="reveal-stagger grid lg:grid-cols-6">
        {steps.map(([title, text], i) => (
          <li key={title} className="group relative flex gap-4 pb-8 last:pb-0 lg:flex-col lg:pr-5 lg:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute top-10 bottom-0 left-5 w-px bg-input lg:top-5 lg:right-0 lg:bottom-auto lg:left-10 lg:h-px lg:w-auto" />
            )}
            <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background font-heading font-bold text-primary transition duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">{i + 1}</span>
            <div className="space-y-1.5">
              <h3 className="text-base leading-snug">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/our-process/" className={buttonVariants({ variant: "outline" })}>See the full process</Link>
    </Section>
  );
}

export function ProductVisibility() {
  const callouts = [
    ["SEO product title", "Brand, product type and the attribute buyers search for."],
    ["Product description", "Original copy covering material, use, fit and care."],
    ["Image ALT text", "Describes what the photo actually shows."],
    ["Product schema", "Name, image, price and availability matching the page."],
    ["Reviews and information", "Genuine reviews and complete specifications."],
    ["Internal links", "Parent category, related items and guides."],
    ["Canonical URL", "One preferred address across variants and filters."],
  ];
  const tag = (n: number) => (
    <span aria-hidden className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[0.7rem] font-bold text-primary-foreground">{n}</span>
  );
  return (
    <Section tone="surface" eyebrow="Product SEO" title="How We Improve Product Visibility">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <figure className="reveal-left space-y-4 rounded-lg border border-border bg-background p-5 shadow-raised">
          <figcaption className="rounded-sm bg-muted px-3 py-1.5 text-xs font-semibold">Illustrative example. Not a real product or listing.</figcaption>
          <p className="flex items-center gap-2 overflow-hidden text-xs text-muted-foreground">{tag(7)}<span className="truncate">yourstore.example/kurtas/indigo-block-print-cotton-kurta/</span></p>
          <p className="flex items-center gap-2 text-xs text-primary">{tag(6)}Women / Kurtas / Cotton</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative flex aspect-4/5 items-center justify-center rounded-md bg-accent-subtle">
              <Shirt aria-hidden className="size-16 text-deep/50" strokeWidth={1} />
              <span className="absolute top-2 left-2">{tag(3)}</span>
            </div>
            <div className="space-y-3 text-sm">
              <p className="flex gap-2 font-heading text-base font-bold">{tag(1)}Women&apos;s Indigo Block Print Cotton Kurta</p>
              <p className="flex gap-2 text-muted-foreground">{tag(2)}Hand block printed cotton with a straight cut and side pockets. Machine washable.</p>
              <p className="flex gap-2">{tag(5)}Sizes, fabric, care and customer reviews</p>
              <p className="flex gap-2">{tag(4)}<span className="flex items-center gap-1"><Braces aria-hidden className="size-4" />Product and Offer data</span></p>
            </div>
          </div>
        </figure>
        <ol className="reveal-stagger space-y-3">
          {callouts.map(([title, text], i) => (
            <li key={title} className="flex gap-3 rounded-md border border-border bg-background p-4 transition duration-300 hover:border-primary hover:shadow-raised motion-safe:hover:translate-x-1">
              {tag(i + 1)}
              <p className="text-sm"><strong className="block">{title}</strong><span className="text-muted-foreground">{text}</span></p>
            </li>
          ))}
        </ol>
      </div>
      <Link href="/services/ecommerce-product-seo/" className={buttonVariants({ variant: "outline" })}>About Product SEO</Link>
    </Section>
  );
}

export function AiSearch() {
  const items = [
    ["Answer Engine Optimization", "/services/ecommerce-aeo/"],
    ["Generative Engine Optimization", "/services/ecommerce-geo/"],
    ["AI search visibility", "/services/ecommerce-ai-seo/"],
    ["Brand entity optimization", "/services/ecommerce-geo/"],
    ["Product content optimization", "/services/ecommerce-product-seo/"],
  ];
  return (
    <Section tone="blue">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="reveal-left space-y-5">
          <h2 className="text-h2 text-balance text-deep">Prepare Your Ecommerce Brand for the Future of Search</h2>
          <p className="leading-relaxed text-muted-foreground">
            Shoppers now ask full questions and read summarised answers. We work on discoverability in tools such as
            ChatGPT, Gemini and Perplexity by making your brand and products clear, accurate and worth citing. No one can
            guarantee a mention or recommendation, and we do not claim to.
          </p>
          <ul className="space-y-2">
            {items.map(([label = "", href = ""]) => (
              <li key={label}>
                <Link href={href} className="flex items-center gap-2 font-semibold hover:text-primary">
                  <BadgeCheck aria-hidden className="size-5 text-primary" strokeWidth={1.75} />{label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <figure className="reveal-right space-y-4 rounded-lg border border-border bg-background p-5 shadow-raised">
          <p className="ml-auto w-fit max-w-[85%] rounded-md bg-primary px-4 py-2.5 text-sm text-primary-foreground">Which cotton bedsheet is good for hot weather?</p>
          <div className="space-y-3 rounded-md border border-border bg-surface p-4 text-sm">
            <p className="flex items-center gap-2 font-semibold"><Sparkles aria-hidden className="size-4 text-primary" />Example answer</p>
            <p className="text-muted-foreground">Look for breathable percale cotton with a moderate thread count. Check the stated fabric, weave and washing instructions.</p>
            <ul className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <li className="flex items-center gap-2 rounded-sm border border-border bg-background p-2"><FileSearch aria-hidden className="size-4 text-primary" />Your fabric guide</li>
              <li className="flex items-center gap-2 rounded-sm border border-border bg-background p-2"><ListChecks aria-hidden className="size-4 text-primary" />Your product specs</li>
            </ul>
          </div>
          <figcaption className="text-xs text-muted-foreground">Concept illustration of the goal. Not output from any AI platform.</figcaption>
        </figure>
      </div>
    </Section>
  );
}

export function CaseStudies() {
  const fields = ["Client industry", "Business challenge", "SEO strategy", "Work performed", "Verified results", "Measurement period"];
  return (
    <Section eyebrow="Case studies" title="How We Report Our Work" intro={caseStudies.length === 0 ? "Case studies appear here once clients approve them. This is the structure each one follows." : undefined}>
      {caseStudies.length === 0 ? (
        <article className="reveal rounded-lg border-2 border-dashed border-input p-6 sm:p-8">
          <p className="w-fit rounded-sm bg-muted px-2.5 py-1 text-xs font-semibold">Illustrative layout. Not a client result.</p>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fields.map((field) => (
              <div key={field} className="space-y-2">
                <dt className="text-sm font-bold">{field}</dt>
                <dd><span aria-hidden className="block h-2 rounded-full bg-muted" /><span aria-hidden className="mt-2 block h-2 w-2/3 rounded-full bg-muted" /><span className="sr-only">To be supplied</span></dd>
              </div>
            ))}
          </dl>
        </article>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((study) => (
            <li key={study.path}><IconCard icon={BarChart3} title={study.title} text={study.intro} href={study.path} linkLabel="Read case study" /></li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export function Testimonials() {
  const preview = process.env.NODE_ENV !== "production";
  if (testimonials.length === 0 && !preview) return null;
  return (
    <Section tone="surface" eyebrow="Testimonials" title="What Clients Say">
      {testimonials.length === 0 ? (
        <p className="rounded-lg border-2 border-dashed border-input bg-background p-8 text-sm text-muted-foreground">
          <strong className="block text-foreground">Development placeholder (hidden in production)</strong>
          Approved client quotes will appear here in a swipeable row. None have been supplied.
        </p>
      ) : (
        <ul tabIndex={0} aria-label="Client testimonials" className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3">
          {testimonials.map((item) => (
            <li key={item.id} className="w-[85%] shrink-0 snap-start rounded-lg border border-border bg-background p-6 shadow-card md:w-[45%]">
              <blockquote className="leading-relaxed">{item.quote}</blockquote>
              <p className="mt-4 text-sm text-muted-foreground">{item.personName}, {item.role}, {item.company}</p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export function Pricing() {
  return (
    <Section eyebrow="Pricing" title="Ecommerce SEO Plans" center>
      <PricingCards compact />
      <p className="text-center"><Link href="/pricing/" className={buttonVariants({ variant: "outline" })}>View Full Pricing</Link></p>
    </Section>
  );
}

export function Resources() {
  return (
    <Section tone="surface" eyebrow="Resources" title="Ecommerce SEO Guides">
      <ul className="reveal-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <li key={guide.path}>
            <Link href={guide.path} className="card-line group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background shadow-card transition duration-300 hover:shadow-raised motion-safe:hover:-translate-y-1.5">
              <Media id={`guide-${guide.slug}`} icon={FileSearch} />
              <div className="space-y-2 p-5">
                <p className="text-xs font-semibold text-primary uppercase">{guide.category}</p>
                <h3 className="text-base leading-snug">{guide.title}</h3>
                <p className="text-sm text-muted-foreground">{readingMinutes(guide)} min read</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Locations() {
  return (
    <Section eyebrow="Locations" title="Ecommerce SEO Services Across India" intro="We work remotely with online stores across India and with international ecommerce brands.">
      <ul className="flex flex-wrap gap-3">
        {cityLinks.map((city) => (
          <li key={city.path}>
            <Link href={city.path} className="flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-medium transition duration-200 hover:border-primary hover:text-primary hover:shadow-card motion-safe:hover:-translate-y-0.5">
              <MapPin aria-hidden className="size-4 text-primary" strokeWidth={1.75} />{city.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/locations/" className={buttonVariants({ variant: "outline" })}>View All Locations</Link>
    </Section>
  );
}


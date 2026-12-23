import { Menu } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { primaryNav } from "@/data/navigation";
import { siteConfig } from "@/lib/seo/config";
import { cn } from "@/lib/utils";

const links = primaryNav.map((item) => (
  <li key={item.path}>
    <Link href={item.path} className="block py-2 text-sm font-medium hover:text-primary">
      {item.label}
    </Link>
  </li>
));

export function SiteHeader() {
  return (
    <header className="relative border-b border-border bg-background">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href="/" className="font-heading text-lg font-bold text-primary">{siteConfig.name}</Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-6">{links}</ul>
        </nav>

        <Link href="/free-seo-audit/" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
          Free SEO Audit
        </Link>

        <details className="lg:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-md border border-input">
            <Menu aria-hidden className="size-5" />
            <span className="sr-only">Menu</span>
          </summary>
          <nav aria-label="Mobile" className="absolute inset-x-0 top-full z-20 border-b border-border bg-background shadow-raised">
            <Container className="py-3">
              <ul>
                {links}
                <li><Link href="/free-seo-audit/" className="block py-2 text-sm font-semibold text-primary">Free SEO Audit</Link></li>
              </ul>
            </Container>
          </nav>
        </details>
      </Container>
    </header>
  );
}

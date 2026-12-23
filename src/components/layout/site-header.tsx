import Link from "next/link";

import { DesktopNav } from "@/components/layout/desktop-nav";
import { Logo } from "@/components/layout/logo";
import { menus } from "@/components/layout/menus";
import { MobileNav } from "@/components/layout/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { topLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/seo/config";
import { whatsappUrl } from "@/lib/whatsapp";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-30 border-b border-border bg-background">
      <Container className="flex h-18 max-w-7xl items-center justify-between gap-3">
        <Logo />
        <DesktopNav menus={menus} links={topLinks} />
        <div className="flex items-center gap-2">
          <Link href="/free-ecommerce-seo-audit/" className={buttonVariants({ size: "sm" })}>
            <span className="sm:hidden">Free Audit</span>
            <span className="hidden sm:inline">Get Free SEO Audit</span>
          </Link>
          <MobileNav
            menus={menus}
            links={topLinks}
            contacts={{ phone: siteConfig.contactPhone, email: siteConfig.contactEmail, whatsapp: whatsappUrl() }}
          />
        </div>
      </Container>
    </header>
  );
}

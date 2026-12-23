import type { ReactNode } from "react";

import { ClickTracking } from "@/components/conversion/click-tracking";
import { MobileActionBar } from "@/components/conversion/mobile-action-bar";
import { PromoPopup } from "@/components/conversion/promo-popup";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30 focus:rounded-md focus:bg-background focus:p-3">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <MobileActionBar />
      <PromoPopup />
      <ClickTracking />
    </>
  );
}

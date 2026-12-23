import { ClipboardCheck, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { siteConfig } from "@/lib/seo/config";
import { whatsappUrl } from "@/lib/whatsapp";

const item = "flex min-h-13 flex-1 items-center justify-center gap-2 text-sm font-semibold";

/**
 * Phone and tablet actions. On desktop the sticky header carries the audit button.
 * WhatsApp and Call appear only when real numbers are configured.
 */
export function MobileActionBar() {
  const whatsapp = whatsappUrl();
  const { contactPhone } = siteConfig;
  return (
    <>
      {/* Reserves the bar's height so it never covers the end of the page. */}
      <div aria-hidden className="h-13 bg-surface lg:hidden" />
      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex divide-x divide-border border-t border-border bg-background pb-[env(safe-area-inset-bottom)] lg:hidden">
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener" className={item}>
            <MessageCircle aria-hidden className="size-4 text-success" /> WhatsApp
          </a>
        )}
        {contactPhone && (
          <a href={`tel:${contactPhone.replace(/[^+\d]/g, "")}`} className={item}>
            <Phone aria-hidden className="size-4 text-primary" /> Call
          </a>
        )}
        <Link href="/free-ecommerce-seo-audit/" className={`${item} bg-primary text-primary-foreground`}>
          <ClipboardCheck aria-hidden className="size-4" /> Free Audit
        </Link>
      </nav>
    </>
  );
}

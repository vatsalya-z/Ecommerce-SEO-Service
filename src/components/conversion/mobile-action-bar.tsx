import { BottomNav } from "@/components/conversion/bottom-nav";
import { siteConfig } from "@/lib/seo/config";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Phone and tablet actions. On desktop the sticky header carries the audit button.
 * WhatsApp and Call appear only when real numbers are configured.
 */
export function MobileActionBar() {
  return (
    <>
      {/* Reserves the bar's height so it never covers the end of the page. */}
      <div aria-hidden className="h-18 bg-surface lg:hidden" />
      <BottomNav phone={siteConfig.contactPhone} whatsapp={whatsappUrl()} />
    </>
  );
}

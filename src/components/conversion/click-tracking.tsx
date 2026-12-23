"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { getAttribution, track } from "@/lib/tracking/events";

/** Records first-touch attribution and reports phone, WhatsApp and contact clicks. */
export function ClickTracking() {
  const pathname = usePathname();
  useEffect(() => {
    getAttribution();
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element).closest?.("a[href]")?.getAttribute("href");
      if (!href) return;
      if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("https://wa.me/")) track("whatsapp_click");
      else if (href === "/contact/" || href.startsWith("mailto:")) {
        // Plan buttons link to /contact/ too, and are reported as plan clicks.
        if (!event.defaultPrevented) track("contact_click");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

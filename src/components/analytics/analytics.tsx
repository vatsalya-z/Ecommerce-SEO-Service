"use client";

import Script from "next/script";
import { useReportWebVitals } from "next/web-vitals";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const GA = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "analytics-consent";
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const read = () => localStorage.getItem(KEY) ?? "unset";
const choose = (value: "granted" | "denied") => {
  localStorage.setItem(KEY, value);
  listeners.forEach((listener) => listener());
};

function sendVital(metric: { name: string; value: number; id: string }) {
  window.gtag?.("event", metric.name, {
    value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    metric_id: metric.id,
    non_interaction: true,
  });
}

/** Nothing loads, and no banner appears, unless an analytics ID is configured. */
export function Analytics() {
  // "pending" on the server avoids a banner flash before the stored choice is known.
  const consent = useSyncExternalStore(subscribe, read, () => "pending");
  useReportWebVitals(sendVital);

  if (!GTM && !GA) return null;

  if (consent === "unset") {
    return (
      <div role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl flex-col gap-3 rounded-lg border border-border bg-background p-4 shadow-raised sm:flex-row sm:items-center">
        <p className="text-sm">We use analytics cookies to understand how the site is used. They load only if you accept.</p>
        <div className="flex shrink-0 gap-2">
          <Button size="sm" variant="outline" onClick={() => choose("denied")}>Decline</Button>
          <Button size="sm" onClick={() => choose("granted")}>Accept</Button>
        </div>
      </div>
    );
  }
  if (consent !== "granted") return null;

  return GTM ? (
    <Script id="gtm">{`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM)}';document.head.appendChild(s);`}</Script>
  ) : (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA!)}`} />
      <Script id="ga4">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};gtag('js',new Date());gtag('config',${JSON.stringify(GA)});`}</Script>
    </>
  );
}

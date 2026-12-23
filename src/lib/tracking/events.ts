export type ConversionEvent =
  | "generate_lead" | "form_start" | "form_submit" | "audit_request" | "pricing_plan_click"
  | "contact_click" | "whatsapp_click" | "phone_click" | "newsletter_signup";

/** The only things analytics ever receives. No form values, so no personal data. */
export interface EventDetail {
  form_type?: string;
  selected_plan?: string;
}

const ATTRIBUTION_KEY = "attribution";

export interface Attribution {
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

/** A campaign tag that looks like an email or phone number is never forwarded. */
export const safeTag = (value?: string | null) =>
  value && !/@|\d{8,}/.test(value) ? value.slice(0, 100) : undefined;

export function readAttribution(search: string, path: string, referrer: string, origin: string): Attribution {
  const params = new URLSearchParams(search);
  return {
    landingPage: path,
    referrer: referrer && !referrer.startsWith(origin) ? referrer : undefined,
    utmSource: safeTag(params.get("utm_source")),
    utmMedium: safeTag(params.get("utm_medium")),
    utmCampaign: safeTag(params.get("utm_campaign")),
  };
}

/** First touch in this browser tab. Kept in sessionStorage, never in a cookie. */
export function getAttribution(): Attribution {
  try {
    const stored = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (stored) return JSON.parse(stored) as Attribution;
    const first = readAttribution(location.search, location.pathname, document.referrer, location.origin);
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(first));
    return first;
  } catch {
    return {};
  }
}

/** A no-op until the visitor has accepted analytics, because neither global exists before then. */
export function track(event: ConversionEvent, detail: EventDetail = {}) {
  if (typeof window === "undefined") return;
  const { utmSource, utmCampaign } = getAttribution();
  const params = { page_path: location.pathname, utm_source: utmSource, utm_campaign: utmCampaign, ...detail };
  if (window.gtag) window.gtag("event", event, params);
  else window.dataLayer?.push({ event, ...params });
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

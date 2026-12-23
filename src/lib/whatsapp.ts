import { siteConfig } from "@/lib/seo/config";

export function whatsappMessage(plan?: string) {
  const base = "Hi, I am interested in Ecommerce SEO Services. I would like to discuss SEO for my ecommerce website.";
  return plan ? `${base} I am interested in the ${plan} plan.` : base;
}

/** Null when no number is configured, so no button can point at an invented one. */
export function whatsappUrl(plan?: string, number: string | null = siteConfig.whatsappNumber) {
  return number && number.length >= 10 && number.length <= 15
    ? `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage(plan))}`
    : null;
}

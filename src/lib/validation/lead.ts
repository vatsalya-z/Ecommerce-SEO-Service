import { z } from "zod";

export const platformOptions = [
  "Shopify", "WooCommerce", "Magento", "BigCommerce", "Wix", "Custom", "Headless", "Marketplace seller", "Other",
] as const;

const text = (max: number) => z.string().trim().max(max);
const optional = (max: number) => text(max).optional().transform((value) => value || undefined);
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address").max(254));
const consent = z.literal(true, "Please accept so we can contact you");

/** Accepts "example.com" or a full http(s) URL and stores a full URL. */
const website = z
  .string()
  .trim()
  .max(300)
  .transform((value) => (value && !/^[a-z][a-z0-9+.-]*:/i.test(value) ? `https://${value}` : value))
  .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: "Enter a valid website address" }));

const person = {
  name: text(100).min(2, "Enter your name"),
  email,
  phone: optional(20).refine((v) => !v || /^\+?[\d\s()-]{7,20}$/.test(v), "Enter a valid phone number"),
  platform: z.enum(platformOptions).optional(),
  message: optional(2000),
  consent,
};

export const contactSchema = z.object({
  ...person,
  website: z.union([z.literal("").transform(() => undefined), website]).optional(),
});

export const auditSchema = z.object({ ...person, website });

export const newsletterSchema = z.object({ email, consent });

export type ContactInput = z.output<typeof contactSchema>;
export type AuditInput = z.output<typeof auditSchema>;
export type NewsletterInput = z.output<typeof newsletterSchema>;

import { z } from "zod";

import { budgetOptions, planOptions, platformOptions, problemOptions } from "@/data/lead-options";

/** Drops control characters. Line breaks and tabs survive, for messages. */
const clean = (value: string) => value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
/** Single-line values also lose line breaks, so they cannot inject email headers. */
const line = (value: string) => clean(value).replace(/\s+/g, " ");

const empty = (value: unknown) => (typeof value === "string" && !value.trim() ? undefined : value);
const optional = <S extends z.ZodType>(schema: S) => z.preprocess(empty, schema.optional());

const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address").max(254));
const consent = z.literal(true, "Please accept so we can contact you");

/** Ten-digit Indian mobiles get +91; other numbers are stored as digits with any "+". */
export function normalisePhone(value: string) {
  const compact = value.replace(/[\s().-]/g, "");
  return /^[6-9]\d{9}$/.test(compact) ? `+91${compact}` : compact;
}

const phone = z
  .string()
  .trim()
  .max(24, "Enter a valid phone number")
  .refine((v) => /^\+?[\d\s().-]+$/.test(v), "Enter a valid phone number")
  .transform(normalisePhone)
  .refine((v) => /^\+?\d{8,15}$/.test(v), "Enter a valid phone number");

/** Accepts "example.com" or a full http(s) URL and stores a full URL. */
const website = z
  .string()
  .trim()
  .max(300)
  .transform((value) => (value && !/^[a-z][a-z0-9+.-]*:/i.test(value) ? `https://${value}` : value))
  .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: "Enter a valid website address" }));

/** Attribution never blocks a lead: anything unusable is dropped. */
const tag = z.string().transform(line).pipe(z.string().min(1).max(100)).optional().catch(undefined);
const path = z.string().max(300).regex(/^\/(?!\/)[^?#\s]*$/).optional().catch(undefined);
const referrer = z
  .url({ protocol: /^https?$/ })
  .transform((value) => {
    const url = new URL(value);
    return `${url.origin}${url.pathname}`.slice(0, 300); // query strings can carry personal data
  })
  .optional()
  .catch(undefined);

const attribution = {
  leadSource: tag, landingPage: path, referrer,
  utmSource: tag, utmMedium: tag, utmCampaign: tag,
};

const name = z.string().transform(line).pipe(z.string().min(2, "Enter your name").max(100, "That name is too long"));
const message = z.string().transform(clean).pipe(z.string().max(2000, "Keep the message under 2000 characters"));
const platform = z.enum(platformOptions, "Choose a platform");

const common = { name, email, consent, ...attribution };

export const leadSchema = z.discriminatedUnion("formType", [
  z.object({
    ...common,
    formType: z.literal("contact"),
    phone: optional(phone),
    websiteUrl: optional(website),
    platform: optional(platform),
    message: z.string("Write a short message").transform(clean).pipe(z.string().min(10, "Tell us a little more").max(2000, "Keep the message under 2000 characters")),
  }),
  z.object({
    ...common,
    formType: z.literal("audit"),
    phone,
    whatsapp: optional(phone),
    websiteUrl: website,
    platform,
    productCount: optional(z.coerce.number("Enter a number").int().min(0).max(10_000_000)),
    primaryProblem: z.enum(problemOptions, "Choose the main problem"),
    monthlyBudget: optional(z.enum(budgetOptions, "Choose a budget")),
    message: optional(message),
  }),
  z.object({
    ...common,
    formType: z.literal("pricing"),
    selectedPlan: z.enum(planOptions, "Choose a plan"),
    phone,
    websiteUrl: optional(website),
    platform: optional(platform),
    message: optional(message),
  }),
]);

export const newsletterSchema = z.object({ email, consent });

export type LeadInput = z.output<typeof leadSchema>;
export type FormType = LeadInput["formType"];

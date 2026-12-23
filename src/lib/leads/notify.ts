import "server-only";

import type { LeadRow } from "@/lib/leads/record";

const labels: [keyof LeadRow, string][] = [
  ["form_type", "Form"], ["selected_plan", "Plan"], ["name", "Name"], ["email", "Email"], ["phone", "Phone"],
  ["whatsapp", "WhatsApp"], ["website_url", "Website"], ["ecommerce_platform", "Platform"],
  ["product_count", "Products"], ["primary_problem", "Main problem"], ["monthly_budget", "Budget"],
  ["message", "Message"], ["landing_page", "Landing page"], ["utm_source", "UTM source"],
  ["utm_medium", "UTM medium"], ["utm_campaign", "UTM campaign"], ["referrer", "Referrer"],
];

async function send(key: string, email: { from: string; to: string; subject: string; text: string; reply_to?: string }) {
  const response = await fetch(process.env.EMAIL_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(email),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Email provider responded ${response.status}`);
}

/**
 * Sends through Resend only when configured. Plain text, so submitted values are
 * never interpreted as markup. A failure is logged and never loses the lead.
 */
export async function notifyLead(row: LeadRow) {
  const { RESEND_API_KEY: key, EMAIL_FROM: from, LEAD_NOTIFICATION_EMAIL: to } = process.env;
  if (!key || !from) return "not-configured" as const;

  const jobs: Promise<void>[] = [];
  if (to) {
    const text = labels.flatMap(([field, label]) => (row[field] == null ? [] : [`${label}: ${row[field]}`])).join("\n");
    jobs.push(send(key, { from, to, reply_to: row.email, subject: `New ${row.form_type} enquiry`, text }));
  }
  // The customer copy is opt-in by the business, and carries nothing they did not give us.
  if (process.env.SEND_LEAD_CONFIRMATION === "true") {
    jobs.push(send(key, {
      from, to: row.email, subject: "We have received your enquiry",
      text: "Thank you for your enquiry. Your request has been received. Our team will review your information and contact you if further discussion is needed.\n\nEcommerce SEO Service\nIf you did not send this enquiry, you can ignore this message.",
    }));
  }
  const results = await Promise.allSettled(jobs);
  const failed = results.filter((result) => result.status === "rejected");
  for (const result of failed) console.error("Lead email failed", String(result.reason));
  return failed.length ? ("failed" as const) : ("sent" as const);
}

import { createHash } from "node:crypto";

import type { LeadInput } from "@/lib/validation/lead";

/** Maps validated input to table columns. Only these fields are ever written. */
export function toLeadRow(lead: LeadInput, now = new Date()) {
  const audit = lead.formType === "audit" ? lead : undefined;
  const row = {
    form_type: lead.formType,
    name: lead.name,
    email: lead.email,
    phone: lead.phone ?? null,
    whatsapp: audit?.whatsapp ?? null,
    website_url: lead.websiteUrl ?? null,
    ecommerce_platform: lead.platform ?? null,
    product_count: audit?.productCount ?? null,
    primary_problem: audit?.primaryProblem ?? null,
    monthly_budget: audit?.monthlyBudget ?? null,
    selected_plan: lead.formType === "pricing" ? lead.selectedPlan : null,
    message: lead.message ?? null,
    lead_source: lead.leadSource ?? null,
    landing_page: lead.landingPage ?? null,
    utm_source: lead.utmSource ?? null,
    utm_medium: lead.utmMedium ?? null,
    utm_campaign: lead.utmCampaign ?? null,
    referrer: lead.referrer ?? null,
    consent: lead.consent,
  };
  const identity = [row.form_type, row.email, row.phone, row.website_url, row.selected_plan, row.message, now.toISOString().slice(0, 10)];
  return { ...row, fingerprint: createHash("sha256").update(JSON.stringify(identity)).digest("hex") };
}

export type LeadRow = ReturnType<typeof toLeadRow>;

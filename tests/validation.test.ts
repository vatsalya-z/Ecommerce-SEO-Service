import { afterEach, describe, expect, it, vi } from "vitest";

import { notifyLead } from "@/lib/leads/notify";
import { toLeadRow } from "@/lib/leads/record";
import { DAY, mayPrompt } from "@/lib/popup-rules";
import { readAttribution } from "@/lib/tracking/events";
import { leadSchema } from "@/lib/validation/lead";
import { whatsappUrl } from "@/lib/whatsapp";

vi.mock("server-only", () => ({}));

const audit = {
  formType: "audit", name: "Test Person", email: "Test@Example.com", phone: "98765 43210",
  websiteUrl: "shop.example.com", platform: "Shopify", primaryProblem: "Products not ranking", consent: true,
};
const parse = (value: object) => leadSchema.safeParse(value);

describe("lead validation", () => {
  it("normalises email, phone and website", () => {
    expect(leadSchema.parse(audit)).toMatchObject({
      email: "test@example.com", phone: "+919876543210", websiteUrl: "https://shop.example.com",
    });
    expect(leadSchema.parse({ ...audit, phone: "+44 (20) 7946-0958" })).toMatchObject({ phone: "+442079460958" });
  });

  it("rejects bad or missing values", () => {
    const changes = [
      { email: "nope" }, { email: "" }, { name: " " }, { name: "x".repeat(101) }, { phone: "12" }, { phone: "call me" },
      { phone: undefined }, { websiteUrl: "" }, { websiteUrl: "javascript:alert(1)" }, { platform: "Zencart" },
      { monthlyBudget: "lots" }, { message: "x".repeat(2001) }, { consent: false }, { consent: undefined },
      { formType: "admin" }, { productCount: "-5" },
    ];
    for (const change of changes) {
      expect(parse({ ...audit, ...change }).success, JSON.stringify(change)).toBe(false);
    }
  });

  it("needs a plan for pricing and a message for contact", () => {
    const base = { name: "Test Person", email: "a@example.com", consent: true };
    const pricing = { ...base, formType: "pricing", phone: "9876543210" };
    expect(parse(pricing).success).toBe(false);
    expect(parse({ ...pricing, selectedPlan: "Gold", platform: "" }).success).toBe(true);
    expect(parse({ ...base, formType: "contact" }).success).toBe(false);
    expect(parse({ ...base, formType: "contact", message: "Please call about our store." }).success).toBe(true);
  });

  it("keeps attribution without ever failing on it, and drops referrer queries", () => {
    const lead = leadSchema.parse({
      ...audit, utmSource: "news\nletter", utmCampaign: "x".repeat(500), landingPage: "//evil.example",
      referrer: "https://example.com/a?email=someone@example.com",
    });
    expect(lead).toMatchObject({ utmSource: "news letter", referrer: "https://example.com/a" });
    expect(lead.utmCampaign).toBeUndefined();
    expect(lead.landingPage).toBeUndefined();
  });

  it("writes only known columns, with a same-day fingerprint", () => {
    const row = toLeadRow(leadSchema.parse({ ...audit, id: "x", created_at: "2000" }), new Date("2026-12-23T10:00:00Z"));
    expect(row).not.toHaveProperty("id");
    expect(row).not.toHaveProperty("created_at");
    const sameDay = toLeadRow(leadSchema.parse(audit), new Date("2026-12-23T23:00:00Z"));
    const nextDay = toLeadRow(leadSchema.parse(audit), new Date("2026-12-24T01:00:00Z"));
    expect(sameDay.fingerprint).toBe(row.fingerprint);
    expect(nextDay.fingerprint).not.toBe(row.fingerprint);
  });
});

describe("lead email", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });
  const row = toLeadRow(leadSchema.parse(audit));
  const configure = () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("EMAIL_FROM", "site@example.com");
    vi.stubEnv("LEAD_NOTIFICATION_EMAIL", "owner@example.com");
  };

  it("sends nothing without a provider", async () => {
    const send = vi.fn();
    vi.stubGlobal("fetch", send);
    expect(await notifyLead(row)).toBe("not-configured");
    expect(send).not.toHaveBeenCalled();
  });

  it("reports a provider failure without throwing", async () => {
    configure();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    expect(await notifyLead(row)).toBe("failed");
  });

  it("emails the customer only when that is approved", async () => {
    configure();
    const send = vi.fn().mockImplementation(async () => new Response("{}"));
    vi.stubGlobal("fetch", send);
    await notifyLead(row);
    expect(send).toHaveBeenCalledTimes(1);
    vi.stubEnv("SEND_LEAD_CONFIRMATION", "true");
    await notifyLead(row);
    expect(send).toHaveBeenCalledTimes(3);
  });
});

describe("conversion rules", () => {
  const base = { path: "/", shownThisSession: false, dismissedAt: null, submittedAt: null, now: 100 * DAY };

  it("caps prompts and keeps them off form pages", () => {
    expect(mayPrompt(base)).toBe(true);
    expect(mayPrompt({ ...base, path: "/contact/" })).toBe(false);
    expect(mayPrompt({ ...base, shownThisSession: true })).toBe(false);
    expect(mayPrompt({ ...base, dismissedAt: 99 * DAY })).toBe(false);
    expect(mayPrompt({ ...base, dismissedAt: 90 * DAY })).toBe(true);
    expect(mayPrompt({ ...base, submittedAt: 80 * DAY })).toBe(false);
  });

  it("never forwards personal-looking campaign tags", () => {
    const result = readAttribution("?utm_source=a@b.com&utm_campaign=spring", "/pricing/", "https://site.test/x", "https://site.test");
    expect(result).toEqual({ landingPage: "/pricing/", utmCampaign: "spring" });
  });

  it("builds WhatsApp links only for a configured number", () => {
    expect(whatsappUrl("Gold", null)).toBeNull();
    expect(decodeURIComponent(whatsappUrl("Gold", "919999999999")!)).toContain("Gold plan");
  });
});

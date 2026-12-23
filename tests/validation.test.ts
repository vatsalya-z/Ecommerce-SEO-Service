import { describe, expect, it } from "vitest";

import { auditSchema, contactSchema } from "@/lib/validation/lead";

const person = { name: "Test Person", email: "Test@Example.com", consent: true };

describe("lead validation", () => {
  it("normalises email and website", () => {
    const result = auditSchema.parse({ ...person, website: "shop.example.com" });
    expect(result.email).toBe("test@example.com");
    expect(result.website).toBe("https://shop.example.com");
  });

  it("requires a website for audits but not for contact", () => {
    expect(auditSchema.safeParse(person).success).toBe(false);
    expect(contactSchema.safeParse({ ...person, website: "" }).success).toBe(true);
  });

  it("rejects missing consent and unsafe URLs", () => {
    expect(contactSchema.safeParse({ ...person, consent: false }).success).toBe(false);
    expect(auditSchema.safeParse({ ...person, website: "javascript:alert(1)" }).success).toBe(false);
  });

  it("drops unknown fields", () => {
    expect(contactSchema.parse({ ...person, id: "x" })).not.toHaveProperty("id");
  });
});

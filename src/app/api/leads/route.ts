import { createSubmissionHandler } from "@/lib/security/submission";
import { contactSchema } from "@/lib/validation/lead";

export const POST = createSubmissionHandler("leads", contactSchema, (db, { consent, ...lead }) =>
  db.from("leads").insert({ ...lead, source: "contact", consented_at: consent ? new Date().toISOString() : null }),
);

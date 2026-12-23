import { createSubmissionHandler } from "@/lib/security/submission";
import { auditSchema } from "@/lib/validation/lead";

export const POST = createSubmissionHandler("audit", auditSchema, (db, { consent, ...lead }) =>
  db.from("leads").insert({ ...lead, source: "audit", consented_at: consent ? new Date().toISOString() : null }),
);

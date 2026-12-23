import { createSubmissionHandler } from "@/lib/security/submission";
import { newsletterSchema } from "@/lib/validation/lead";

export const POST = createSubmissionHandler("newsletter", newsletterSchema, async (db, { email }) =>
  db
    .from("newsletter_subscribers")
    .upsert({ email, consented_at: new Date().toISOString() }, { onConflict: "email", ignoreDuplicates: true }),
);

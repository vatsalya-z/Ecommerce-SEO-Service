import { notifyLead } from "@/lib/leads/notify";
import { toLeadRow } from "@/lib/leads/record";
import { createSubmissionHandler } from "@/lib/security/submission";
import { leadSchema } from "@/lib/validation/lead";

const UNIQUE_VIOLATION = "23505";

export const POST = createSubmissionHandler("leads", leadSchema, async (db, lead) => {
  const row = toLeadRow(lead);
  const { error } = await db.from("leads").insert(row);
  // Already stored today: report success without storing or emailing twice.
  if (error?.code === UNIQUE_VIOLATION) return { error: null };
  if (!error) await notifyLead(row);
  return { error };
});

export const DAY = 24 * 60 * 60 * 1000;
export const DISMISSED_FOR = 7 * DAY;
export const SUBMITTED_FOR = 30 * DAY;

/** Pages where a visitor is filling something in or reading legal terms. */
const quietPaths = [
  "/contact/", "/free-ecommerce-seo-audit/", "/pricing/",
  "/privacy-policy/", "/terms-and-conditions/", "/cookie-policy/",
];

/** At most one prompt per session, then a longer pause after it is dismissed or a form is sent. */
export function mayPrompt(input: {
  path: string;
  shownThisSession: boolean;
  dismissedAt: number | null;
  submittedAt: number | null;
  now: number;
}) {
  const recent = (at: number | null, span: number) => at !== null && input.now - at < span;
  return (
    !quietPaths.includes(input.path) &&
    !input.shownThisSession &&
    !recent(input.dismissedAt, DISMISSED_FOR) &&
    !recent(input.submittedAt, SUBMITTED_FOR)
  );
}

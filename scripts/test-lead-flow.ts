/**
 * End-to-end check of POST /api/leads against a production build. A local
 * stand-in plays Supabase (backed by the real migrations in PGlite) and the email
 * provider, so nothing leaves this machine.
 *
 *   npm run build && npm run test:leads
 */
import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";

import { PGlite } from "@electric-sql/pglite";

const APP = 3219;
const STUB = 3220;

const db = new PGlite();
await db.exec("create role anon; create role authenticated; create role service_role bypassrls;");
for (const file of readdirSync("supabase/migrations").sort()) {
  await db.exec(readFileSync(`supabase/migrations/${file}`, "utf8"));
}

let emails = 0;
const stub = createServer((request, response) => {
  let raw = "";
  request.on("data", (chunk) => (raw += chunk));
  request.on("end", async () => {
    const send = (status: number, body: unknown) => {
      response.writeHead(status, { "Content-Type": "application/json" });
      response.end(JSON.stringify(body));
    };
    if (request.url === "/emails") {
      emails += 1;
      return send(500, { message: "provider down" });
    }
    const table = request.url?.match(/^\/rest\/v1\/(leads|newsletter_subscribers)/)?.[1];
    if (!table) return send(404, {});
    const body = JSON.parse(raw) as Record<string, unknown>;
    if (body.name === "Break Connection") return request.socket.destroy();
    const columns = Object.keys(body);
    try {
      await db.query(
        `insert into public.${table} (${columns.join(",")}) values (${columns.map((_, i) => `$${i + 1}`).join(",")})` +
          (table === "leads" ? "" : " on conflict (email) do nothing"),
        columns.map((column) => body[column]),
      );
      send(201, {});
    } catch (error) {
      const { code, message } = error as { code?: string; message: string };
      send(code === "23505" ? 409 : 400, { code, message });
    }
  });
});
await new Promise<void>((resolve) => stub.listen(STUB, resolve));

const app = spawn("node_modules/.bin/next", ["start", "-p", String(APP)], {
  env: {
    ...process.env,
    SUPABASE_URL: `http://localhost:${STUB}`,
    SUPABASE_SERVICE_ROLE_KEY: "local-test-key",
    UPSTASH_REDIS_REST_URL: "",
    UPSTASH_REDIS_REST_TOKEN: "",
    RESEND_API_KEY: "local-test-key",
    EMAIL_FROM: "site@example.com",
    LEAD_NOTIFICATION_EMAIL: "owner@example.com",
    EMAIL_API_URL: `http://localhost:${STUB}/emails`,
  },
  stdio: "ignore",
});

const base = `http://localhost:${APP}`;
let ip = 0;
const post = (body: unknown, options: { ip?: string; headers?: Record<string, string>; raw?: string } = {}) =>
  fetch(`${base}/api/leads/`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": options.ip ?? `10.0.0.${++ip}`, ...options.headers },
    body: options.raw ?? JSON.stringify(body),
  });

let failures = 0;
function check(name: string, ok: boolean, detail: unknown = "") {
  if (!ok) failures += 1;
  console.log(`${ok ? "pass" : "FAIL"}  ${name}${ok ? "" : `  ${JSON.stringify(detail)}`}`);
}
const count = async () => (await db.query<{ n: number }>("select count(*)::int as n from public.leads")).rows[0]!.n;

const person = (tag: string) => ({ name: "Test Person", email: `${tag}@example.com`, phone: "98765 43210", consent: true, elapsedMs: 9000 });
const audit = (tag: string) => ({
  ...person(tag), formType: "audit", websiteUrl: "shop.example.com", platform: "Shopify",
  primaryProblem: "Low organic traffic", monthlyBudget: "Not decided", productCount: "120", whatsapp: "",
});

try {
  for (let i = 0; i < 60; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 500));
  }

  // --serve keeps the stand-in running so the forms can be tried in a browser.
  if (process.argv.includes("--serve")) await new Promise(() => {});

  let response = await post({ ...audit("audit"), utmSource: "google", utmCampaign: "spring", landingPage: "/pricing/", referrer: "https://www.google.com/search?q=x" });
  check("valid audit request is accepted (email provider down)", response.status === 200, response.status);
  const stored = (await db.query<Record<string, unknown>>("select * from public.leads")).rows[0];
  check("values are normalised and stored", stored?.phone === "+919876543210" && stored.website_url === "https://shop.example.com" && stored.product_count === 120, stored);
  check("UTM, landing page and referrer are stored", stored?.utm_source === "google" && stored.utm_campaign === "spring" && stored.landing_page === "/pricing/" && stored.referrer === "https://www.google.com/search", stored);
  check("a notification was attempted", emails === 1, emails);

  response = await post({ ...person("plan"), formType: "pricing", selectedPlan: "Gold" });
  const plan = (await db.query<{ selected_plan: string }>("select selected_plan from public.leads where form_type = 'pricing'")).rows[0];
  check("pricing enquiry stores the plan", response.status === 200 && plan?.selected_plan === "Gold", plan);

  response = await post({ ...person("hello"), formType: "contact", message: "We would like to talk about our store." });
  check("contact enquiry is accepted", response.status === 200, response.status);

  const before = await count();
  response = await post(audit("audit"));
  check("duplicate submission is stored once", response.status === 200 && (await count()) === before, await count());

  for (const [name, change] of [
    ["invalid email", { email: "not-an-email" }], ["invalid phone", { phone: "123" }],
    ["empty required fields", { name: "", websiteUrl: "" }], ["missing consent", { consent: false }],
  ] as const) {
    response = await post({ ...audit("bad"), ...change });
    const result = (await response.json()) as { fieldErrors?: Record<string, string[]> };
    check(`${name} is rejected with field errors`, response.status === 422 && Object.keys(result.fieldErrors ?? {}).length > 0, result);
  }
  response = await post({ ...audit("bot"), company_fax: "1" });
  check("honeypot submission is silently dropped", response.status === 200 && (await count()) === before);
  response = await post({ ...audit("fast"), elapsedMs: 100 });
  check("instant submission is silently dropped", response.status === 200 && (await count()) === before);
  response = await post(audit("x"), { headers: { Origin: "https://evil.example" } });
  check("cross-site request is refused", response.status === 403, response.status);
  response = await post(null, { raw: "{" });
  check("malformed JSON is refused", response.status === 400, response.status);
  response = await post({ ...audit("big"), message: "x".repeat(20_000) });
  check("oversized body is refused", response.status === 413, response.status);

  const statuses: number[] = [];
  for (let i = 0; i < 7; i++) statuses.push((await post({}, { ip: "10.9.9.9" })).status);
  check("repeated requests from one address are limited", statuses.at(-1) === 429, statuses);

  response = await post({ ...audit("down"), name: "Break Connection" });
  const text = await response.text();
  check("database connection failure returns a safe error", response.status === 500 && !/supabase|postgres|key|localhost/i.test(text), text);

  response = await fetch(`${base}/api/audit/`, { method: "POST" });
  check("the old audit endpoint is gone", response.status === 404, response.status);
  response = await fetch(`${base}/api/leads/`);
  check("leads cannot be read over the API", response.status === 405, response.status);
} finally {
  app.kill();
  stub.close();
}
console.log(failures ? `${failures} failed` : "all lead flows passed");
process.exit(failures ? 1 : 0);

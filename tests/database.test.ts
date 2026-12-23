/** Runs the real migrations in an in-process Postgres and checks the access rules. */
import { readdirSync, readFileSync } from "node:fs";

import { PGlite } from "@electric-sql/pglite";
import { beforeAll, describe, expect, it } from "vitest";

import { toLeadRow } from "@/lib/leads/record";
import { leadSchema } from "@/lib/validation/lead";

const db = new PGlite();
const row = toLeadRow(
  leadSchema.parse({
    formType: "pricing", selectedPlan: "Gold", name: "Test Person", email: "a@example.com",
    phone: "9876543210", consent: true,
  }),
);
const columns = Object.keys(row);

const insert = (values: Record<string, unknown> = row) =>
  db.query(
    `insert into public.leads (${columns.join(",")}) values (${columns.map((_, i) => `$${i + 1}`).join(",")})`,
    columns.map((column) => values[column]),
  );

async function as(role: string, run: () => Promise<unknown>) {
  await db.exec(`set role ${role}`);
  try {
    return await run();
  } finally {
    await db.exec("reset role");
  }
}

beforeAll(async () => {
  // The roles Supabase provides.
  await db.exec("create role anon; create role authenticated; create role service_role bypassrls;");
  await db.exec("grant usage on schema public to anon, authenticated, service_role;");
  for (const file of readdirSync("supabase/migrations").sort()) {
    await db.exec(readFileSync(`supabase/migrations/${file}`, "utf8"));
  }
}, 60_000);

describe("leads table", () => {
  it("accepts a server insert and rejects the same one twice", async () => {
    await as("service_role", () => insert());
    await expect(as("service_role", () => insert())).rejects.toMatchObject({ code: "23505" });
  });

  it("gives public roles no access at all", async () => {
    const statements = [
      "select * from public.leads",
      "update public.leads set name = 'x'",
      "select * from public.newsletter_subscribers",
    ];
    for (const role of ["anon", "authenticated"]) {
      for (const sql of statements) {
        await expect(as(role, () => db.query(sql)), `${role}: ${sql}`).rejects.toThrow(/permission denied/);
      }
      await expect(as(role, () => insert({ ...row, fingerprint: "b".repeat(64) }))).rejects.toThrow(/permission denied/);
    }
  });

  it("has row level security on with no policies", async () => {
    const tables = await db.query("select relname from pg_class where relrowsecurity order by relname");
    expect(tables.rows).toEqual([{ relname: "leads" }, { relname: "newsletter_subscribers" }]);
    expect((await db.query("select * from pg_policies")).rows).toEqual([]);
  });

  it("refuses a lead without consent", async () => {
    await expect(insert({ ...row, consent: false, fingerprint: "c".repeat(64) })).rejects.toThrow(/check constraint/);
  });
});

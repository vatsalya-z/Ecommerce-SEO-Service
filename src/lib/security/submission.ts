import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";

import { allowRequest } from "@/lib/security/rate-limit";
import { getSupabaseAdmin } from "@/lib/supabase/server";

const MAX_BODY_BYTES = 16 * 1024;

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function isCrossSite(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

/** Shared pipeline for public form endpoints. */
export function createSubmissionHandler<S extends z.ZodType>(
  name: string,
  schema: S,
  save: (db: SupabaseClient, data: z.output<S>) => Promise<{ error: unknown }>,
) {
  return async function POST(request: Request) {
    if (isCrossSite(request)) return reply(403, { message: "Request not allowed." });
    if (!request.headers.get("content-type")?.startsWith("application/json")) {
      return reply(415, { message: "Send JSON." });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!(await allowRequest(`${name}:${ip}`))) {
      return reply(429, { message: "Too many attempts. Please try again in a few minutes." });
    }

    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
      return reply(413, { message: "That submission is too large." });
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return reply(400, { message: "Invalid request." });
    }

    // Honeypot: people never see this field. Answer as if it worked.
    // A form completed faster than a person can type is treated the same way.
    if (typeof body === "object" && body) {
      const trap = "company_fax" in body && Boolean(body.company_fax);
      const instant = "elapsedMs" in body && typeof body.elapsedMs === "number" && body.elapsedMs < 1500;
      if (trap || instant) return reply(200, { ok: true });
    }

    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return reply(422, {
        message: "Please check the highlighted fields.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      });
    }

    // A second limit per address, so rotating IPs cannot flood one inbox.
    const address = (parsed.data as { email?: string }).email;
    if (address && !(await allowRequest(`${name}:email:${address}`))) {
      return reply(429, { message: "Too many attempts. Please try again in a few minutes." });
    }

    const db = getSupabaseAdmin();
    if (!db) {
      console.error(`${name}: Supabase is not configured`);
      return reply(503, { message: "We cannot accept submissions right now. Please try again later." });
    }

    let error: unknown;
    try {
      ({ error } = await save(db, parsed.data));
    } catch (thrown) {
      error = thrown;
    }
    if (error) {
      // Log the code only: database messages can quote submitted values.
      console.error(`${name}: could not save submission`, (error as { code?: string }).code ?? "unknown");
      return reply(500, { message: "Something went wrong on our side. Please try again." });
    }
    return reply(200, { ok: true });
  };
}

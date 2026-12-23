import "server-only";

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

const upstash =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(LIMIT, "10 m"),
        prefix: "forms",
      })
    : null;

// Fallback: per server instance, so it only slows abuse down.
const hits = new Map<string, { count: number; resetAt: number }>();

function memoryLimit(key: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  entry.count += 1;
  return entry.count <= LIMIT;
}

export async function allowRequest(key: string) {
  if (!upstash) return memoryLimit(key);
  try {
    return (await upstash.limit(key)).success;
  } catch (error) {
    console.error("Rate limiter unavailable", error);
    return memoryLimit(key);
  }
}

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const shouldRateLimit =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN;

export const ratelimit = shouldRateLimit
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(10, "1 m"),
      analytics: true,
    })
  : null;

export async function checkRateLimit(
  ip: string
): Promise<{ success: boolean; remaining: number }> {
  if (!ratelimit) {
    return { success: true, remaining: -1 };
  }

  const { success, remaining } = await ratelimit.limit(ip);
  return { success, remaining };
}

import { headers } from 'next/headers';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 1000;

export const RATE_LIMIT_MESSAGE = 'Too many submissions. Please try again later.';

const hits = new Map<string, { count: number; resetAt: number }>();

// Best effort only: each serverless instance has its own memory, so the limit is
// per instance and is lost on a cold start. The queries in app/actions enforce
// the durable per-email limits.
export async function isIpRateLimited(): Promise<boolean> {
  const h = await headers();
  const ip = h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  const now = Date.now();

  const entry = hits.get(ip);
  if (entry && entry.resetAt > now) {
    entry.count++;
    return entry.count > MAX_REQUESTS;
  }

  // Re-inserting keeps the map ordered by age, so the first key is the oldest
  hits.delete(ip);
  if (hits.size >= MAX_TRACKED_IPS) {
    hits.delete(hits.keys().next().value!);
  }
  hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  return false;
}

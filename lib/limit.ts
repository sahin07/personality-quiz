const seen = new Map<string, { count: number; until: number }>();

/**
 * A simple brake on spam: at most `max` requests a minute from one address.
 * Counts are kept in memory, so they reset when the app restarts.
 */
export function tooMany(request: Request, name: string, max: number) {
  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const key = `${name}:${address}`;
  const now = Date.now();
  if (seen.size > 5000) for (const [k, v] of seen) if (v.until < now) seen.delete(k);
  const entry = seen.get(key);
  if (!entry || entry.until < now) {
    seen.set(key, { count: 1, until: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}

export const slowDown = () => Response.json({ error: "Too many tries. Wait a minute." }, { status: 429 });

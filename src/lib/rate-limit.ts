/** Per-instance limiter. On serverless hosting, add a shared store or firewall rule for a hard limit. */
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW = 60 * 60 * 1000;

export function allowRequest(key: string, max = 5) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const entry = hits.get(key);
  if (!entry || now > entry.reset) {
    hits.set(key, { count: 1, reset: now + WINDOW });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
}

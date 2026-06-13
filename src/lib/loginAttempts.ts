type AttemptRecord = { count: number; lockedUntil: number | null };

const MAX_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutos

// Keyed by email (lowercase)
const store = new Map<string, AttemptRecord>();

export function isLocked(email: string): boolean {
  const rec = store.get(email.toLowerCase());
  if (!rec?.lockedUntil) return false;
  if (Date.now() < rec.lockedUntil) return true;
  // Lock expired — reset
  store.delete(email.toLowerCase());
  return false;
}

export function recordFailure(email: string): { locked: boolean; remaining: number } {
  const key = email.toLowerCase();
  const rec = store.get(key) ?? { count: 0, lockedUntil: null };
  rec.count += 1;

  if (rec.count >= MAX_ATTEMPTS) {
    rec.lockedUntil = Date.now() + LOCK_DURATION_MS;
    store.set(key, rec);
    return { locked: true, remaining: 0 };
  }

  store.set(key, rec);
  return { locked: false, remaining: MAX_ATTEMPTS - rec.count };
}

export function resetAttempts(email: string): void {
  store.delete(email.toLowerCase());
}

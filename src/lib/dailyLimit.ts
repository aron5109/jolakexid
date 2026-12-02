import type { KeyValueStore } from './fortunePicker';

/** How many cookies one browser may break per calendar day. */
export const DAILY_LIMIT = 3;

export const DAILY_STORAGE_KEY = 'jolakexid:dagskammtur';

export const GREED_MESSAGE = 'Hey, enga græðgi! Það þarf að vera nóg fyrir alla. Reyndu aftur á morgun.';

interface DailyRecord {
  day: string;
  count: number;
}

/** Local calendar day as YYYY-MM-DD, so the allowance resets at the visitor's midnight. */
export function dayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Cookies already broken today. A record from another day, or anything unreadable, counts as 0. */
export function readDailyCount(store: KeyValueStore | null | undefined, today: string): number {
  if (!store) return 0;
  try {
    const raw = store.getItem(DAILY_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as Partial<DailyRecord> | null;
    if (!parsed || parsed.day !== today || typeof parsed.count !== 'number' || !Number.isFinite(parsed.count)) return 0;
    return Math.max(0, Math.floor(parsed.count));
  } catch {
    return 0;
  }
}

export function writeDailyCount(store: KeyValueStore | null | undefined, today: string, count: number): void {
  if (!store) return;
  try {
    store.setItem(DAILY_STORAGE_KEY, JSON.stringify({ day: today, count } satisfies DailyRecord));
  } catch {
    // Private browsing or full storage: the in-memory count still applies for this visit.
  }
}

export function hasCookiesLeft(count: number, limit: number = DAILY_LIMIT): boolean {
  return count < limit;
}

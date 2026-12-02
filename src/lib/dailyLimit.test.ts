import { describe, expect, it } from 'vitest';
import { DAILY_LIMIT, DAILY_STORAGE_KEY, dayKey, hasCookiesLeft, readDailyCount, writeDailyCount } from './dailyLimit';
import type { KeyValueStore } from './fortunePicker';

function memoryStore(initial: Record<string, string> = {}): KeyValueStore & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value;
    },
  };
}

describe('dailyLimit', () => {
  it('allows three cookies a day', () => {
    expect(DAILY_LIMIT).toBe(3);
    expect(hasCookiesLeft(0)).toBe(true);
    expect(hasCookiesLeft(2)).toBe(true);
    expect(hasCookiesLeft(3)).toBe(false);
    expect(hasCookiesLeft(7)).toBe(false);
  });

  it('formats the local calendar day', () => {
    expect(dayKey(new Date(2026, 11, 2, 23, 59))).toBe('2026-12-02');
    expect(dayKey(new Date(2026, 0, 9, 0, 1))).toBe('2026-01-09');
  });

  it('round-trips the count for today', () => {
    const store = memoryStore();
    writeDailyCount(store, '2026-12-02', 2);
    expect(readDailyCount(store, '2026-12-02')).toBe(2);
  });

  it('starts fresh on a new day', () => {
    const store = memoryStore();
    writeDailyCount(store, '2026-12-02', 3);
    expect(readDailyCount(store, '2026-12-03')).toBe(0);
  });

  it('treats missing, corrupt or odd records as zero', () => {
    expect(readDailyCount(null, '2026-12-02')).toBe(0);
    expect(readDailyCount(memoryStore(), '2026-12-02')).toBe(0);
    expect(readDailyCount(memoryStore({ [DAILY_STORAGE_KEY]: '{not json' }), '2026-12-02')).toBe(0);
    expect(readDailyCount(memoryStore({ [DAILY_STORAGE_KEY]: 'null' }), '2026-12-02')).toBe(0);
    expect(readDailyCount(memoryStore({ [DAILY_STORAGE_KEY]: '{"day":"2026-12-02","count":"3"}' }), '2026-12-02')).toBe(0);
  });

  it('never throws when storage is blocked', () => {
    const blocked: KeyValueStore = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(readDailyCount(blocked, '2026-12-02')).toBe(0);
    expect(() => writeDailyCount(blocked, '2026-12-02', 1)).not.toThrow();
  });
});

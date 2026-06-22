export type FreshnessState = 'fresh' | 'aging' | 'stale';
export interface Freshness {
  state: FreshnessState;
  label: string; // e.g. "FRESH 4D"
  days: number;
}

/**
 * Derive the freshness stamp from a specimen's last-verified date.
 * Honest by construction — it's just the age. Stale specimens get
 * re-verified, not deleted silently.
 *   fresh  ≤ 14d  · aging ≤ 60d · stale > 60d
 */
export function freshnessFrom(date: Date, now: Date = new Date()): Freshness {
  const days = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 86_400_000));
  let state: FreshnessState = 'fresh';
  if (days > 60) state = 'stale';
  else if (days > 14) state = 'aging';
  return { state, label: `${state.toUpperCase()} ${days}D`, days };
}

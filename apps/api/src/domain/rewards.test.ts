import { describe, expect, it } from 'vitest';
import { cashbackPercent, dailyPoints, dayOfSeason, seasonStart } from './rewards.js';

// Month is 0-based in the Date constructor: new Date(2026, 8, 1) is Sep 1.
const date = (y: number, m: number, d: number) => new Date(y, m - 1, d);

describe('seasonStart', () => {
  it.each([
    [date(2026, 3, 1), date(2026, 3, 1)],
    [date(2026, 5, 31), date(2026, 3, 1)],
    [date(2026, 6, 1), date(2026, 6, 1)],
    [date(2026, 8, 31), date(2026, 6, 1)],
    [date(2026, 9, 15), date(2026, 9, 1)],
    [date(2026, 12, 1), date(2026, 12, 1)],
    [date(2027, 1, 10), date(2026, 12, 1)],
    [date(2027, 2, 28), date(2026, 12, 1)],
  ])('%s starts its season on %s', (input, expected) => {
    expect(seasonStart(input)).toEqual(expected);
  });
});

describe('dayOfSeason', () => {
  it('counts the first day of a season as day 1', () => {
    expect(dayOfSeason(date(2026, 9, 1))).toBe(1);
  });

  it('counts across month boundaries', () => {
    // Sep has 30 days, so Oct 1 is day 31
    expect(dayOfSeason(date(2026, 10, 1))).toBe(31);
  });

  it('handles winter crossing the new year', () => {
    // Dec has 31 days, so Jan 1 is day 32
    expect(dayOfSeason(date(2027, 1, 1))).toBe(32);
  });

  it('handles leap years', () => {
    // 2028-02-29 exists: 31 (Dec) + 31 (Jan) + 29
    expect(dayOfSeason(date(2028, 2, 29))).toBe(91);
  });
});

describe('dailyPoints', () => {
  it('gives 2 points on the first day and 3 on the second', () => {
    expect(dailyPoints(date(2026, 9, 1))).toBe(2);
    expect(dailyPoints(date(2026, 9, 2))).toBe(3);
  });

  it('adds the day before yesterday and 60% of yesterday after that', () => {
    expect(dailyPoints(date(2026, 9, 3))).toBe(4); // 2 + 3 * 0.6 = 3.8
    expect(dailyPoints(date(2026, 9, 4))).toBe(5); // 3 + 3.8 * 0.6 = 5.28
    expect(dailyPoints(date(2026, 9, 5))).toBe(7); // 3.8 + 5.28 * 0.6 = 6.968
  });

  it('starts over when a new season begins', () => {
    expect(dailyPoints(date(2026, 11, 30))).toBeGreaterThan(1_000_000);
    expect(dailyPoints(date(2026, 12, 1))).toBe(2);
  });
});

describe('cashbackPercent', () => {
  it('gives 3% on Apple purchases and 2% on everything else', () => {
    expect(cashbackPercent({ type: 'CREDIT', merchant: 'Apple' })).toBe(3);
    expect(cashbackPercent({ type: 'CREDIT', merchant: 'Target' })).toBe(2);
  });

  it('gives nothing on payments', () => {
    expect(cashbackPercent({ type: 'PAYMENT', merchant: 'Payment' })).toBeNull();
  });
});

import { describe, expect, it } from 'vitest';
import { formatMoney, formatPoints, formatPreviousMonth, formatTransactionDate } from './format';

describe('formatMoney', () => {
  it('formats cents as dollars', () => {
    expect(formatMoney(1406)).toBe('$14.06');
    expect(formatMoney(17400)).toBe('$174.00');
    expect(formatMoney(148270)).toBe('$1,482.70');
  });
});

describe('formatPoints', () => {
  it('shows small values as they are', () => {
    expect(formatPoints(2)).toBe('2');
    expect(formatPoints(1000)).toBe('1000');
  });

  it('rounds values over 1000 to K', () => {
    expect(formatPoints(28745)).toBe('29K');
  });

  it('keeps huge end-of-season values short', () => {
    expect(formatPoints(774_713_467_977)).toBe('775B');
  });
});

describe('formatTransactionDate', () => {
  const now = new Date(2026, 10, 30, 15, 0); // Mon, Nov 30 2026

  it.each([
    [new Date(2026, 10, 30, 0, 5), 'Today'],
    [new Date(2026, 10, 29, 23, 59), 'Yesterday'],
    [new Date(2026, 10, 27, 12, 0), 'Friday'],
    [new Date(2026, 10, 24, 12, 0), 'Tuesday'],
    [new Date(2026, 10, 23, 12, 0), '11/23/26'],
    [new Date(2024, 2, 18, 12, 0), '03/18/24'],
  ])('formats %s as %s', (date, expected) => {
    expect(formatTransactionDate(date, now)).toBe(expected);
  });
});

describe('formatPreviousMonth', () => {
  it.each([
    [new Date(2026, 5, 15, 12, 0), 'May'],
    [new Date(2027, 0, 10, 12, 0), 'December'],
    // There is no February 31st, the month must not roll over into March
    [new Date(2026, 2, 31, 12, 0), 'February'],
  ])('names the month before %s as %s', (now, expected) => {
    expect(formatPreviousMonth(now)).toBe(expected);
  });
});

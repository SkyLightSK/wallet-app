import { differenceInCalendarDays } from 'date-fns';

/**
 * Seasons start on the first day of Mar, Jun, Sep and Dec.
 * Winter spans the new year, so Jan and Feb belong to the season
 * that started on Dec 1 of the previous year.
 */
export function seasonStart(date: Date): Date {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0 = Jan

  if (month === 11) return new Date(year, 11, 1);
  if (month < 2) return new Date(year - 1, 11, 1);

  const firstMonth = month - ((month - 2) % 3);
  return new Date(year, firstMonth, 1);
}

export function dayOfSeason(date: Date): number {
  return differenceInCalendarDays(date, seasonStart(date)) + 1;
}

/**
 * Day 1 of a season earns 2 points, day 2 earns 3.
 * From day 3 on: 100% of the day before yesterday + 60% of yesterday.
 * Rounding happens once at the end, otherwise the error accumulates.
 */
export function dailyPoints(date: Date): number {
  const day = dayOfSeason(date);
  if (day === 1) return 2;

  let dayBeforeYesterday = 2;
  let yesterday = 3;
  for (let d = 3; d <= day; d++) {
    const today = dayBeforeYesterday + yesterday * 0.6;
    dayBeforeYesterday = yesterday;
    yesterday = today;
  }
  return Math.round(yesterday);
}

const APPLE_CASHBACK = 3;
const DEFAULT_CASHBACK = 2;

export function cashbackPercent(tx: {
  type: 'PAYMENT' | 'CREDIT';
  merchant: string;
}): number | null {
  if (tx.type === 'PAYMENT') return null;
  return tx.merchant === 'Apple' ? APPLE_CASHBACK : DEFAULT_CASHBACK;
}

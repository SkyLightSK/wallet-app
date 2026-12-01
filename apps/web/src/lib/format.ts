import { differenceInCalendarDays, format, subMonths } from 'date-fns';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function formatMoney(cents: number): string {
  return usd.format(cents / 100);
}

const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 0 });

/**
 * The spec only says "over 1000 show it as 29K". By the end of a season the
 * points are in the billions, so compact notation (K, M, B) keeps them short.
 */
export function formatPoints(points: number): string {
  return points > 1000 ? compact.format(points) : String(points);
}

/** "Today", "Yesterday", a weekday for the last week, otherwise MM/dd/yy. */
export function formatTransactionDate(date: Date, now: Date = new Date()): string {
  const daysAgo = differenceInCalendarDays(now, date);
  if (daysAgo === 0) return 'Today';
  if (daysAgo === 1) return 'Yesterday';
  // 7 days ago would repeat today's weekday name, so it gets a date instead
  if (daysAgo > 1 && daysAgo < 7) return format(date, 'EEEE');
  return format(date, 'MM/dd/yy');
}

export function formatDateTime(date: Date): string {
  return format(date, 'M/d/yy h:mm a');
}

export function formatPreviousMonth(now: Date = new Date()): string {
  return format(subMonths(now, 1), 'MMMM');
}

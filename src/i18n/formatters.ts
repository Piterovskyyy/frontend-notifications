const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;

const formatterByLocale = new Map<string, Intl.RelativeTimeFormat>();

function getFormatter(locale: string): Intl.RelativeTimeFormat {
  let formatter = formatterByLocale.get(locale);
  if (!formatter) {
    formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
    formatterByLocale.set(locale, formatter);
  }
  return formatter;
}

export function formatRelativeTime(
  isoTimestamp: string,
  nowMilliseconds: number,
  locale: string,
): string {
  const elapsed = Math.max(0, nowMilliseconds - new Date(isoTimestamp).getTime());
  const formatter = getFormatter(locale);

  if (elapsed < MINUTE) return formatter.format(-Math.floor(elapsed / SECOND), 'second');
  if (elapsed < HOUR) return formatter.format(-Math.floor(elapsed / MINUTE), 'minute');
  if (elapsed < DAY) return formatter.format(-Math.floor(elapsed / HOUR), 'hour');
  if (elapsed < WEEK) return formatter.format(-Math.floor(elapsed / DAY), 'day');
  if (elapsed < MONTH) return formatter.format(-Math.floor(elapsed / WEEK), 'week');
  if (elapsed < YEAR) return formatter.format(-Math.floor(elapsed / MONTH), 'month');
  return formatter.format(-Math.floor(elapsed / YEAR), 'year');
}

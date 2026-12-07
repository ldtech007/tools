export type DetectedUnit =
  | 'seconds'
  | 'milliseconds'
  | 'microseconds'
  | 'nanoseconds'
  | 'date';

export type ParseResult =
  | {
      ok: true;
      ms: number;
      unit: DetectedUnit;
    }
  | {
      ok: false;
      error: 'empty' | 'invalid' | 'out_of_range';
    };

export interface TimestampBreakdown {
  unixSeconds: number;
  unixMilliseconds: number;
  unixMicroseconds: string;
  unixNanoseconds: string;
  isoUtc: string;
  rfc2822: string;
  utcFormatted: string;
  shanghaiFormatted: string;
  newYorkFormatted: string;
  londonFormatted: string;
  tokyoFormatted: string;
  relative: string;
  dayOfYear: number;
  isoWeek: number;
}

// JavaScript Date valid range is ±8.64e15 ms (~±271,821 years)
const MAX_DATE_MS = 8.64e15;

/**
 * Parse a Unix timestamp (10/13/16/19 digits, negative or decimal supported)
 * or a human-readable date string (ISO 8601, YYYY-MM-DD HH:mm:ss, RFC 2822).
 */
export function parseFlexibleTimestamp(
  raw: string,
  naiveMode: 'local' | 'utc' = 'local'
): ParseResult {
  const s = raw.trim();
  if (!s) return { ok: false, error: 'empty' };

  // 1. Numeric timestamp (supports optional leading sign and fractional part)
  if (/^[+-]?\d+(\.\d+)?$/.test(s)) {
    const num = Number(s);
    if (!Number.isFinite(num)) return { ok: false, error: 'out_of_range' };

    const intDigits = s.replace(/^[+-]/, '').split('.')[0].length;
    let ms: number;
    let unit: DetectedUnit;

    if (intDigits <= 11) {
      unit = 'seconds';
      ms = Math.round(num * 1000);
    } else if (intDigits <= 14) {
      unit = 'milliseconds';
      ms = Math.round(num);
    } else if (intDigits <= 17) {
      unit = 'microseconds';
      ms = Math.round(num / 1000);
    } else {
      unit = 'nanoseconds';
      ms = Math.round(num / 1e6);
    }

    if (Math.abs(ms) > MAX_DATE_MS || Number.isNaN(new Date(ms).getTime())) {
      return { ok: false, error: 'out_of_range' };
    }
    return { ok: true, ms, unit };
  }

  // 2. Common naive datetime strings without explicit timezone:
  //    "YYYY-MM-DD HH:mm:ss(.SSS)" or "YYYY/MM/DD HH:mm(:ss)" or "YYYY-MM-DD"
  const naiveMatch = s.match(
    /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.(\d{1,3}))?)?)?$/
  );
  if (naiveMatch) {
    const year = Number(naiveMatch[1]);
    const month = Number(naiveMatch[2]);
    const day = Number(naiveMatch[3]);
    const hour = naiveMatch[4] !== undefined ? Number(naiveMatch[4]) : 0;
    const minute = naiveMatch[5] !== undefined ? Number(naiveMatch[5]) : 0;
    const second = naiveMatch[6] !== undefined ? Number(naiveMatch[6]) : 0;
    const frac = naiveMatch[7] ? Number(naiveMatch[7].padEnd(3, '0')) : 0;

    if (
      month < 1 ||
      month > 12 ||
      day < 1 ||
      day > 31 ||
      hour > 23 ||
      minute > 59 ||
      second > 59
    ) {
      return { ok: false, error: 'invalid' };
    }

    const d =
      naiveMode === 'utc'
        ? new Date(Date.UTC(year, month - 1, day, hour, minute, second, frac))
        : new Date(year, month - 1, day, hour, minute, second, frac);

    // Reject rolled-over invalid dates like 2026-02-30
    const checkYear = naiveMode === 'utc' ? d.getUTCFullYear() : d.getFullYear();
    const checkMonth = (naiveMode === 'utc' ? d.getUTCMonth() : d.getMonth()) + 1;
    const checkDay = naiveMode === 'utc' ? d.getUTCDate() : d.getDate();
    if (checkYear !== year || checkMonth !== month || checkDay !== day) {
      return { ok: false, error: 'invalid' };
    }

    return { ok: true, ms: d.getTime(), unit: 'date' };
  }

  // 3. Explicit ISO 8601 / RFC 2822 / browser-parseable strings
  const parsed = Date.parse(s);
  if (!Number.isNaN(parsed)) {
    return { ok: true, ms: parsed, unit: 'date' };
  }

  return { ok: false, error: 'invalid' };
}

/**
 * Format a timestamp in an IANA timezone as "YYYY-MM-DD HH:mm:ss".
 */
export function formatInTimezone(ms: number, timeZone: string): string {
  const d = new Date(ms);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(d);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  return `${get('year')}-${get('month')}-${get('day')} ${get('hour')}:${get('minute')}:${get('second')}`;
}

/**
 * Format relative time between `ms` and `nowMs` in English or Simplified Chinese.
 */
export function formatRelativeTime(
  ms: number,
  nowMs: number,
  locale: 'en' | 'zh' = 'en'
): string {
  const diffSec = Math.round((ms - nowMs) / 1000);
  const abs = Math.abs(diffSec);

  if (abs < 5) {
    return locale === 'zh' ? '刚刚' : 'just now';
  }

  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, 'second'],
    [3600, 'minute'],
    [86400, 'hour'],
    [2592000, 'day'],
    [31536000, 'month'],
    [Infinity, 'year'],
  ];

  const rtf = new Intl.RelativeTimeFormat(locale === 'zh' ? 'zh-CN' : 'en', {
    numeric: 'auto',
  });

  let prev = 1;
  for (const [threshold, unit] of units) {
    if (abs < threshold) {
      const value = Math.round(diffSec / prev);
      return rtf.format(value, unit);
    }
    prev = threshold;
  }
  return rtf.format(Math.round(diffSec / 31536000), 'year');
}

export function getDayOfYearUtc(ms: number): number {
  const d = new Date(ms);
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  return Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - start) / 86400000) + 1;
}

export function getIsoWeekUtc(ms: number): number {
  const d = new Date(ms);
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  return Math.ceil((((target.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/**
 * Build a complete breakdown of a timestamp for display.
 */
export function buildTimestampBreakdown(
  ms: number,
  nowMs: number,
  locale: 'en' | 'zh' = 'en'
): TimestampBreakdown {
  const d = new Date(ms);
  const roundedMs = Math.trunc(ms);
  return {
    unixSeconds: Math.floor(roundedMs / 1000),
    unixMilliseconds: roundedMs,
    unixMicroseconds: roundedMs === 0 ? '0' : `${roundedMs}000`,
    unixNanoseconds: roundedMs === 0 ? '0' : `${roundedMs}000000`,
    isoUtc: d.toISOString(),
    rfc2822: d.toUTCString(),
    utcFormatted: formatInTimezone(roundedMs, 'UTC'),
    shanghaiFormatted: formatInTimezone(roundedMs, 'Asia/Shanghai'),
    newYorkFormatted: formatInTimezone(roundedMs, 'America/New_York'),
    londonFormatted: formatInTimezone(roundedMs, 'Europe/London'),
    tokyoFormatted: formatInTimezone(roundedMs, 'Asia/Tokyo'),
    relative: formatRelativeTime(roundedMs, nowMs, locale),
    dayOfYear: getDayOfYearUtc(roundedMs),
    isoWeek: getIsoWeekUtc(roundedMs),
  };
}

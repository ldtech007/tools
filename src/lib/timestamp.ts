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

export const POPULAR_TIMEZONES = [
  'UTC',
  'Asia/Shanghai',
  'Asia/Tokyo',
  'Asia/Singapore',
  'Asia/Hong_Kong',
  'Asia/Seoul',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Australia/Sydney',
] as const;

export type BatchOutputFormat = 'datetime' | 'iso' | 'seconds' | 'milliseconds';

export interface BatchConvertItem {
  lineNumber: number;
  input: string;
  ok: boolean;
  unit?: DetectedUnit;
  output: string;
  error?: 'empty' | 'invalid' | 'out_of_range';
  ms?: number;
}

function getZoneParts(ms: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(ms));

  const getNum = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? '0');
  const getStr = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  return {
    year: getNum('year'),
    month: getNum('month'),
    day: getNum('day'),
    hour: getNum('hour'),
    minute: getNum('minute'),
    second: getNum('second'),
    yearStr: getStr('year'),
    monthStr: getStr('month'),
    dayStr: getStr('day'),
    hourStr: getStr('hour'),
    minuteStr: getStr('minute'),
    secondStr: getStr('second'),
  };
}

/**
 * Convert wall-clock date/time in an arbitrary IANA timezone to UTC epoch ms.
 * Uses 2-pass convergence to handle timezone offsets and DST transitions.
 */
export function zonedWallTimeToMs(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
  fracMs: number,
  timeZone: string
): number | null {
  try {
    const targetUtcGuess = Date.UTC(year, month - 1, day, hour, minute, second, fracMs);
    let ms = targetUtcGuess;

    for (let i = 0; i < 2; i++) {
      const p = getZoneParts(ms, timeZone);
      const renderedAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second, fracMs);
      const diff = targetUtcGuess - renderedAsUtc;
      if (diff === 0) break;
      ms += diff;
    }

    const verify = getZoneParts(ms, timeZone);
    if (
      verify.year !== year ||
      verify.month !== month ||
      verify.day !== day
    ) {
      return null;
    }
    return ms;
  } catch {
    return null;
  }
}

/**
 * Parse a Unix timestamp (10/13/16/19 digits, negative or decimal supported)
 * or a human-readable date string (ISO 8601, YYYY-MM-DD HH:mm:ss, RFC 2822).
 * `naiveZone` accepts `'local'`, `'utc'`, or any IANA timezone name.
 */
export function parseFlexibleTimestamp(
  raw: string,
  naiveZone: string = 'local'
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

    if (naiveZone === 'utc' || naiveZone === 'UTC') {
      const d = new Date(Date.UTC(year, month - 1, day, hour, minute, second, frac));
      if (
        d.getUTCFullYear() !== year ||
        d.getUTCMonth() + 1 !== month ||
        d.getUTCDate() !== day
      ) {
        return { ok: false, error: 'invalid' };
      }
      return { ok: true, ms: d.getTime(), unit: 'date' };
    }

    if (naiveZone === 'local') {
      const d = new Date(year, month - 1, day, hour, minute, second, frac);
      if (
        d.getFullYear() !== year ||
        d.getMonth() + 1 !== month ||
        d.getDate() !== day
      ) {
        return { ok: false, error: 'invalid' };
      }
      return { ok: true, ms: d.getTime(), unit: 'date' };
    }

    const zonedMs = zonedWallTimeToMs(year, month, day, hour, minute, second, frac, naiveZone);
    if (zonedMs === null) {
      return { ok: false, error: 'invalid' };
    }
    return { ok: true, ms: zonedMs, unit: 'date' };
  }

  // 3. Explicit ISO 8601 / RFC 2822 / browser-parseable strings
  const parsed = Date.parse(s);
  if (!Number.isNaN(parsed)) {
    return { ok: true, ms: parsed, unit: 'date' };
  }

  return { ok: false, error: 'invalid' };
}

/**
 * Format a timestamp in an IANA timezone (or `'local'`) as "YYYY-MM-DD HH:mm:ss".
 */
export function formatInTimezone(ms: number, timeZone: string): string {
  if (timeZone === 'local') {
    const d = new Date(ms);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  const p = getZoneParts(ms, timeZone);
  return `${p.yearStr}-${p.monthStr}-${p.dayStr} ${p.hourStr}:${p.minuteStr}:${p.secondStr}`;
}

/**
 * Format a timestamp as "YYYY-MM-DDTHH:mm:ss" for <input type="datetime-local">.
 */
export function formatDateTimeLocalValue(ms: number, timeZone: string): string {
  return formatInTimezone(ms, timeZone).replace(' ', 'T');
}

/**
 * Return UTC offset label such as "UTC+08:00" or "UTC-05:00" for a given timezone at `ms`.
 */
export function getTimezoneOffsetLabel(timeZone: string, ms: number = Date.now()): string {
  let offsetMin: number;
  if (timeZone === 'local') {
    offsetMin = -new Date(ms).getTimezoneOffset();
  } else if (timeZone === 'UTC' || timeZone === 'utc') {
    offsetMin = 0;
  } else {
    const p = getZoneParts(ms, timeZone);
    const zonedAsUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const baseSecMs = Math.floor(ms / 1000) * 1000;
    offsetMin = Math.round((zonedAsUtc - baseSecMs) / 60000);
  }
  const sign = offsetMin >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMin);
  const hh = String(Math.floor(abs / 60)).padStart(2, '0');
  const mm = String(abs % 60).padStart(2, '0');
  return `UTC${sign}${hh}:${mm}`;
}

/**
 * Return supported IANA timezones with popular ones pinned first.
 */
export function getAvailableTimezones(): string[] {
  const intlWithSupported = Intl as unknown as {
    supportedValuesOf?: (key: string) => string[];
  };
  const all =
    typeof intlWithSupported.supportedValuesOf === 'function'
      ? intlWithSupported.supportedValuesOf('timeZone')
      : [...POPULAR_TIMEZONES];

  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const tz of POPULAR_TIMEZONES) {
    if (!seen.has(tz)) {
      seen.add(tz);
      ordered.push(tz);
    }
  }
  for (const tz of all) {
    if (!seen.has(tz)) {
      seen.add(tz);
      ordered.push(tz);
    }
  }
  return ordered;
}

/**
 * Batch-convert multi-line timestamps or date strings.
 */
export function convertTimestampBatch(
  rawText: string,
  options: {
    naiveZone?: string;
    targetZone?: string;
    outputFormat?: BatchOutputFormat;
  } = {}
): BatchConvertItem[] {
  const naiveZone = options.naiveZone ?? 'local';
  const targetZone = options.targetZone ?? naiveZone;
  const outputFormat = options.outputFormat ?? 'datetime';

  const lines = rawText.split(/\r?\n/);
  const results: BatchConvertItem[] = [];

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    const parsed = parseFlexibleTimestamp(trimmed, naiveZone);
    if (!parsed.ok) {
      results.push({
        lineNumber: i + 1,
        input: trimmed,
        ok: false,
        output: '',
        error: parsed.error,
      });
      continue;
    }

    let output: string;
    switch (outputFormat) {
      case 'iso':
        output = new Date(parsed.ms).toISOString();
        break;
      case 'seconds':
        output = String(Math.floor(parsed.ms / 1000));
        break;
      case 'milliseconds':
        output = String(Math.trunc(parsed.ms));
        break;
      case 'datetime':
      default:
        output = formatInTimezone(parsed.ms, targetZone);
        break;
    }

    results.push({
      lineNumber: i + 1,
      input: trimmed,
      ok: true,
      unit: parsed.unit,
      output,
      ms: parsed.ms,
    });
  }

  return results;
}

import { LOCALE_META, type Locale } from '../i18n/locales.ts';

const JUST_NOW_LABEL: Record<Locale, string> = {
  en: 'just now',
  zh: '刚刚',
  'zh-tw': '剛剛',
  ja: 'たった今',
  ko: '방금 전',
  es: 'ahora mismo',
  fr: "à l'instant",
  de: 'gerade eben',
  pt: 'agora mesmo',
  ru: 'только что',
  ar: 'الآن',
  vi: 'vừa xong',
};

/**
 * Format relative time between `ms` and `nowMs` in the requested locale.
 */
export function formatRelativeTime(
  ms: number,
  nowMs: number,
  locale: Locale = 'en'
): string {
  const diffSec = Math.round((ms - nowMs) / 1000);
  const abs = Math.abs(diffSec);

  if (abs < 5) {
    return JUST_NOW_LABEL[locale] || JUST_NOW_LABEL.en;
  }

  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, 'second'],
    [3600, 'minute'],
    [86400, 'hour'],
    [2592000, 'day'],
    [31536000, 'month'],
    [Infinity, 'year'],
  ];

  const intlLoc = (LOCALE_META[locale] || LOCALE_META.en).intlLocale;
  const rtf = new Intl.RelativeTimeFormat(intlLoc, {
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
  locale: Locale = 'en'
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

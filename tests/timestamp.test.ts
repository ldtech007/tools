import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseFlexibleTimestamp,
  formatInTimezone,
  formatRelativeTime,
  buildTimestampBreakdown,
} from '../src/lib/timestamp.ts';
import { getLiveTools, getRelatedTools } from '../src/data/tools.ts';

test('parseFlexibleTimestamp auto-detects seconds, milliseconds, microseconds, and nanoseconds', () => {
  const sec = parseFlexibleTimestamp('1733580000');
  assert.equal(sec.ok, true);
  if (sec.ok) {
    assert.equal(sec.unit, 'seconds');
    assert.equal(sec.ms, 1733580000000);
  }

  const ms = parseFlexibleTimestamp('1733580000123');
  assert.equal(ms.ok, true);
  if (ms.ok) {
    assert.equal(ms.unit, 'milliseconds');
    assert.equal(ms.ms, 1733580000123);
  }

  const us = parseFlexibleTimestamp('1733580000123000');
  assert.equal(us.ok, true);
  if (us.ok) {
    assert.equal(us.unit, 'microseconds');
    assert.equal(us.ms, 1733580000123);
  }

  const ns = parseFlexibleTimestamp('1733580000123000000');
  assert.equal(ns.ok, true);
  if (ns.ok) {
    assert.equal(ns.unit, 'nanoseconds');
    assert.equal(ns.ms, 1733580000123);
  }
});

test('parseFlexibleTimestamp handles negative timestamps, decimals, ISO strings, and naive UTC dates', () => {
  const preEpoch = parseFlexibleTimestamp('-86400');
  assert.equal(preEpoch.ok, true);
  if (preEpoch.ok) {
    assert.equal(preEpoch.unit, 'seconds');
    assert.equal(new Date(preEpoch.ms).toISOString(), '1969-12-31T00:00:00.000Z');
  }

  const dec = parseFlexibleTimestamp('1733580000.5');
  assert.equal(dec.ok, true);
  if (dec.ok) {
    assert.equal(dec.ms, 1733580000500);
  }

  const iso = parseFlexibleTimestamp('2026-12-07T15:30:00Z');
  assert.equal(iso.ok, true);
  if (iso.ok) {
    assert.equal(iso.unit, 'date');
    assert.equal(iso.ms, Date.UTC(2026, 11, 7, 15, 30, 0));
  }

  const naiveUtc = parseFlexibleTimestamp('2026-12-07 15:30:00', 'utc');
  assert.equal(naiveUtc.ok, true);
  if (naiveUtc.ok) {
    assert.equal(naiveUtc.ms, Date.UTC(2026, 11, 7, 15, 30, 0));
  }
});

test('parseFlexibleTimestamp rejects empty, invalid, and rolled-over dates', () => {
  assert.deepEqual(parseFlexibleTimestamp('   '), { ok: false, error: 'empty' });
  assert.deepEqual(parseFlexibleTimestamp('not-a-date'), { ok: false, error: 'invalid' });
  assert.deepEqual(parseFlexibleTimestamp('2026-02-30 12:00:00', 'utc'), {
    ok: false,
    error: 'invalid',
  });
});

test('formatInTimezone and buildTimestampBreakdown format UTC and Asia/Shanghai accurately', () => {
  const ms = Date.UTC(2026, 11, 7, 15, 30, 45);
  assert.equal(formatInTimezone(ms, 'UTC'), '2026-12-07 15:30:45');
  assert.equal(formatInTimezone(ms, 'Asia/Shanghai'), '2026-12-07 23:30:45');

  const breakdown = buildTimestampBreakdown(ms, ms + 3600_000, 'en');
  assert.equal(breakdown.unixSeconds, Math.floor(ms / 1000));
  assert.equal(breakdown.unixMilliseconds, ms);
  assert.equal(breakdown.isoUtc, '2026-12-07T15:30:45.000Z');
  assert.equal(breakdown.shanghaiFormatted, '2026-12-07 23:30:45');
  assert.equal(formatRelativeTime(ms, ms + 2000, 'zh'), '刚刚');

  const epochZero = buildTimestampBreakdown(0, 0, 'en');
  assert.equal(epochZero.unixSeconds, 0);
  assert.equal(epochZero.unixMilliseconds, 0);
  assert.equal(epochZero.unixMicroseconds, '0');
  assert.equal(epochZero.unixNanoseconds, '0');
});

test('tools registry includes timestamp-converter and returns valid related tools', () => {
  const live = getLiveTools();
  assert.ok(live.some((t) => t.slug === 'timestamp-converter'));
  const related = getRelatedTools('timestamp-converter', 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((t) => t.slug !== 'timestamp-converter'));
});

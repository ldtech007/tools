import test from 'node:test';
import assert from 'node:assert/strict';
import { flattenLanguageLines, mergeBilingualCues, serializeBilingual } from '../src/lib/bilingual.ts';
import type { Cue } from '../src/lib/subtitles.ts';

test('mergeBilingualCues supports 1-to-many pairing without dropping secondary lines', () => {
  const primary: Cue[] = [
    { start: 1000, end: 5000, text: '你好，欢迎来到东京。' },
  ];
  const secondary: Cue[] = [
    { start: 1000, end: 2800, text: 'Hello,' },
    { start: 2900, end: 4900, text: 'welcome to Tokyo.' },
  ];

  const r = mergeBilingualCues(primary, secondary);
  assert.equal(r.matchedPrimary, 1);
  assert.equal(r.matchedSecondary, 2);
  assert.equal(r.unmatchedSecondary, 0);
  assert.equal(r.entries.length, 1);
  assert.equal(r.entries[0].primary, '你好，欢迎来到东京。');
  assert.equal(r.entries[0].secondary, 'Hello,\nwelcome to Tokyo.');
});

test('mergeBilingualCues keeps or drops unmatched secondary cues per option', () => {
  const primary: Cue[] = [{ start: 1000, end: 3000, text: 'Line A' }];
  const secondary: Cue[] = [
    { start: 1000, end: 3000, text: 'Line 1' },
    { start: 6000, end: 8000, text: 'Standalone line' },
  ];

  const kept = mergeBilingualCues(primary, secondary, { keepUnmatchedSecondary: true });
  assert.equal(kept.entries.length, 2);
  assert.equal(kept.unmatchedSecondary, 1);
  assert.equal(kept.entries[1].primary, undefined);
  assert.equal(kept.entries[1].secondary, 'Standalone line');

  const dropped = mergeBilingualCues(primary, secondary, { keepUnmatchedSecondary: false });
  assert.equal(dropped.entries.length, 1);
  assert.equal(dropped.unmatchedSecondary, 1);
});

test('mergeBilingualCues aligns offset tracks using secondaryShiftMs', () => {
  const primary: Cue[] = [{ start: 5000, end: 7000, text: '谢谢' }];
  const secondary: Cue[] = [{ start: 3000, end: 5000, text: 'Thank you' }];

  const unshifted = mergeBilingualCues(primary, secondary, { keepUnmatchedSecondary: false });
  assert.equal(unshifted.matchedPrimary, 0);

  const shifted = mergeBilingualCues(primary, secondary, { secondaryShiftMs: 2000 });
  assert.equal(shifted.matchedPrimary, 1);
  assert.equal(shifted.entries[0].secondary, 'Thank you');
});

test('serializeBilingual outputs dual-style ASS for stacked and top-bottom layouts', () => {
  const entries = [{ start: 1000, end: 3000, primary: '你好', secondary: 'Hello' }];

  const stacked = serializeBilingual(entries, 'ass', 'stacked');
  assert.match(stacked, /Style: Primary,.*,2,24,24,18,1/);
  assert.match(stacked, /Style: Secondary,.*,2,24,24,12,1/);
  assert.match(stacked, /Dialogue: 0,0:00:01\.00,0:00:03\.00,Secondary,,0,0,0,,Hello/);
  assert.match(stacked, /Dialogue: 0,0:00:01\.00,0:00:03\.00,Primary,,0,0,0,,你好/);

  const topBottom = serializeBilingual(entries, 'ass', 'top-bottom');
  assert.match(topBottom, /WrapStyle: 0/);
  assert.match(topBottom, /Style: Secondary,.*,8,24,24,16,1/);
});

test('flattenLanguageLines joins CJK without spaces and Latin with spaces', () => {
  assert.equal(flattenLanguageLines('这一集我们终于\n离开城市。'), '这一集我们终于离开城市。');
  assert.equal(flattenLanguageLines('In this episode, we finally\nleave the city behind.'), 'In this episode, we finally leave the city behind.');

  const primary: Cue[] = [{ start: 1000, end: 4000, text: '这一集我们终于\n离开城市。' }];
  const secondary: Cue[] = [
    { start: 1000, end: 2400, text: 'In this episode,' },
    { start: 2500, end: 4000, text: 'we leave the city.' },
  ];
  const r = mergeBilingualCues(primary, secondary, { flattenLines: true });
  assert.equal(r.entries[0].primary, '这一集我们终于离开城市。');
  assert.equal(r.entries[0].secondary, 'In this episode, we leave the city.');
});

test('serializeBilingual outputs clean SRT and WebVTT', () => {
  const entries = [
    { start: 1000, end: 3000, primary: '你好', secondary: 'Hello' },
    { start: 4000, end: 5000, secondary: 'Only secondary' },
  ];

  const srt = serializeBilingual(entries, 'srt');
  assert.match(srt, /1\n00:00:01,000 --> 00:00:03,000\n你好\nHello/);
  assert.match(srt, /2\n00:00:04,000 --> 00:00:05,000\nOnly secondary/);

  const vtt = serializeBilingual(entries, 'vtt');
  assert.match(vtt, /^WEBVTT\n\n00:00:01\.000 --> 00:00:03\.000\n你好\nHello/);
});

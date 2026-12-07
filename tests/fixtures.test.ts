import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  decodeSubtitleBuffer,
  mergeAssHeaders,
  parseSubtitles,
  rescaleCues,
  serialize,
  stripSdhCues,
} from '../src/lib/subtitles.ts';
import { mergeBilingualCues, serializeBilingual } from '../src/lib/bilingual.ts';
import { createZip } from '../src/lib/zip.ts';

const fixturesDir = path.resolve('tests/fixtures');
const readFixtureBuf = (name: string) => {
  const buf = fs.readFileSync(path.join(fixturesDir, name));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
};

test('Fixture 01: UTF-8 BOM + SDH cleanup + HTML-to-ASS + FPS + clamp', () => {
  const { text, encoding } = decodeSubtitleBuffer(readFixtureBuf('01-utf8-bom-sdh.srt'));
  assert.equal(encoding, 'utf-8');
  const parsed = parseSubtitles(text, '01-utf8-bom-sdh.srt');
  assert.equal(parsed.format, 'srt');
  assert.equal(parsed.cues.length, 4);

  const cleaned = stripSdhCues(parsed.cues);
  assert.equal(cleaned.removed, 2);
  assert.equal(cleaned.cues.length, 2);
  assert.equal(cleaned.cues[0].text, '<i>Hello</i>, <b>world</b>!');
  assert.equal(cleaned.cues[1].text, 'We need to leave now.');

  const ass = serialize(cleaned.cues, 'ass', -5000);
  assert.equal(ass.clamped, 1);
  assert.match(ass.text, /\{\\i1\}Hello\{\\i0\}, \{\\b1\}world\{\\b0\}!/);
  assert.doesNotMatch(ass.text, /<i>/);

  const rescaled = rescaleCues(cleaned.cues, 25, 23.976);
  assert.ok(rescaled[0].start > cleaned.cues[0].start);
});

test('Fixture 02: Real GBK Chinese SRT auto-decodes without mojibake', () => {
  const { text, encoding } = decodeSubtitleBuffer(readFixtureBuf('02-gbk-chinese.srt'));
  assert.equal(encoding, 'gb18030');
  const parsed = parseSubtitles(text, '02-gbk-chinese.srt', 'zh');
  assert.equal(parsed.format, 'srt');
  assert.equal(parsed.cues.length, 2);
  assert.equal(parsed.cues[0].text, '你好，世界');
  assert.equal(parsed.cues[1].text, '测试中文');
});

test('Fixture 03: Real UTF-16LE Japanese SRT auto-decodes cleanly', () => {
  const { text, encoding } = decodeSubtitleBuffer(readFixtureBuf('03-utf16le-japanese.srt'));
  assert.equal(encoding, 'utf-16le');
  const parsed = parseSubtitles(text, '03-utf16le-japanese.srt');
  assert.equal(parsed.format, 'srt');
  assert.equal(parsed.cues.length, 2);
  assert.equal(parsed.cues[0].text, 'こんにちは、東京。');
  assert.equal(parsed.cues[1].text, 'また明日会いましょう。');
});

test('Fixture 04 & 05: ASS style preservation + VTT short timestamp merge', () => {
  const assRes = parseSubtitles(decodeSubtitleBuffer(readFixtureBuf('04-anime-styles.ass')).text, '04-anime-styles.ass');
  const vttRes = parseSubtitles(decodeSubtitleBuffer(readFixtureBuf('05-short-vtt.vtt')).text, '05-short-vtt.vtt');
  assert.equal(assRes.cues.length, 2);
  assert.equal(vttRes.cues.length, 2);
  assert.equal(vttRes.cues[1].start, 5500);
  assert.equal(vttRes.cues[1].end, 8500);

  const merged = [...assRes.cues, ...vttRes.cues].sort((a, b) => a.start - b.start);
  const header = mergeAssHeaders([assRes.assHeader, vttRes.assHeader]);
  const out = serialize(merged, 'ass', 0, header).text;
  assert.match(out, /PlayResX: 1920/);
  assert.match(out, /Style: Sign,Impact,40/);
});

test('Fixture 06 & 07: Corrupt SRT warnings and invalid TXT rejection', () => {
  const corrupt = parseSubtitles(decodeSubtitleBuffer(readFixtureBuf('06-corrupt-mixed.srt')).text, '06-corrupt-mixed.srt');
  assert.equal(corrupt.cues.length, 2);
  assert.equal(corrupt.warnings.length, 2);

  const invalid = parseSubtitles(decodeSubtitleBuffer(readFixtureBuf('07-invalid.txt')).text, '07-invalid.txt');
  assert.equal(invalid.format, null);
  assert.equal(invalid.cues.length, 0);
});

test('Fixture 08 & 09: Bilingual 1-to-many + 2s secondary shift + ASS layouts', () => {
  const p = parseSubtitles(decodeSubtitleBuffer(readFixtureBuf('08-bilingual-primary-zh.srt')).text, '08-bilingual-primary-zh.srt');
  const s = parseSubtitles(decodeSubtitleBuffer(readFixtureBuf('09-bilingual-secondary-en-offset.srt')).text, '09-bilingual-secondary-en-offset.srt');
  const merged = mergeBilingualCues(p.cues, s.cues, { secondaryShiftMs: 2000, keepUnmatchedSecondary: true });
  assert.equal(merged.matchedPrimary, 3);
  assert.equal(merged.matchedSecondary, 4);
  assert.equal(merged.unmatchedSecondary, 1);
  assert.equal(merged.entries[1].secondary, 'In this episode, we finally leave the city\nand head toward the ocean.');

  const assTopBottom = serializeBilingual(merged.entries, 'ass', 'top-bottom');
  assert.match(assTopBottom, /Style: Secondary,.*,8,24,24,16,1/);
});

test('Fixture 10: Batch ZIP archive built from split parts', () => {
  const ep = parseSubtitles(decodeSubtitleBuffer(readFixtureBuf('10-long-episode-split.srt')).text, '10-long-episode-split.srt');
  const part1 = ep.cues.filter((c) => c.start < 1800000);
  const part2 = ep.cues.filter((c) => c.start >= 1800000);
  assert.equal(part1.length, 3);
  assert.equal(part2.length, 3);
  const part2Reset = serialize(part2, 'srt', -1800000).text;
  assert.match(part2Reset, /00:00:05,000 --> 00:00:08,000/);

  const zip = createZip([
    { name: '10-long-episode-split-part1.srt', content: serialize(part1, 'srt').text },
    { name: '10-long-episode-split-part2.srt', content: part2Reset },
  ]);
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  assert.equal(view.getUint32(0, true), 0x04034b50);
  assert.equal(view.getUint16(zip.length - 12, true), 2);
});

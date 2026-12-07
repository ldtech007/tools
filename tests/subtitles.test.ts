import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeSubtitleBuffer,
  detectFormat,
  mergeAssHeaders,
  parseSubtitles,
  parseTimestamp,
  plainToAssText,
  rescaleCues,
  serialize,
  stripSdhCues,
} from '../src/lib/subtitles.ts';
import { createZip, crc32 } from '../src/lib/zip.ts';

test('parseTimestamp handles 1-, 2-, and 3-digit fractions and optional hours', () => {
  assert.equal(parseTimestamp('00:01:02.5'), 62500);
  assert.equal(parseTimestamp('00:01:02.50'), 62500);
  assert.equal(parseTimestamp('00:01:02,500'), 62500);
  assert.equal(parseTimestamp('01:02.250'), 62250);
  assert.equal(parseTimestamp('1:02:03.04'), 3723040);
  assert.equal(parseTimestamp('invalid'), null);
});

test('detectFormat identifies SRT, VTT (including short timestamps), and ASS', () => {
  assert.equal(detectFormat('1\n00:00:01,000 --> 00:00:02,000\nHi\n'), 'srt');
  assert.equal(detectFormat('1\n0:00:01,500 --> 0:00:02,500\nHi\n'), 'srt');
  assert.equal(detectFormat('WEBVTT\n\n00:00:01.000 --> 00:00:02.000\nHi\n'), 'vtt');
  assert.equal(detectFormat('01:02.500 --> 01:05.000\nShort VTT\n'), 'vtt');
  assert.equal(detectFormat('[Script Info]\nTitle: Demo\n'), 'ass');
  assert.equal(detectFormat('Dialogue: 0,0:00:01.00,0:00:02.00,Default,,0,0,0,,Hi'), 'ass');
});

test('SRT with UTF-8 BOM and CRLF parses cleanly without warnings', () => {
  const srt = '\uFEFF1\r\n00:00:01,250 --> 00:00:03,500\r\nHello\r\nWorld\r\n';
  const r = parseSubtitles(srt, 'bom.srt');
  assert.equal(r.format, 'srt');
  assert.equal(r.warnings.length, 0);
  assert.equal(r.cues.length, 1);
  assert.equal(r.cues[0].start, 1250);
  assert.equal(r.cues[0].end, 3500);
  assert.equal(r.cues[0].text, 'Hello\nWorld');
});

test('ASS parses commas in dialogue, strips override tags, and converts \\N and \\n', () => {
  const ass = `[Script Info]
Title: Test
PlayResX: 1920
PlayResY: 1080

[V4+ Styles]
Format: Name, Fontname, Fontsize
Style: Sign,Impact,36

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:01.50,0:00:03.00,Sign,Bob,0,0,0,,{\\pos(100,200)}Hello, world!\\nSecond\\NThird
`;
  const r = parseSubtitles(ass, 'a.ass');
  assert.equal(r.format, 'ass');
  assert.equal(r.cues.length, 1);
  assert.equal(r.cues[0].text, 'Hello, world!\nSecond\nThird');
  assert.equal(r.cues[0].style, 'Sign');
  assert.equal(r.cues[0].name, 'Bob');

  const out = serialize(r.cues, 'ass', 0, r.assHeader).text;
  assert.match(out, /PlayResX: 1920/);
  assert.match(out, /Style: Sign,Impact,36/);
  assert.match(out, /Dialogue: 0,0:00:01\.50,0:00:03\.00,Sign,Bob,0,0,0,,Hello, world!\\NSecond\\NThird/);
});

test('mergeAssHeaders combines unique styles from multiple ASS files', () => {
  const h1 = `[Script Info]
Title: A

[V4+ Styles]
Format: Name, Fontname
Style: Default,Arial

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text`;
  const h2 = `[Script Info]
Title: B

[V4+ Styles]
Format: Name, Fontname
Style: Default,Helvetica
Style: Secondary,Noto Sans

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text`;

  const merged = mergeAssHeaders([h1, h2]);
  assert.ok(merged);
  assert.match(merged, /Style: Default,Arial/);
  assert.match(merged, /Style: Secondary,Noto Sans/);
  assert.doesNotMatch(merged, /Style: Default,Helvetica/);
});

test('SRT inline HTML tags convert cleanly to ASS override tags', () => {
  assert.equal(plainToAssText('<i>Italic</i> and <b>Bold</b>\n<font color="#fff">Line 2</font>'), '{\\i1}Italic{\\i0} and {\\b1}Bold{\\b0}\\NLine 2');
  const srt = '1\n00:00:01,000 --> 00:00:02,000\n<i>Italic</i>\n';
  const r = parseSubtitles(srt, 'a.srt');
  const out = serialize(r.cues, 'ass').text;
  assert.doesNotMatch(out, /<i>/);
  assert.match(out, /\{\\i1\}Italic\{\\i0\}/);
});

test('serialize shifts timestamps and clamps negative times to 0', () => {
  const cues = [{ start: 1000, end: 2500, text: 'Line 1' }];
  const out = serialize(cues, 'srt', -1500);
  assert.equal(out.clamped, 1);
  assert.match(out.text, /00:00:00,000 --> 00:00:01,000/);
});

test('decodeSubtitleBuffer decodes UTF-8 BOM, UTF-16LE BOM, and GB18030', () => {
  // UTF-8 BOM
  const utf8Bom = new Uint8Array([0xef, 0xbb, 0xbf, 0x48, 0x69]);
  assert.deepEqual(decodeSubtitleBuffer(utf8Bom.buffer), { text: 'Hi', encoding: 'utf-8' });

  // UTF-16LE BOM ("Hi")
  const utf16Le = new Uint8Array([0xff, 0xfe, 0x48, 0x00, 0x69, 0x00]);
  assert.deepEqual(decodeSubtitleBuffer(utf16Le.buffer), { text: 'Hi', encoding: 'utf-16le' });

  // GB18030/GBK bytes for "你好" (0xC4 0xE3 0xBA 0xC3)
  const gbk = new Uint8Array([0xc4, 0xe3, 0xba, 0xc3]);
  assert.deepEqual(decodeSubtitleBuffer(gbk.buffer), { text: '你好', encoding: 'gb18030' });
});

test('rescaleCues converts timestamps accurately between frame rates', () => {
  const cues = [{ start: 10000, end: 20000, text: 'Test' }];
  const rescaled = rescaleCues(cues, 25, 23.976);
  assert.equal(rescaled[0].start, Math.round(10000 * (25 / 23.976)));
  assert.equal(rescaled[0].end, Math.round(20000 * (25 / 23.976)));
});

test('stripSdhCues removes sound effects and drops empty SDH-only cues', () => {
  const cues = [
    { start: 1000, end: 2000, text: '[music playing]' },
    { start: 3000, end: 5000, text: '(sighs) Hello there!' },
    { start: 6000, end: 8000, text: '♪ La la la ♪' },
    { start: 9000, end: 11000, text: '[door slams]\nWe need to go.' },
  ];
  const r = stripSdhCues(cues);
  assert.equal(r.removed, 2);
  assert.equal(r.cues.length, 2);
  assert.equal(r.cues[0].text, 'Hello there!');
  assert.equal(r.cues[1].text, 'We need to go.');
});

test('createZip builds a valid PKZIP archive with UTF-8 filenames and accurate CRC-32', () => {
  const zip = createZip([
    { name: 'part1.srt', content: '1\n00:00:01,000 --> 00:00:02,000\nHello\n' },
    { name: '中文-part2.srt', content: '1\n00:00:01,000 --> 00:00:02,000\n你好\n' },
  ]);
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  // Local file header signature PK\x03\x04
  assert.equal(view.getUint32(0, true), 0x04034b50);
  // EOCD signature PK\x05\x06 at the last 22 bytes
  assert.equal(view.getUint32(zip.length - 22, true), 0x06054b50);
  // Entry count in EOCD
  assert.equal(view.getUint16(zip.length - 12, true), 2);
  // Known CRC-32 of "123456789" is 0xCBF43926
  assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926);
});

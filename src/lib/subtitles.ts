// Pure client-side subtitle parsing / serialising for SRT, VTT and ASS.
// No network, no DOM: the tool page imports this in a browser script and
// Astro never runs it at build time. Timestamps are stored as milliseconds.
//
// Format notes:
// - SRT:  HH:MM:SS,mmm  (comma decimal separator, hours always present)
// - VTT:  [HH:]MM:SS.mmm (dot separator, hours optional)
// - ASS:  H:MM:SS.cc    (centiseconds, single-digit hour, in Dialogue lines)

export type SubFormat = 'srt' | 'vtt' | 'ass';
export type SubLocale = 'en' | 'zh';

const WARN_MESSAGES = {
  en: {
    noTiming: (snippet: string) => `Skipped a block with no timing line: "${snippet}…"`,
    badTimestamp: (snippet: string) => `Skipped a cue with an unreadable timestamp: "${snippet}"`,
    assNoFormat: 'ASS file has Dialogue lines but no Format line; skipped it.',
    assBadTime: (snippet: string) => `Skipped an ASS Dialogue line with a bad time: "${snippet}"`,
    unknownFormat: 'Could not tell what format this is. Drop an .srt, .vtt or .ass file, or paste its text.',
    noCues: 'No cues were found in this file.',
  },
  zh: {
    noTiming: (snippet: string) => `已跳过缺少时间轴的段落：“${snippet}…”`,
    badTimestamp: (snippet: string) => `已跳过时间戳格式异常的条目：“${snippet}”`,
    assNoFormat: '该 ASS 文件包含 Dialogue 行，但缺少 Format 定义，已跳过。',
    assBadTime: (snippet: string) => `已跳过时间格式异常的 ASS 对话行：“${snippet}”`,
    unknownFormat: '无法识别字幕格式。请拖入 .srt、.vtt 或 .ass 文件，或直接粘贴字幕内容。',
    noCues: '未在文件中找到任何字幕条目。',
  },
};

export interface Cue {
  start: number; // ms
  end: number; // ms
  text: string; // plain text, '\n' between lines, styling stripped
  style?: string; // ASS only: style name from the source Dialogue line
  name?: string; // ASS only: speaker / name field
}

export interface ParseResult {
  format: SubFormat | null;
  cues: Cue[];
  warnings: string[];
  /** Preserved [Script Info] + [V4+ Styles] sections when parsing ASS/SSA. */
  assHeader?: string;
}

export interface DecodedFile {
  text: string;
  encoding: string;
}

/**
 * Decode a subtitle File/ArrayBuffer into text, handling UTF-8 (with/without BOM),
 * UTF-16LE/BE BOM, and common legacy encodings (GB18030/GBK, Shift_JIS, Windows-1252).
 */
export function decodeSubtitleBuffer(buffer: ArrayBuffer): DecodedFile {
  const bytes = new Uint8Array(buffer);
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return { text: new TextDecoder('utf-8').decode(bytes.subarray(3)), encoding: 'utf-8' };
  }
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return { text: new TextDecoder('utf-16le').decode(bytes.subarray(2)), encoding: 'utf-16le' };
  }
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return { text: new TextDecoder('utf-16be').decode(bytes.subarray(2)), encoding: 'utf-16be' };
  }
  for (const enc of ['utf-8', 'gb18030', 'shift_jis', 'windows-1252']) {
    try {
      const text = new TextDecoder(enc, { fatal: true }).decode(bytes);
      return { text, encoding: enc };
    } catch {
      // try next encoding
    }
  }
  return { text: new TextDecoder('utf-8').decode(bytes), encoding: 'utf-8' };
}

export async function decodeSubtitleFile(file: File): Promise<DecodedFile> {
  return decodeSubtitleBuffer(await file.arrayBuffer());
}

const pad = (n: number, w = 2) => String(n).padStart(w, '0');

/** Parse "HH:MM:SS,mmm" / "MM:SS.mmm" / "H:MM:SS.cc" into ms, or null. */
export function parseTimestamp(raw: string): number | null {
  const s = raw.trim();
  // H:MM:SS.cc or HH:MM:SS,mmm / MM:SS.mmm
  let m = s.match(/^(?:(\d+):)?(\d{1,2}):(\d{2})[.,](\d{1,3})$/);
  if (!m) return null;
  const hours = m[1] ? parseInt(m[1], 10) : 0;
  const mins = parseInt(m[2], 10);
  const secs = parseInt(m[3], 10);
  // Minutes and seconds must be real clock values — otherwise a line like
  // "99:99:99,999" would silently become a cue hours into the future.
  if (mins >= 60 || secs >= 60) return null;
  // Scale 1-digit (.5 -> 500ms), 2-digit (.50 -> 500ms), 3-digit (.500 -> 500ms).
  const fracRaw = parseInt(m[4], 10);
  const frac = m[4].length === 1 ? fracRaw * 100 : m[4].length === 2 ? fracRaw * 10 : fracRaw;
  return ((hours * 60 + mins) * 60 + secs) * 1000 + frac;
}

/** Format ms in the timestamp style of the target format. */
export function formatTimestamp(ms: number, format: SubFormat): string {
  const t = Math.max(0, Math.round(ms));
  const h = Math.floor(t / 3600000);
  const min = Math.floor((t % 3600000) / 60000);
  const sec = Math.floor((t % 60000) / 1000);
  const msec = t % 1000;
  if (format === 'srt') return `${pad(h)}:${pad(min)}:${pad(sec)},${pad(msec, 3)}`;
  if (format === 'vtt') return `${pad(h)}:${pad(min)}:${pad(sec)}.${pad(msec, 3)}`;
  return `${h}:${pad(min)}:${pad(sec)}.${pad(Math.floor(msec / 10))}`;
}

/** Guess the format from file content first, then the extension. */
export function detectFormat(text: string, filename = ''): SubFormat | null {
  const head = text.slice(0, 4000);
  if (/^\s*WEBVTT/m.test(head)) return 'vtt';
  if (/\[Script Info\]/i.test(head) || /^\s*Dialogue:/m.test(head)) return 'ass';
  if (/\d{1,2}:\d{2}:\d{2},\d{1,3}\s*-->/.test(head)) return 'srt';
  if (/(?:\d{1,2}:)?\d{2}:\d{2}\.\d{1,3}\s*-->/.test(head)) return 'vtt';
  const ext = filename.toLowerCase().split('.').pop() || '';
  if (ext === 'srt' || ext === 'vtt' || ext === 'ass' || ext === 'ssa') {
    return ext === 'ssa' ? 'ass' : (ext as SubFormat);
  }
  return null;
}

/** Strip ASS override tags {\...}, turn \N and \n into newlines, \h into a space. */
export function assTextToPlain(text: string): string {
  return text
    .replace(/\{[^}]*\}/g, '')
    .replace(/\\[Nn]/g, '\n')
    .replace(/\\h/g, ' ')
    .trim();
}

/** Plain/SRT/VTT text to ASS Dialogue text: convert basic HTML tags, newlines become \N. */
export function plainToAssText(text: string): string {
  // Commas are safe: Text is the last field of a Dialogue line.
  return text
    .replace(/<i>/gi, '{\\i1}')
    .replace(/<\/i>/gi, '{\\i0}')
    .replace(/<b>/gi, '{\\b1}')
    .replace(/<\/b>/gi, '{\\b0}')
    .replace(/<u>/gi, '{\\u1}')
    .replace(/<\/u>/gi, '{\\u0}')
    .replace(/<\/?[^>]+>/g, '')
    .replace(/\r?\n/g, '\\N');
}

/** Shared SRT/VTT block parser. Blocks are split on blank lines. */
function parseTimedBlocks(text: string, format: 'srt' | 'vtt', warnings: string[], locale: SubLocale): Cue[] {
  const msg = WARN_MESSAGES[locale];
  const cues: Cue[] = [];
  const blocks = text.replace(/\r\n?/g, '\n').split(/\n\s*\n/);
  for (const block of blocks) {
    const lines = block.split('\n').filter((l) => l.trim() !== '');
    if (!lines.length) continue;
    if (format === 'vtt' && /^(WEBVTT|NOTE|STYLE|REGION)/.test(lines[0].trim())) continue;
    const timeIdx = lines.findIndex((l) => l.includes('-->'));
    if (timeIdx === -1) {
      // A block with text but no timing line is malformed for our purposes.
      if (lines.some((l) => l.trim().length > 1)) {
        warnings.push(msg.noTiming(lines[0].slice(0, 40)));
      }
      continue;
    }
    const [startRaw, rest] = lines[timeIdx].split('-->');
    const endRaw = (rest || '').trim().split(/\s+/)[0]; // drop VTT cue settings
    const start = parseTimestamp(startRaw);
    const end = parseTimestamp(endRaw);
    if (start === null || end === null) {
      warnings.push(msg.badTimestamp(lines[timeIdx].slice(0, 50)));
      continue;
    }
    const body = lines.slice(timeIdx + 1).join('\n').trim();
    // SRT/VTT inline tags (<i>, <b>…) are kept as-is: players understand them
    // in SRT/VTT, and dropping them silently would surprise people.
    cues.push({ start, end, text: body });
  }
  return cues;
}

/** Parse the [Events] section of an ASS/SSA file using its Format line. */
function parseAss(text: string, warnings: string[], locale: SubLocale): Cue[] {
  const msg = WARN_MESSAGES[locale];
  const cues: Cue[] = [];
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  let inEvents = false;
  let fields: string[] | null = null;
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^\[Events\]/i.test(trimmed)) { inEvents = true; continue; }
    if (inEvents && /^\[/.test(trimmed)) break;
    if (!inEvents) continue;
    if (/^Format:/i.test(trimmed)) {
      fields = trimmed.slice(7).split(',').map((f) => f.trim().toLowerCase());
      continue;
    }
    if (!/^Dialogue:/i.test(trimmed)) continue;
    if (!fields) {
      warnings.push(msg.assNoFormat);
      break;
    }
    // Text is the last field and may itself contain commas, so split only
    // into as many parts as the Format line declares and re-join the rest.
    const raw = trimmed.slice(trimmed.indexOf(':') + 1).trimStart();
    const parts = raw.split(',');
    const values: Record<string, string> = {};
    fields.forEach((f, i) => {
      values[f] = i === fields!.length - 1 ? parts.slice(i).join(',') : (parts[i] ?? '');
    });
    const start = parseTimestamp(values.start || '');
    const end = parseTimestamp(values.end || '');
    if (start === null || end === null) {
      warnings.push(msg.assBadTime(trimmed.slice(0, 50)));
      continue;
    }
    cues.push({
      start, end,
      text: assTextToPlain(values.text || ''),
      style: values.style || undefined,
      name: values.name || undefined,
    });
  }
  return cues;
}

/** Extract everything before [Events] from an ASS/SSA file so styles and Script Info are preserved. */
function extractAssHeader(text: string): string | undefined {
  const normalized = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const idx = normalized.search(/^\[Events\]/im);
  if (idx <= 0) return undefined;
  const header = normalized.slice(0, idx).trim();
  if (!/\[V4\+? Styles\]/i.test(header)) return undefined;
  return `${header}\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text`;
}

/** Combine multiple ASS headers by keeping the first [Script Info] and deduplicating Style lines by name. */
export function mergeAssHeaders(headers: (string | undefined)[]): string | undefined {
  const valid = headers.filter((h): h is string => Boolean(h));
  if (!valid.length) return undefined;
  if (valid.length === 1) return valid[0];

  const base = valid[0];
  const seenStyles = new Set<string>();
  const extraStyles: string[] = [];

  for (const line of base.split('\n')) {
    const m = line.match(/^Style:\s*([^,]+)/i);
    if (m) seenStyles.add(m[1].trim().toLowerCase());
  }
  for (const h of valid.slice(1)) {
    for (const line of h.split('\n')) {
      const m = line.match(/^Style:\s*([^,]+)/i);
      if (m) {
        const key = m[1].trim().toLowerCase();
        if (!seenStyles.has(key)) {
          seenStyles.add(key);
          extraStyles.push(line.trim());
        }
      }
    }
  }
  if (!extraStyles.length) return base;
  return base.replace(/\n\n\[Events\]/i, `\n${extraStyles.join('\n')}\n\n[Events]`);
}

export function parseSubtitles(text: string, filename = '', locale: SubLocale = 'en'): ParseResult {
  const msg = WARN_MESSAGES[locale];
  const warnings: string[] = [];
  const format = detectFormat(text, filename);
  if (!format) {
    return { format: null, cues: [], warnings: [msg.unknownFormat] };
  }
  const cues = format === 'ass' ? parseAss(text, warnings, locale) : parseTimedBlocks(text, format, warnings, locale);
  if (!cues.length && !warnings.length) warnings.push(msg.noCues);
  cues.sort((a, b) => a.start - b.start);
  const assHeader = format === 'ass' ? extractAssHeader(text) : undefined;
  return { format, cues, warnings, assHeader };
}

const ASS_HEADER = `[Script Info]
Title: Converted subtitles
ScriptType: v4.00+
Collisions: Normal
PlayDepth: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Arial,20,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,10,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text`;

/** Rescale cue timestamps when converting between video frame rates (e.g. 23.976 -> 25 fps). */
export function rescaleCues(cues: Cue[], fromFps: number, toFps: number): Cue[] {
  if (!fromFps || !toFps || fromFps === toFps) return cues;
  const ratio = fromFps / toFps;
  return cues.map((c) => ({
    ...c,
    start: Math.max(0, Math.round(c.start * ratio)),
    end: Math.max(0, Math.round(c.end * ratio)),
  }));
}

/**
 * Remove common SDH (Subtitles for the Deaf and Hard of Hearing) annotations:
 * bracketed sound effects like [music playing], (sighs), and musical note lines ♪ ... ♪.
 * Cues that become completely empty are dropped.
 */
export function stripSdhCues(cues: Cue[]): { cues: Cue[]; removed: number } {
  const out: Cue[] = [];
  let removed = 0;
  for (const c of cues) {
    const cleaned = c.text
      .split('\n')
      .map((line) => {
        if (/^\s*[♪♫].*[♪♫]\s*$/.test(line) || /^\s*[♪♫]+\s*$/.test(line)) return '';
        return line
          .replace(/\[[^\]]*\]/g, '')
          .replace(/\([^)]*\)/g, '')
          .replace(/[♪♫]/g, '')
          .replace(/\s{2,}/g, ' ')
          .replace(/^[-–—]\s*$/, '')
          .trim();
      })
      .filter((line) => line.length > 0)
      .join('\n')
      .trim();
    if (!cleaned) {
      removed++;
    } else {
      out.push({ ...c, text: cleaned });
    }
  }
  return { cues: out, removed };
}

/** Serialise cues to the target format, applying the time shift (ms). */
export function serialize(
  cues: Cue[],
  format: SubFormat,
  shiftMs = 0,
  assHeader?: string,
): { text: string; clamped: number } {
  let clamped = 0;
  const shifted = cues.map((c) => {
    const start = c.start + shiftMs;
    const end = c.end + shiftMs;
    if (start < 0 || end < 0) clamped++;
    return { ...c, start: Math.max(0, start), end: Math.max(0, end) };
  });
  if (format === 'srt') {
    const body = shifted.map((c, i) =>
      `${i + 1}\n${formatTimestamp(c.start, 'srt')} --> ${formatTimestamp(c.end, 'srt')}\n${c.text}`).join('\n\n');
    return { text: body + '\n', clamped };
  }
  if (format === 'vtt') {
    const body = shifted.map((c) =>
      `${formatTimestamp(c.start, 'vtt')} --> ${formatTimestamp(c.end, 'vtt')}\n${c.text}`).join('\n\n');
    return { text: `WEBVTT\n\n${body}\n`, clamped };
  }
  const body = shifted.map((c) =>
    `Dialogue: 0,${formatTimestamp(c.start, 'ass')},${formatTimestamp(c.end, 'ass')},${c.style || 'Default'},${c.name || ''},0,0,0,,${plainToAssText(c.text)}`).join('\n');
  return { text: `${assHeader || ASS_HEADER}\n${body}\n`, clamped };
}

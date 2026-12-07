import {
  formatTimestamp,
  plainToAssText,
  type Cue,
  type SubFormat,
} from './subtitles.ts';

export type AssBilingualLayout = 'stacked' | 'top-bottom';

export interface BilingualMergeOptions {
  /** Shift applied to secondary cues (ms) before matching. */
  secondaryShiftMs?: number;
  /** Keep secondary cues that overlap no primary cue as standalone entries. */
  keepUnmatchedSecondary?: boolean;
  /** Join multi-line text within each language into a single line (CJK-aware). */
  flattenLines?: boolean;
}

const CJK_BOUNDARY = /[\u3000-\u303F\u3040-\u30FF\u3400-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/;

/** Join internal newlines into a single line: no space across CJK boundaries, space otherwise. */
export function flattenLanguageLines(text: string): string {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length <= 1) return lines[0] ?? '';
  let out = lines[0];
  for (let i = 1; i < lines.length; i++) {
    const prevLast = out[out.length - 1] || '';
    const nextFirst = lines[i][0] || '';
    const sep = CJK_BOUNDARY.test(prevLast) || CJK_BOUNDARY.test(nextFirst) ? '' : ' ';
    out += sep + lines[i];
  }
  return out;
}

export interface BilingualEntry {
  start: number;
  end: number;
  primary?: string;
  secondary?: string;
}

export interface BilingualMergeResult {
  entries: BilingualEntry[];
  matchedPrimary: number;
  matchedSecondary: number;
  unmatchedSecondary: number;
}

/**
 * Match secondary cues onto primary cues using 1-to-many overlap assignment:
 * every secondary cue is assigned to the primary cue it overlaps most, so
 * 1-to-2 or 1-to-3 splits never drop dialogue.
 */
export function mergeBilingualCues(
  primary: Cue[],
  secondary: Cue[],
  options: BilingualMergeOptions = {},
): BilingualMergeResult {
  const shiftMs = options.secondaryShiftMs ?? 0;
  const keepUnmatched = options.keepUnmatchedSecondary ?? true;
  const flatten = options.flattenLines ?? false;
  const fmtText = (t: string) => (flatten ? flattenLanguageLines(t) : t);

  const shiftedSecondary = secondary.map((s) => ({
    ...s,
    start: Math.max(0, s.start + shiftMs),
    end: Math.max(0, s.end + shiftMs),
  }));

  const assignedToPrimary: string[][] = primary.map(() => []);
  const unmatched: Cue[] = [];
  let matchedSecondary = 0;

  for (const s of shiftedSecondary) {
    let bestIdx = -1;
    let bestOverlap = 0;
    for (let i = 0; i < primary.length; i++) {
      const p = primary[i];
      const overlap = Math.min(p.end, s.end) - Math.max(p.start, s.start);
      if (overlap > bestOverlap) {
        bestOverlap = overlap;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0) {
      assignedToPrimary[bestIdx].push(s.text);
      matchedSecondary++;
    } else {
      unmatched.push(s);
    }
  }

  let matchedPrimary = 0;
  const entries: BilingualEntry[] = primary.map((p, i) => {
    const secLines = assignedToPrimary[i];
    if (secLines.length) {
      matchedPrimary++;
      return {
        start: p.start,
        end: p.end,
        primary: fmtText(p.text),
        secondary: fmtText(secLines.join('\n')),
      };
    }
    return { start: p.start, end: p.end, primary: fmtText(p.text) };
  });

  if (keepUnmatched && unmatched.length) {
    for (const s of unmatched) {
      entries.push({ start: s.start, end: s.end, secondary: fmtText(s.text) });
    }
    entries.sort((a, b) => a.start - b.start || a.end - b.end);
  }

  return {
    entries,
    matchedPrimary,
    matchedSecondary,
    unmatchedSecondary: unmatched.length,
  };
}

function buildBilingualAssHeader(layout: AssBilingualLayout): string {
  // ASS Alignment: 2 = bottom-center, 8 = top-center.
  // Colors are in &HAABBGGRR format: white = &H00FFFFFF, soft yellow = &H0066D9FF.
  const secondaryAlign = layout === 'top-bottom' ? 8 : 2;
  const secondaryMarginV = layout === 'top-bottom' ? 16 : 12;
  return `[Script Info]
Title: Bilingual subtitles
ScriptType: v4.00+
WrapStyle: 0
PlayResX: 1280
PlayResY: 720
Collisions: Normal
PlayDepth: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Primary,Arial,44,&H00FFFFFF,&H000000FF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,2.2,1,2,24,24,18,1
Style: Secondary,Arial,32,&H0066D9FF,&H000000FF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,1.8,1,${secondaryAlign},24,24,${secondaryMarginV},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text`;
}

/** Serialize bilingual entries to SRT, VTT, or dual-style ASS. */
export function serializeBilingual(
  entries: BilingualEntry[],
  format: SubFormat,
  layout: AssBilingualLayout = 'stacked',
): string {
  if (format === 'srt') {
    const body = entries
      .map((e, i) => {
        const text = [e.primary, e.secondary].filter(Boolean).join('\n');
        return `${i + 1}\n${formatTimestamp(e.start, 'srt')} --> ${formatTimestamp(e.end, 'srt')}\n${text}`;
      })
      .join('\n\n');
    return body ? body + '\n' : '';
  }

  if (format === 'vtt') {
    const body = entries
      .map((e) => {
        const text = [e.primary, e.secondary].filter(Boolean).join('\n');
        return `${formatTimestamp(e.start, 'vtt')} --> ${formatTimestamp(e.end, 'vtt')}\n${text}`;
      })
      .join('\n\n');
    return body ? `WEBVTT\n\n${body}\n` : 'WEBVTT\n\n';
  }

  // ASS: emit separate Dialogue lines with distinct Primary & Secondary styles.
  // For bottom-stacked (both Alignment=2), emitting Secondary first lets libass
  // place Secondary at the bottom edge and stack Primary directly above it.
  const lines: string[] = [];
  for (const e of entries) {
    const start = formatTimestamp(e.start, 'ass');
    const end = formatTimestamp(e.end, 'ass');
    if (e.secondary) {
      lines.push(`Dialogue: 0,${start},${end},Secondary,,0,0,0,,${plainToAssText(e.secondary)}`);
    }
    if (e.primary) {
      lines.push(`Dialogue: 0,${start},${end},Primary,,0,0,0,,${plainToAssText(e.primary)}`);
    }
  }
  return `${buildBilingualAssHeader(layout)}\n${lines.join('\n')}\n`;
}

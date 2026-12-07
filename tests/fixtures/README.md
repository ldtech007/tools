# Subtitle Tools Browser Test Dataset (`tests/fixtures`)

| # | File | Coverage / Edge Case |
| :--- | :--- | :--- |
| 01 | `01-utf8-bom-sdh.srt` | UTF-8 BOM + CRLF + `<i>`/`<b>` HTML tags + SDH annotations (`[music]`, `(sighs)`, `♪`) |
| 02 | `02-gbk-chinese.srt` | Legacy **GBK / GB18030** encoded Chinese SRT (non-UTF-8 auto-decoding) |
| 03 | `03-utf16le-japanese.srt` | **UTF-16LE with BOM** Japanese SRT |
| 04 | `04-anime-styles.ass` | ASS with `PlayResX/Y`, multiple `[V4+ Styles]` (`Default`, `Sign`), override tags, commas in text, `\n` & `\N` |
| 05 | `05-short-vtt.vtt` | WebVTT with `NOTE`, `STYLE`, cue settings, short `MM:SS.mmm`, and 1-digit fraction (`00:05.5`) |
| 06 | `06-corrupt-mixed.srt` | Partially corrupted SRT (missing timing + bad timestamp + valid cues -> non-silent warnings) |
| 07 | `07-invalid.txt` | Plain non-subtitle text file (unreadable file rejection & batch skip warning) |
| 08 | `08-bilingual-primary-zh.srt` | Chinese primary track with a 5s cue spanning 2 secondary cues (1-to-many test) |
| 09 | `09-bilingual-secondary-en-offset.srt` | English secondary track shifted `-2.0s` early + 1-to-2 split + 1 unmatched standalone cue |
| 10 | `10-long-episode-split.srt` | 45-minute episode spanning `00:30:00` boundary (Part 2 timestamp reset, spanning cue, count split, ZIP) |

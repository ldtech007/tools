import type { LocaleBundle } from '../types.ts';

export const en: LocaleBundle = {
  site: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    layout: {
      searchPlaceholder: 'Search tools or formats (e.g. timestamp, SRT, VTT)...',
      searchButtonLabel: 'Search',
      searchEmptyText: 'No matching tools found',
      toggleThemeLabel: 'Toggle color theme',
      aboutHeading: 'About',
      allToolsLabel: 'All Tools',
      languageLabel: 'Language',
    },
    nav: {
      subtitleConverter: 'Converter',
      splitMerge: 'Split & Merge',
      bilingualMerge: 'Bilingual',
    },
    footer: 'tools.ldtiger.com — small free tools that run in your browser. Your files stay on your device.',
    subscribe: {
      defaultHeading: 'New tools, first in your inbox',
      defaultPitch:
        'We add new browser tools regularly. Join the list and we will email you when a new one lands, plus an occasional subtitle tip.',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      submitButton: 'Notify me',
      alreadySubscribed: 'You are on the list — thanks!',
      invalidEmail: 'That email address does not look right — check it and try again.',
      notOpenYet: 'Signups are not open yet — check back soon.',
      success: 'You are in — watch your inbox for the next new tool.',
      error: 'Something went wrong sending that — please try again.',
    },
    home: {
      title: 'Free Online Tools That Run in Your Browser — ldtiger Tools',
      description:
        'Free online tools in your browser — file tools run locally with no uploads, no sign-up. Convert subtitles (SRT/VTT/ASS), Unix timestamps, download X videos, and more.',
      pill: 'Free · No sign-up · Files never uploaded',
      h1: 'Small tools, done in your browser',
      dek: 'File tools here process everything locally in your browser — your files are never uploaded to a server, so they are safe for private and unreleased work. There is nothing to install and no sign-up.',
      allLabel: 'All Tools',
      favLabel: 'Favorites',
      addFavLabel: 'Add to favorites',
      removeFavLabel: 'Remove from favorites',
      noFavsText: 'No favorite tools yet. Click the star on any tool card to save it here.',
      searchPlaceholder: 'Filter tools, e.g. timestamp, SRT, bilingual, split...',
      noMatchText: 'No matching tools. Try another keyword.',
      categoriesAriaLabel: 'Tool categories',
    },
    converter: {
      title: 'Free Subtitle Converter: SRT, VTT and ASS — ldtiger Tools',
      description:
        'Convert SRT, VTT and ASS subtitles free in your browser. Shift the timing, preview the result and download. Your file never leaves your device. No sign-up.',
      pill: 'Free tool · Runs in your browser',
      h1: 'Subtitle Converter',
      dek: 'Convert SRT, VTT and ASS subtitle files, shift the timing if the captions drift, and download the result. Everything happens on this page — your file is never uploaded to a server.',
      dropAria: 'Drop a subtitle file here, or click to choose one',
      dropTitle: 'Drop one or more .srt, .vtt or .ass files here',
      dropSubtitle: 'drop multiple files for batch conversion (.zip), or paste text below',
      pasteLabel: '…or paste subtitle text',
      pastePlaceholder: '1\n00:00:01,000 --> 00:00:03,500\nHello, world.',
      sampleBtn: 'Load a sample',
      clearBtn: 'Clear',
      statusInitial: 'No file yet.',
      outputFormatLabel: 'Convert to',
      fpsLabel: 'Frame rate (FPS) fix',
      fpsNone: 'No change',
      stripSdhLabel: 'Remove SDH / sound effects (e.g. [music], (laughs), ♪)',
      shiftSecondsLabel: 'Shift timing (seconds)',
      shiftMsLabel: 'Shift timing (milliseconds)',
      quickShiftLabel: 'Quick shift',
      shiftHint:
        'Positive numbers make captions appear later, negative numbers earlier. Use it when every line is out of sync by the same amount.',
      previewLabel: 'Preview',
      previewPlaceholder: 'The converted subtitles will appear here.',
      downloadBtn: 'Download converted file',
      copyBtn: 'Copy result',
      copiedBtn: 'Copied!',
      resetShiftBtn: 'Reset',
      privacyNote:
        'Private by design: conversion runs in your browser with JavaScript. Nothing is uploaded, stored or tracked — close the tab and the file is gone.',
      afterDownloadHeading: 'Got what you needed?',
      afterDownloadPitch:
        'Join the list and we will email you when new tools land, plus an occasional subtitle tip.',
      steps: [
        {
          title: 'Add your subtitle file',
          body: 'Drop an .srt, .vtt, .ass or .ssa file onto the box, pick it from your device, or paste the text in. The format is detected from the file itself, so a misnamed extension is fine.',
        },
        {
          title: 'Pick the output format and fix the timing',
          body: 'Choose SRT, VTT or ASS. If every caption shows up a little early or late, enter that offset once — in seconds or milliseconds — and it is applied to every cue. The preview updates as you type.',
        },
        {
          title: 'Check the preview, then download',
          body: 'Skipped or broken cues are listed above the preview, so a damaged file does not silently lose lines. Download keeps your original file name with the new extension.',
        },
      ],
      formatsHeading: 'Which format do you need?',
      formats: [
        {
          name: 'SRT',
          body: ' is the plain, universal one. Video editors, TVs and most players read it, and YouTube accepts it. Pick SRT when you just need the words and the timings, with no styling.',
        },
        {
          name: 'WebVTT',
          body: " is SRT's web cousin — same idea, but made for browsers and HTML5 players, with a dot in the timestamps instead of a comma. Pick VTT for websites and online courses.",
        },
        {
          name: 'ASS / SSA',
          body: ' is the format fansub groups use because it can carry fonts, colours and on-screen placement. Converting ASS to SRT or VTT keeps the words and timings but drops that styling — there is nowhere for it to go in the simpler formats. This tool writes one clean default style when you convert into ASS.',
        },
      ],
      callout: {
        heading: 'Need live subtitles while you watch?',
        beforeLink:
          'This tool fixes files you already have. If you want subtitles generated and translated live, over the video you are watching right now, have a look at ',
        linkText: 'SubLive',
        afterLink: '.',
      },
      faqHeading: 'FAQ',
      faq: [
        {
          question: 'Is this converter really free?',
          answer:
            'Yes. It runs entirely in your browser, so there is no server cost to pass on — no sign-up, no file limit, no watermark.',
        },
        {
          question: 'Is my subtitle file uploaded anywhere?',
          answer:
            'No. The file is read by JavaScript on this page and never leaves your device. That also makes it safe for unreleased episodes and private recordings.',
        },
        {
          question: 'My captions are all a few seconds late. Can this fix that?',
          answer:
            'Yes — that is what the timing shift is for. If the whole file is off by the same amount, enter the difference once (for example +2.5 seconds if captions appear 2.5 seconds too early) and every cue moves together. If the drift grows over time instead, that is a frame-rate mismatch, which a fixed shift cannot fix.',
        },
        {
          question: 'What happens to ASS styles and fonts?',
          answer:
            'SRT and VTT cannot hold ASS styling, so converting out of ASS keeps the text and timings and drops fonts, colours and positioning. Converting into ASS wraps your text in a single default style, which you can then restyle in an editor like Aegisub.',
        },
        {
          question: 'Can it translate subtitles or make them from a video?',
          answer:
            'Not this tool — it converts and re-times files that already exist. For subtitles generated and translated live while a video plays, see ',
          linkText: 'SubLive',
          afterLink: '.',
        },
      ],
      runtime: {
        noFile: 'No file yet.',
        detectedFormat: 'Detected format: {format} · {count} cues',
        batchSummary: 'Batch mode: {files} files · {count} total cues',
        batchFilesCount: '{files} files selected',
        batchItemCues: '{count} cues',
        batchEditingLabel: 'Editing: {name} (auto-saved)',
        batchPreviewLabel: 'Preview: {name}',
        editedBadge: 'Edited',
        revertBtn: 'Revert',
        batchSkippedFile: '{name}: could not be read as a subtitle file (skipped).',
        downloadZipBtn: 'Download all {files} files (.zip)',
        removeBtn: 'Remove',
        sdhRemoved: '{count} SDH cue(s) removed.',
        unreadable: 'Could not read that as a subtitle file.',
        cueCount: '{count} cues → {format}',
        clamped: '{count} cue(s) would have started before 0 and were clamped to 00:00:00.',
        headsUp: 'Heads up:\n• ',
        sampleText: `1
00:00:01,000 --> 00:00:03,500
Hello, and welcome back.

2
00:00:04,000 --> 00:00:06,800
In this episode, we finally
leave the city behind.

3
00:00:07,200 --> 00:00:09,900
Try shifting the timing by +1 second
and converting to VTT or ASS.
`,
        sampleBaseName: 'sample',
        defaultBaseName: 'subtitles',
      },
    },
  },
  splitMerge: {
    title: 'Free Subtitle Split & Merge Tool — ldtiger Tools',
    description:
      'Split subtitles at a timestamp or into parts of N cues (Part 2 reset, ZIP download), or merge SRT, VTT or ASS files into one — free in your browser.',
    pill: 'Free tool · Runs in your browser',
    h1: 'Subtitle Split & Merge',
    dek: 'Split one subtitle file into parts — at a timestamp, or into chunks of N cues — or merge several files into one, sorted by time. Everything happens on this page; your files are never uploaded.',
    modeAria: 'Choose split or merge',
    modeSplit: 'Split one file',
    modeMerge: 'Merge files',
    splitDropAria: 'Drop a subtitle file here, or click to choose one',
    splitDropTitle: 'Drop an .srt, .vtt or .ass file here',
    splitDropSub: 'or click to choose a file — you can also paste the text below',
    splitPasteLabel: '…or paste subtitle text',
    sampleBtn: 'Load a sample',
    clearBtn: 'Clear',
    splitByLabel: 'Split by',
    splitByTime: 'at a timestamp',
    splitByCount: 'into parts of N cues',
    splitAtLabel: 'Split at (timestamp)',
    splitCountLabel: 'Cues per part',
    splitFmtLabel: 'Download parts as',
    resetPartTimeLabel: 'Reset Part 2+ timestamps to 00:00:00 (ideal for split multi-part videos)',
    splitHint:
      'A cue that starts before the split time stays whole in the first part. Check the reset option above to shift Part 2+ back to 00:00:00.',
    previewLabel: 'Preview',
    splitPreviewPlaceholder: 'The first 10 cues of the selected part will appear here.',
    mergeDropAria: 'Drop subtitle files here, or click to choose them',
    mergeDropTitle: 'Drop .srt, .vtt or .ass files here',
    mergeDropSub: 'or click to choose files — you can add more than one, in any order',
    mergePasteLabel: '…or paste subtitle text and add it as a file',
    mergeAddBtn: 'Add pasted text as a file',
    mergeSampleBtn: 'Load sample files',
    mergeClearBtn: 'Clear all',
    mergeFmtLabel: 'Download merged file as',
    mergeHint:
      'Merged cues are sorted by start time. If two cues overlap, both are kept, in time order — nothing is dropped silently.',
    mergePreviewLabel: 'Preview — first 10 merged cues',
    mergePreviewPlaceholder: 'The merged subtitles will appear here.',
    mergeDownloadBtn: 'Download merged file',
    copyBtn: 'Copy result',
    privacyNote:
      'Private by design: splitting and merging run in your browser with JavaScript. Nothing is uploaded, stored or tracked — close the tab and the files are gone.',
    steps: [
      {
        title: 'Add your subtitle file — or files',
        body: 'For splitting, drop one .srt, .vtt or .ass file, or paste its text. For merging, add two or more files in any order.',
      },
      {
        title: 'Pick how to split, or just merge',
        body: 'Split at a timestamp like 00:30:00,000 or into chunks of N cues, and optionally reset Part 2+ back to 00:00:00.',
      },
      {
        title: 'Check the preview, then download',
        body: 'Preview each part before downloading individually or grabbing every part at once in a single .zip archive.',
      },
    ],
    callout: {
      heading: 'Need live subtitles while you watch?',
      beforeLink:
        'This tool fixes files you already have. If you want subtitles generated and translated live, over the video you are watching right now, have a look at ',
      linkText: 'SubLive',
      afterLink: '.',
    },
    faqHeading: 'FAQ',
    faq: [
      {
        question: 'What happens to a cue that spans the split point?',
        answer:
          'It stays whole in the part where it starts. Splitting never cuts a cue in half — each cue is assigned by its start time.',
      },
      {
        question: 'When should I reset Part 2+ timestamps to 00:00:00?',
        answer:
          'Enable it when your video itself is split into Part 1 and Part 2 files so Part 2 starts playing from 00:00:00. Leave it unchecked if you want to keep the original timestamps.',
      },
      {
        question: 'What happens to ASS styles when I split or merge?',
        answer:
          'Each cue keeps its style and speaker name, and the [Script Info] and [V4+ Styles] sections are preserved (and deduplicated when merging multiple ASS files). Converting to SRT or VTT keeps words and timings without styling.',
      },
      {
        question: 'Can I merge files in different formats?',
        answer:
          "Yes — mix SRT, VTT and ASS freely. The format is detected from each file's content, and the merged file is written in the format you pick.",
      },
      {
        question: 'Is my subtitle file uploaded anywhere?',
        answer: 'No. Everything runs in your browser with JavaScript and never leaves your device.',
      },
    ],
    runtime: {
      noFile: 'No file yet.',
      detectedFormat: 'Detected format: {format} · {count} cues',
      unreadable: 'Could not read that as a subtitle file.',
      badTime: 'That split time does not look like a timestamp — try 00:30:00,000.',
      oneSide: 'Everything falls on one side of that time — pick a timestamp inside the file.',
      partsSummary: '{cues} cues → {parts} part(s) ({counts})',
      partLabel: 'Part {n}',
      partOption: 'Part {n} — {count} cues',
      downloadPart: 'Download part {n} ({count} cues)',
      downloadZip: 'Download all {n} parts (.zip)',
      mergeNeedTwo: 'No files yet — add at least two to merge.',
      mergeNeedOneMore: 'Add one more file to merge.',
      mergeReady: '{n} files ready.',
      mergeCount: '{files} files · {total} cues merged',
      mergeUnreadable: 'Could not read that as a subtitle file — nothing added.',
      mergeSkippedFile: '{name}: could not be read as a subtitle file (skipped).',
      mergePasteFirst: 'Paste some subtitle text first.',
      mergeItem: '{name} — {count} cues',
      mergeFilesCount: '{n} files selected',
      copied: 'Copied!',
      removeBtn: 'Remove',
      headsUp: 'Heads up:\n• ',
    },
  },
  bilingual: {
    title: 'Free Bilingual Subtitle Merger — ldtiger Tools',
    description:
      'Merge two subtitle files in any languages with 1-to-many matching, timing shift, dual-style ASS and live preview. Free, in your browser.',
    pill: 'Free tool · Runs in your browser',
    h1: 'Bilingual Subtitle Merger',
    dek: 'Pair two subtitle files — Chinese and English, Japanese and English, Korean and English, any two languages — with 1-to-many matching, timing offset, dual-style ASS output, and live visual preview.',
    primaryLabel: 'Primary language',
    primaryDropAria: 'Drop the primary language file here, or click to choose one',
    primaryDropTitle: 'Drop the primary file here',
    primaryDropSub: 'e.g. Chinese — or click to choose',
    primaryPasteLabel: '…or paste the primary text',
    primarySamplePlaceholder: '1\n00:00:01,000 --> 00:00:03,500\nHello, and welcome back.',
    secondaryLabel: 'Secondary language',
    secondaryDropAria: 'Drop the secondary language file here, or click to choose one',
    secondaryDropTitle: 'Drop the secondary file here',
    secondaryDropSub: 'e.g. English — or click to choose',
    secondaryPasteLabel: '…or paste the secondary text',
    secondarySamplePlaceholder: '1\n00:00:01,000 --> 00:00:03,500\nHola, bienvenidos de nuevo.',
    clearBtn: 'Clear',
    sampleBtn: 'Load a sample pair',
    swapBtn: 'Swap languages',
    outputFmtLabel: 'Download merged file as',
    assRecommendedOpt: 'ASS (.ass) — Dual styles (recommended)',
    assLayoutLabel: 'ASS dual-language layout',
    assLayoutStacked: 'Bottom stacked (Primary white + Secondary yellow)',
    assLayoutTopBottom: 'Top & bottom split (Secondary top, Primary bottom)',
    secondaryShiftLabel: 'Secondary timing shift (seconds)',
    quickShiftLabel: 'Quick shift secondary',
    resetBtn: 'Reset',
    keepUnmatchedLabel: "Keep unmatched secondary lines as standalone cues (don't drop them)",
    flattenLinesLabel: 'Merge line breaks within each language (1 clean line per language)',
    hint: 'Every secondary cue is matched to the primary cue it overlaps most, so 1-to-2 splits never lose lines. Choose ASS to automatically style Primary (larger, white) and Secondary (smaller, soft yellow) separately.',
    stageHeading: 'On-screen preview',
    previewLabel: 'File preview — first 10 merged cues',
    previewPlaceholder: 'The merged bilingual subtitles will appear here.',
    downloadBtn: 'Download merged file',
    copyBtn: 'Copy result',
    privacyNote:
      'Private by design: merging runs in your browser with JavaScript. Nothing is uploaded, stored or tracked — close the tab and the files are gone.',
    steps: [
      {
        title: 'Add the two language files',
        body: 'Drop or paste the primary file on the left and the secondary file on the right. Each side accepts SRT, VTT or ASS in UTF-8, UTF-16, GB18030 or Shift_JIS.',
      },
      {
        title: 'Check alignment & visual preview',
        body: 'Use the secondary timing shift if one file runs slightly early or late, and inspect the live on-screen preview above.',
      },
      {
        title: 'Download the bilingual file',
        body: 'Pick ASS for clean dual-style typography (bottom-stacked or top-and-bottom), or SRT / WebVTT for universal player support.',
      },
    ],
    callout: {
      heading: 'Need live subtitles while you watch?',
      beforeLink:
        'This tool pairs files you already have. If you want subtitles generated and translated live, over the video you are watching right now, have a look at ',
      linkText: 'SubLive',
      afterLink: '.',
    },
    faqHeading: 'FAQ',
    faq: [
      {
        question: 'What if the two files have different numbers of cues?',
        answer:
          'That is normal — fansub files rarely line up one-to-one. Each secondary cue is assigned to the primary cue it overlaps most, so 1-to-2 splits combine both lines instead of dropping dialogue. Unmatched secondary cues are kept standalone by default (or dropped if you uncheck the option).',
      },
      {
        question: 'My two files are slightly out of sync. Can I fix it here?',
        answer:
          'Yes — use the Secondary timing shift control (or the ±0.5s / ±1s quick buttons) right above the preview to align the secondary file before matching. The match count and visual preview update live.',
      },
      {
        question: 'Which format looks best for bilingual subtitles?',
        answer:
          'ASS is recommended: it writes separate Primary (larger, white) and Secondary (smaller, soft yellow) styles, and lets you choose between bottom-stacked or top-and-bottom layout. Pick SRT or WebVTT if your player only supports plain text subtitles.',
      },
      {
        question: 'Does this translate my subtitles?',
        answer:
          'No — it pairs two subtitle files you already have, in any two languages. If you need subtitles translated live while a video plays, see SubLive above.',
      },
      {
        question: 'Is my subtitle file uploaded anywhere?',
        answer: 'No. Everything runs in your browser with JavaScript and never leaves your device.',
      },
    ],
    runtime: {
      noFile: 'No file yet.',
      detectedFormat: 'Detected format: {format} · {count} cues',
      unreadable: 'Could not read that as a subtitle file.',
      addBoth: 'Add both files to merge them.',
      addPrimary: 'Add the primary file.',
      addSecondary: 'Add the secondary file.',
      cueCount: '{count} merged cues → {format}',
      status: '{p} primary ({mp} paired) · {ms}/{s} secondary matched · {u} {ul}',
      keptStandalone: 'kept standalone',
      dropped: 'dropped',
      copied: 'Copied!',
      primaryPrefix: 'Primary: ',
      secondaryPrefix: 'Secondary: ',
      headsUp: 'Heads up:\n• ',
      stagePlaceholder: 'Add both subtitle files to preview how they look on screen',
      stageCounter: 'Cue {i} / {total} · {time}',
    },
  },
  timestamp: {
    title: 'Unix Timestamp Converter & ISO 8601 — ldtiger Tools',
    description:
      'Free Unix timestamp converter in your browser. Auto-detects 10/13/16/19-digit epoch timestamps and ISO 8601 dates across UTC and local timezones.',
    pill: '100% local in browser · Auto-detects sec / ms / μs / ns',
    h1: 'Unix Timestamp Converter',
    dek: 'Convert Unix epoch timestamps to human-readable dates and back instantly. Paste any 10/13/16/19-digit timestamp or ISO 8601 date string.',
    breadcrumbHome: 'Home',
    breadcrumbCategory: 'Dev & Utility',
    breadcrumbCurrent: 'Unix Timestamp Converter',
    modeAria: 'Converter mode',
    liveClockLabel: 'Current Unix Epoch',
    pauseBtn: 'Pause',
    resumeBtn: 'Resume',
    copyBtn: 'Copy',
    copiedBtn: 'Copied!',
    copyMsBtn: 'Copy ms',
    inputLabel: 'Smart Input (Timestamp or Date String)',
    inputPlaceholder: 'e.g. 1733580000, 1733580000123, or 2026-12-07 23:30:00',
    nowBtn: 'Now',
    naiveModeLabel: 'Parse dates without timezone as:',
    naiveLocal: 'Local time',
    naiveUtc: 'UTC',
    tryMsBtn: '13-digit ms',
    tryIsoBtn: 'ISO 8601',
    singleTab: 'Single Converter',
    batchTab: 'Batch Converter',
    timezoneLabel: 'Timezone',
    localZoneOption: 'Browser Local',
    popularZonesGroup: 'Common Timezones',
    allZonesGroup: 'All IANA Timezones',
    primaryHeading: 'Key Results',
    secondaryHeading: 'More Formats & World Clocks',
    selectedZoneRow: 'Selected Timezone',
    metaSummaryFormat: 'Day {day} of year · ISO Week {week}',
    batchSummaryFormat: '{total} lines · {valid} valid',
    batchInputLabel: 'Paste multiple timestamps or dates (one per line)',
    batchPlaceholder: '1733580000\n1733580000123\n2026-12-08 10:00:00\n2026-12-08T02:00:00Z',
    batchSampleBtn: 'Load sample',
    batchClearBtn: 'Clear',
    batchFormatLabel: 'Output format',
    batchFormats: {
      datetime: 'YYYY-MM-DD HH:mm:ss',
      iso: 'ISO 8601 (UTC)',
      seconds: 'Unix (seconds)',
      milliseconds: 'Unix (milliseconds)',
    },
    batchCopyAllBtn: 'Copy all outputs',
    batchExportCsvBtn: 'Download CSV',
    batchColInput: 'Input',
    batchColUnit: 'Detected',
    batchColOutput: 'Converted',
    batchEmptyHint: 'Enter one timestamp or date per line above to see batch results.',
    units: {
      seconds: 'Seconds (10 digits)',
      milliseconds: 'Milliseconds (13 digits)',
      microseconds: 'Microseconds (16 digits)',
      nanoseconds: 'Nanoseconds (19 digits)',
      date: 'Date / ISO String',
      invalid: 'Unrecognized input',
    },
    errors: {
      empty: 'Enter a Unix timestamp or date string to convert.',
      invalid: 'Could not parse input. Try a 10/13-digit Unix timestamp, ISO 8601 string, or YYYY-MM-DD HH:mm:ss.',
      out_of_range: 'Timestamp is outside the valid JavaScript Date range.',
    },
    datePickerHeading: 'Or pick a date & time',
    datePickerHint: 'Syncs directly with the converter above',
    rows: {
      unixSeconds: 'Unix (seconds)',
      unixMilliseconds: 'Unix (milliseconds)',
      unixMicroseconds: 'Unix (microseconds)',
      unixNanoseconds: 'Unix (nanoseconds)',
      isoUtc: 'ISO 8601 (UTC)',
      rfc2822: 'RFC 2822 / HTTP',
      localBrowser: 'Your Local Time',
      utc: 'UTC',
      shanghai: 'Asia/Shanghai (UTC+8)',
      newYork: 'America/New_York',
      london: 'Europe/London',
      tokyo: 'Asia/Tokyo (UTC+9)',
      relative: 'Relative Time',
      meta: 'UTC Calendar Info',
    },
    codeHeading: 'Get Current Unix Timestamp in Code',
    codeSub: 'Copy-ready snippets for common languages and databases.',
    cheatSheetHeading: 'Timestamp Digit Length Cheat Sheet',
    cheatSheetRows: [
      { digits: '10 digits', unit: 'Seconds (s)', example: '1733580000' },
      { digits: '13 digits', unit: 'Milliseconds (ms)', example: '1733580000000' },
      { digits: '16 digits', unit: 'Microseconds (μs)', example: '1733580000000000' },
      { digits: '19 digits', unit: 'Nanoseconds (ns)', example: '1733580000000000000' },
    ],
    geoSummaryHeading: 'What is a Unix Timestamp?',
    geoSummaryBody:
      'A Unix timestamp (also called POSIX time or Epoch time) is the number of seconds elapsed since January 1, 1970 at 00:00:00 UTC, excluding leap seconds. It is timezone-independent, making it the standard way APIs, logs, and databases store instants in time. Modern systems often store 13-digit milliseconds (JavaScript, Java) or 19-digit nanoseconds (Go, Kubernetes).',
    faqHeading: 'Frequently Asked Questions',
    faq: [
      {
        question: 'How do I tell if a timestamp is in seconds or milliseconds?',
        answer:
          'Count the digits: a 10-digit number (around 1.7 billion today) is in seconds, while a 13-digit number is in milliseconds. 16 digits represent microseconds and 19 digits represent nanoseconds. This converter detects the unit automatically as you paste.',
      },
      {
        question: 'Does a Unix timestamp depend on my timezone?',
        answer:
          'No. A Unix timestamp always counts from 1970-01-01T00:00:00Z (UTC). Timezones only affect how the timestamp is formatted into a human-readable date and time.',
      },
      {
        question: 'Is any data sent to a server when I convert timestamps?',
        answer:
          'No. Every calculation runs locally in your browser using the native Date and Intl.DateTimeFormat APIs, so it works instantly and even offline once loaded.',
      },
      {
        question: 'What is the Year 2038 problem?',
        answer:
          'Systems that store Unix seconds in a signed 32-bit integer will overflow at 2,147,483,647 (2038-01-19 03:14:07 UTC). Modern 64-bit systems and JavaScript (IEEE 754 doubles) safely handle dates thousands of years beyond 2038.',
      },
    ],
    relatedHeading: 'More Local Tools',
  },
  xVideo: {
    title: 'X (Twitter) Video Downloader — Save Videos as MP4 Free',
    description:
      'Download videos from X (Twitter) posts as MP4 in every available quality, up to 1080p. Paste a post link, pick a quality, save. Free, no sign-up, public posts only.',
    pill: 'Free · No sign-up · Public posts',
    h1: 'X (Twitter) Video Downloader',
    dek: 'Paste a link to an X (Twitter) post and download its video as an MP4 — every available quality is listed, from a small file for sharing up to full 1080p. Videos in quoted posts and post images are included too.',
    breadcrumbHome: 'Home',
    breadcrumbCategory: 'Video Tools',
    breadcrumbCurrent: 'X Video Downloader',
    inputLabel: 'X (Twitter) post link',
    inputPlaceholder: 'https://x.com/username/status/1234567890',
    resolveBtn: 'Get video',
    resolving: 'Resolving…',
    sampleBtn: 'Try a sample post',
    clearBtn: 'Clear',
    historyLabel: 'Recent:',
    foundFormat: 'Found {videos} video(s) and {photos} image(s). Pick a quality to download — highest first.',
    videoLabel: 'Video',
    imageLabel: 'Image',
    quotedPrefix: 'Quoted post',
    copyBtn: 'Copy direct link',
    copiedBtn: 'Copied ✓',
    openOriginalBtn: 'Open original image',
    downloadBtn: 'Download video',
    downloading: 'Downloading',
    downloadedBtn: 'Downloaded ✓',
    errors: {
      badId: 'That does not look like a post link. Paste the full link, e.g. x.com/username/status/1234567890.',
      noMedia: 'This post has no video or image — or it is private or deleted. Only public posts can be downloaded.',
      apiFailed: 'Resolving failed. The post may be deleted or private, or the lookup service is temporarily unavailable. Wait a moment and try again.',
      downloadFailed: 'In-page download failed, so the download link was opened instead — save the video from that page.',
    },
    privacyNote:
      'How it works: the post ID from your link is sent to the public FxTwitter / vxTwitter lookup services to find the video file, and the video downloads directly from X (video.twimg.com), or via this site as a relay if your network cannot reach X CDN. We do not store your links or the video and no X account or sign-in is needed. Only public posts work. Please download for personal use and respect the original creator’s rights.',
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        question: 'How do I download a video from X (Twitter)?',
        answer: 'Copy the link to the post (Share → Copy link), paste it above, then pick a quality. The MP4 saves straight to your device — no app, no X account, no sign-up.',
      },
      {
        question: 'Which quality should I pick?',
        answer: 'The first button is the highest quality the post offers, up to 1080p, and the estimated file size is shown next to each option. Pick a smaller size if you just want to forward the clip in a chat.',
      },
      {
        question: 'Why does it say the post has no video?',
        answer: 'Only public posts can be resolved. Private accounts, deleted posts, and posts that contain only text will not work. If the video is in a quoted post, it is listed here as well.',
      },
      {
        question: 'Is it OK to download videos from X?',
        answer: 'Downloading for personal, offline viewing is generally fine, but the video still belongs to its creator. Do not re-upload it or use it commercially without permission.',
      },
    ],
    relatedHeading: 'More free tools',
  },
};

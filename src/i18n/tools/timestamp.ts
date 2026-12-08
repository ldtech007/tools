import type { Locale } from '../index.ts';

export interface TimestampCopy {
  title: string;
  description: string;
  pill: string;
  h1: string;
  dek: string;
  breadcrumbHome: string;
  breadcrumbCategory: string;
  breadcrumbCurrent: string;
  liveClockLabel: string;
  pauseBtn: string;
  resumeBtn: string;
  copyBtn: string;
  copiedBtn: string;
  copyMsBtn: string;
  inputLabel: string;
  inputPlaceholder: string;
  nowBtn: string;
  naiveModeLabel: string;
  naiveLocal: string;
  naiveUtc: string;
  tryMsBtn: string;
  tryIsoBtn: string;
  singleTab: string;
  batchTab: string;
  timezoneLabel: string;
  localZoneOption: string;
  popularZonesGroup: string;
  allZonesGroup: string;
  primaryHeading: string;
  secondaryHeading: string;
  selectedZoneRow: string;
  batchInputLabel: string;
  batchPlaceholder: string;
  batchSampleBtn: string;
  batchClearBtn: string;
  batchFormatLabel: string;
  batchFormats: {
    datetime: string;
    iso: string;
    seconds: string;
    milliseconds: string;
  };
  batchCopyAllBtn: string;
  batchExportCsvBtn: string;
  batchColInput: string;
  batchColUnit: string;
  batchColOutput: string;
  batchEmptyHint: string;
  units: {
    seconds: string;
    milliseconds: string;
    microseconds: string;
    nanoseconds: string;
    date: string;
    invalid: string;
  };
  errors: {
    empty: string;
    invalid: string;
    out_of_range: string;
  };
  datePickerHeading: string;
  datePickerHint: string;
  rows: {
    unixSeconds: string;
    unixMilliseconds: string;
    unixMicroseconds: string;
    unixNanoseconds: string;
    isoUtc: string;
    rfc2822: string;
    localBrowser: string;
    utc: string;
    shanghai: string;
    newYork: string;
    london: string;
    tokyo: string;
    relative: string;
    meta: string;
  };
  codeHeading: string;
  codeSub: string;
  cheatSheetHeading: string;
  cheatSheetRows: { digits: string; unit: string; example: string }[];
  geoSummaryHeading: string;
  geoSummaryBody: string;
  faqHeading: string;
  faq: { question: string; answer: string }[];
  relatedHeading: string;
}

export const TIMESTAMP_COPY: Record<Locale, TimestampCopy> = {
  en: {
    title: 'Unix Timestamp Converter (Epoch to Date & ISO 8601) — ldtiger Tools',
    description:
      'Free online Unix timestamp converter running locally in your browser. Auto-detects 10/13/16/19-digit epoch timestamps and ISO 8601 dates across UTC, Asia/Shanghai, New York, and local timezones.',
    pill: '100% local in browser · Auto-detects sec / ms / μs / ns',
    h1: 'Unix Timestamp Converter',
    dek: 'Convert Unix epoch timestamps to human-readable dates and back instantly. Paste any 10/13/16/19-digit timestamp or ISO 8601 date string.',
    breadcrumbHome: 'Home',
    breadcrumbCategory: 'Dev & Utility',
    breadcrumbCurrent: 'Unix Timestamp Converter',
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
  zh: {
    title: 'Unix 时间戳在线转换（秒/毫秒/ISO 8601 多时区）— ldtiger 工具箱',
    description:
      '纯浏览器本地运行的 Unix 时间戳转换工具。自动识别 10 位秒、13 位毫秒、16 位微秒、19 位纳秒与 ISO 8601 日期，实时对照北京时间、UTC、纽约等多时区，附各语言代码速查。',
    pill: '纯浏览器本地计算 · 自动识别 秒 / 毫秒 / 微秒 / 纳秒',
    h1: 'Unix 时间戳转换',
    dek: '一键完成 Unix 时间戳与人类可读日期双向互转。直接粘贴任意 10/13/16/19 位时间戳或 ISO 8601 / 日期字符串即可自动识别。',
    breadcrumbHome: '首页',
    breadcrumbCategory: '开发与效率',
    breadcrumbCurrent: 'Unix 时间戳转换',
    liveClockLabel: '当前 Unix 时间戳',
    pauseBtn: '暂停',
    resumeBtn: '继续',
    copyBtn: '复制',
    copiedBtn: '已复制',
    copyMsBtn: '复制毫秒',
    inputLabel: '智能输入框（时间戳或日期字符串）',
    inputPlaceholder: '例如 1733580000、1733580000123 或 2026-12-07 23:30:00',
    nowBtn: '当前时间',
    naiveModeLabel: '无时区日期按此解析：',
    naiveLocal: '本地时区',
    naiveUtc: 'UTC',
    tryMsBtn: '13位毫秒示例',
    tryIsoBtn: 'ISO 8601 示例',
    singleTab: '单条转换',
    batchTab: '批量转换',
    timezoneLabel: '目标时区',
    localZoneOption: '浏览器本地时区',
    popularZonesGroup: '常用时区',
    allZonesGroup: '全部 IANA 时区',
    primaryHeading: '核心转换结果',
    secondaryHeading: '更多格式与世界时区对照',
    selectedZoneRow: '当前所选时区',
    batchInputLabel: '输入多行时间戳或日期字符串（每行一条）',
    batchPlaceholder: '1733580000\n1733580000123\n2026-12-08 10:00:00\n2026-12-08T02:00:00Z',
    batchSampleBtn: '填入示例',
    batchClearBtn: '清空',
    batchFormatLabel: '输出格式',
    batchFormats: {
      datetime: 'YYYY-MM-DD HH:mm:ss',
      iso: 'ISO 8601 (UTC)',
      seconds: 'Unix 时间戳（秒）',
      milliseconds: 'Unix 时间戳（毫秒）',
    },
    batchCopyAllBtn: '复制全部结果',
    batchExportCsvBtn: '导出 CSV',
    batchColInput: '输入内容',
    batchColUnit: '识别类型',
    batchColOutput: '转换结果',
    batchEmptyHint: '在上方输入多行时间戳或日期，每行一条即可实时批量转换。',
    units: {
      seconds: '秒（10 位）',
      milliseconds: '毫秒（13 位）',
      microseconds: '微秒（16 位）',
      nanoseconds: '纳秒（19 位）',
      date: '日期 / ISO 字符串',
      invalid: '无法识别的格式',
    },
    errors: {
      empty: '请输入时间戳或日期字符串进行转换。',
      invalid: '无法解析输入内容，请尝试输入 10/13 位数字时间戳、ISO 8601 或 YYYY-MM-DD HH:mm:ss。',
      out_of_range: '时间戳超出了浏览器可表示的有效日期范围。',
    },
    datePickerHeading: '或直接选择日期与时间',
    datePickerHint: '修改后自动同步到上方转换结果',
    rows: {
      unixSeconds: 'Unix 时间戳（秒）',
      unixMilliseconds: 'Unix 时间戳（毫秒）',
      unixMicroseconds: 'Unix 时间戳（微秒）',
      unixNanoseconds: 'Unix 时间戳（纳秒）',
      isoUtc: 'ISO 8601（UTC）',
      rfc2822: 'RFC 2822 / HTTP',
      localBrowser: '浏览器本地时间',
      utc: 'UTC 标准时间',
      shanghai: '北京时间 (Asia/Shanghai)',
      newYork: '纽约时间 (America/New_York)',
      london: '伦敦时间 (Europe/London)',
      tokyo: '东京时间 (Asia/Tokyo)',
      relative: '相对当前时间',
      meta: 'UTC 日历信息',
    },
    codeHeading: '常用语言获取当前时间戳',
    codeSub: '可直接复制的后端、前端与数据库常用写法。',
    cheatSheetHeading: '时间戳位数速查表',
    cheatSheetRows: [
      { digits: '10 位数字', unit: '秒 (s)', example: '1733580000' },
      { digits: '13 位数字', unit: '毫秒 (ms)', example: '1733580000000' },
      { digits: '16 位数字', unit: '微秒 (μs)', example: '1733580000000000' },
      { digits: '19 位数字', unit: '纳秒 (ns)', example: '1733580000000000000' },
    ],
    geoSummaryHeading: '什么是 Unix 时间戳？',
    geoSummaryBody:
      'Unix 时间戳（又称 POSIX 时间或 Epoch 时间）指自协调世界时（UTC）1970 年 1 月 1 日 00:00:00 起经过的秒数（不计闰秒）。它与时区无关，因此广泛用于 API 接口、日志和数据库时间存储。JavaScript 和 Java 常用 13 位毫秒级时间戳，Go 和 Kubernetes 等系统常使用 19 位纳秒级时间戳。',
    faqHeading: '常见问题',
    faq: [
      {
        question: '如何快速区分时间戳是秒还是毫秒？',
        answer:
          '直接看数字位数即可：10 位数字是秒（s），13 位是毫秒（ms），16 位是微秒（μs），19 位是纳秒（ns）。粘贴到本工具输入框后会自动识别单位，无需手动切换。',
      },
      {
        question: 'Unix 时间戳会受时区影响吗？',
        answer:
          '不会。同一时刻在全世界任何时区的 Unix 时间戳数值都完全相同（统一以 UTC 1970-01-01 00:00:00 为基准）。时区只影响将其格式化为本地日期时间时的显示结果。',
      },
      {
        question: '转换过程会上传数据到服务器吗？',
        answer:
          '不会。所有解析与时区换算完全在你的浏览器本地通过原生 Date 与 Intl.DateTimeFormat API 完成，页面加载后即使断网也能正常使用。',
      },
      {
        question: '什么是 2038 年问题？',
        answer:
          '使用 32 位有符号整数存储秒级时间戳的系统会在 2,147,483,647（即 UTC 2038-01-19 03:14:07）发生溢出。现代 64 位系统与浏览器均已不存在该限制。',
      },
    ],
    relatedHeading: '更多纯本地工具',
  },
};

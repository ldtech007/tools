import type { Locale } from '../i18n/index.ts';

export type ToolCategoryId = 'subtitles' | 'dev' | 'pdf' | 'image';

export interface CategoryMeta {
  id: ToolCategoryId;
  en: { label: string; shortLabel: string };
  zh: { label: string; shortLabel: string };
}

export interface ToolCopy {
  name: string;
  shortName: string;
  description: string;
  cta: string;
}

export interface ToolEntry {
  id: string;
  slug: string;
  /** Base path without locale prefix, always leading and trailing slash. */
  path: string;
  category: ToolCategoryId;
  status: 'live' | 'planned';
  tags: string[];
  keywords: string[];
  /** Schema.org SoftwareApplication applicationCategory */
  applicationCategory: string;
  en: ToolCopy;
  zh: ToolCopy;
}

export const SITE_URL = 'https://tools.ldtiger.com';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'subtitles',
    en: { label: 'Subtitles & Audio', shortLabel: 'Subtitles' },
    zh: { label: '字幕与音频', shortLabel: '字幕' },
  },
  {
    id: 'dev',
    en: { label: 'Dev & Utility', shortLabel: 'Dev & Utility' },
    zh: { label: '开发与效率', shortLabel: '开发工具' },
  },
  {
    id: 'pdf',
    en: { label: 'PDF Tools', shortLabel: 'PDF' },
    zh: { label: 'PDF 工具', shortLabel: 'PDF' },
  },
  {
    id: 'image',
    en: { label: 'Image & GIF', shortLabel: 'Image & GIF' },
    zh: { label: '图片与 GIF', shortLabel: '图片' },
  },
];

/**
 * Single source of truth for all tools across the site.
 * Drives the homepage grid, category filter, header navigation, Cmd+K search,
 * related tools, footer internal links, and /llms.txt generation.
 */
export const TOOLS: ToolEntry[] = [
  {
    id: 'subtitle-converter',
    slug: 'subtitle-converter',
    path: '/subtitle-converter/',
    category: 'subtitles',
    status: 'live',
    tags: ['SRT', 'VTT', 'ASS'],
    keywords: ['srt', 'vtt', 'ass', 'subtitle', 'convert', 'shift', 'fps', 'sdh', '字幕', '转换', '时间轴'],
    applicationCategory: 'MultimediaApplication',
    en: {
      name: 'Subtitle Converter',
      shortName: 'Subtitle Converter',
      description: 'Convert SRT, VTT, and ASS subtitles, shift timestamps, rescale FPS, and clean SDH tags in your browser.',
      cta: 'Open converter →',
    },
    zh: {
      name: '字幕格式转换',
      shortName: '字幕转换',
      description: '在浏览器本地转换 SRT、VTT、ASS 字幕，支持时间轴偏移、帧率换算与 SDH 清理。',
      cta: '打开转换工具 →',
    },
  },
  {
    id: 'subtitle-split-merge',
    slug: 'subtitle-split-merge',
    path: '/subtitle-split-merge/',
    category: 'subtitles',
    status: 'live',
    tags: ['SRT', 'VTT', 'ASS'],
    keywords: ['split', 'merge', 'subtitle', 'cut', 'join', 'srt', 'vtt', 'ass', '字幕', '拆分', '合并'],
    applicationCategory: 'MultimediaApplication',
    en: {
      name: 'Subtitle Split & Merge',
      shortName: 'Split & Merge',
      description: 'Split a subtitle at any timestamp or cue count, or merge multiple subtitle files into one continuous track.',
      cta: 'Open split & merge →',
    },
    zh: {
      name: '字幕拆分与合并',
      shortName: '拆分合并',
      description: '按时间点或条数拆分字幕文件，或将多段字幕顺序合并为一个连续文件。',
      cta: '打开拆分合并 →',
    },
  },
  {
    id: 'subtitle-bilingual-merge',
    slug: 'subtitle-bilingual-merge',
    path: '/subtitle-bilingual-merge/',
    category: 'subtitles',
    status: 'live',
    tags: ['Bilingual', 'ASS', 'SRT'],
    keywords: ['bilingual', 'dual', 'subtitle', 'merge', 'chinese', 'english', '双语', '字幕', '合并'],
    applicationCategory: 'MultimediaApplication',
    en: {
      name: 'Bilingual Subtitle Merger',
      shortName: 'Bilingual Merge',
      description: 'Combine two language subtitle files cue by cue into one bilingual SRT, VTT, or dual-style ASS file.',
      cta: 'Open bilingual merger →',
    },
    zh: {
      name: '双语字幕合并',
      shortName: '双语合并',
      description: '将两种语言的字幕按时间轴逐条对齐合并为双语 SRT、VTT 或双样式 ASS。',
      cta: '打开双语合并 →',
    },
  },
  {
    id: 'timestamp-converter',
    slug: 'timestamp-converter',
    path: '/timestamp-converter/',
    category: 'dev',
    status: 'live',
    tags: ['Unix', 'Epoch', 'ISO 8601'],
    keywords: ['timestamp', 'unix', 'epoch', 'milliseconds', 'ms', 'iso', 'date', 'time', 'utc', 'timezone', '时间戳', '日期', '毫秒', '时区'],
    applicationCategory: 'DeveloperApplication',
    en: {
      name: 'Unix Timestamp Converter',
      shortName: 'Timestamp',
      description: 'Auto-detect 10/13/16/19-digit Unix timestamps or ISO dates and convert across timezones instantly in your browser.',
      cta: 'Open timestamp tool →',
    },
    zh: {
      name: 'Unix 时间戳转换',
      shortName: '时间戳转换',
      description: '自动识别 10/13/16/19 位时间戳与 ISO 日期，实时对照多时区并附带多语言代码速查。',
      cta: '打开时间戳工具 →',
    },
  },
];

export function getLiveTools(): ToolEntry[] {
  return TOOLS.filter((t) => t.status === 'live');
}

export function getActiveCategories(): CategoryMeta[] {
  const liveCats = new Set(getLiveTools().map((t) => t.category));
  return CATEGORIES.filter((c) => liveCats.has(c.id));
}

export function getToolsByCategory(category: ToolCategoryId): ToolEntry[] {
  return getLiveTools().filter((t) => t.category === category);
}

export function getToolBySlug(slug: string): ToolEntry | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(currentSlug: string, limit = 3): ToolEntry[] {
  const current = getToolBySlug(currentSlug);
  const others = getLiveTools().filter((t) => t.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCat = others.filter((t) => t.category === current.category);
  const diffCat = others.filter((t) => t.category !== current.category);
  return [...sameCat, ...diffCat].slice(0, limit);
}

export interface SearchIndexItem {
  id: string;
  name: string;
  description: string;
  path: string;
  category: ToolCategoryId;
  categoryLabel: string;
  tags: string[];
  searchText: string;
}

export function buildSearchIndex(locale: Locale, localize: (path: string, locale: Locale) => string): SearchIndexItem[] {
  const catMap = new Map(CATEGORIES.map((c) => [c.id, c[locale].label]));
  return getLiveTools().map((t) => {
    const copy = t[locale];
    return {
      id: t.id,
      name: copy.name,
      description: copy.description,
      path: localize(t.path, locale),
      category: t.category,
      categoryLabel: catMap.get(t.category) || t.category,
      tags: t.tags,
      searchText: [
        t.en.name,
        t.en.description,
        t.zh.name,
        t.zh.description,
        ...t.tags,
        ...t.keywords,
      ]
        .join(' ')
        .toLowerCase(),
    };
  });
}

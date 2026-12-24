import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  getLocalizedPath,
  isSupportedLocale,
  type Locale,
  type LocaleMeta,
} from './locales.ts';
import type {
  BilingualCopy,
  LocaleBundle,
  SiteCopy,
  SplitMergeCopy,
  TimestampCopy,
  XVideoCopy,
} from './types.ts';
import { en } from './bundles/en.ts';
import { zh } from './bundles/zh.ts';
import { zhTw } from './bundles/zh-tw.ts';
import { ja } from './bundles/ja.ts';
import { ko } from './bundles/ko.ts';
import { es } from './bundles/es.ts';
import { fr } from './bundles/fr.ts';
import { de } from './bundles/de.ts';
import { pt } from './bundles/pt.ts';
import { ru } from './bundles/ru.ts';
import { ar } from './bundles/ar.ts';
import { vi } from './bundles/vi.ts';

export {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  getLocalizedPath,
  isSupportedLocale,
  type Locale,
  type LocaleMeta,
  type SiteCopy,
  type SplitMergeCopy,
  type BilingualCopy,
  type TimestampCopy,
  type XVideoCopy,
  type LocaleBundle,
};

export const BUNDLES: Record<Locale, LocaleBundle> = {
  en,
  zh,
  'zh-tw': zhTw,
  ja,
  ko,
  es,
  fr,
  de,
  pt,
  ru,
  ar,
  vi,
};

export const COPY: Record<Locale, SiteCopy> = Object.fromEntries(
  SUPPORTED_LOCALES.map((loc) => [loc, BUNDLES[loc].site])
) as Record<Locale, SiteCopy>;

export const SPLIT_MERGE_COPY: Record<Locale, SplitMergeCopy> = Object.fromEntries(
  SUPPORTED_LOCALES.map((loc) => [loc, BUNDLES[loc].splitMerge])
) as Record<Locale, SplitMergeCopy>;

export const BILINGUAL_COPY: Record<Locale, BilingualCopy> = Object.fromEntries(
  SUPPORTED_LOCALES.map((loc) => [loc, BUNDLES[loc].bilingual])
) as Record<Locale, BilingualCopy>;

export const TIMESTAMP_COPY: Record<Locale, TimestampCopy> = Object.fromEntries(
  SUPPORTED_LOCALES.map((loc) => [loc, BUNDLES[loc].timestamp])
) as Record<Locale, TimestampCopy>;

export const X_VIDEO_COPY: Record<Locale, XVideoCopy> = Object.fromEntries(
  SUPPORTED_LOCALES.map((loc) => [loc, BUNDLES[loc].xVideo])
) as Record<Locale, XVideoCopy>;

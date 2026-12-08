export const SUPPORTED_LOCALES = [
  'en',
  'zh',
  'zh-tw',
  'ja',
  'ko',
  'es',
  'fr',
  'de',
  'pt',
  'ru',
  'ar',
  'vi',
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleMeta {
  code: Locale;
  nativeName: string;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  intlLocale: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    nativeName: 'English',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    intlLocale: 'en-US',
    dir: 'ltr',
  },
  zh: {
    code: 'zh',
    nativeName: '简体中文',
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    ogLocale: 'zh_CN',
    intlLocale: 'zh-CN',
    dir: 'ltr',
  },
  'zh-tw': {
    code: 'zh-tw',
    nativeName: '繁體中文',
    htmlLang: 'zh-TW',
    hreflang: 'zh-TW',
    ogLocale: 'zh_TW',
    intlLocale: 'zh-TW',
    dir: 'ltr',
  },
  ja: {
    code: 'ja',
    nativeName: '日本語',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    intlLocale: 'ja-JP',
    dir: 'ltr',
  },
  ko: {
    code: 'ko',
    nativeName: '한국어',
    htmlLang: 'ko',
    hreflang: 'ko',
    ogLocale: 'ko_KR',
    intlLocale: 'ko-KR',
    dir: 'ltr',
  },
  es: {
    code: 'es',
    nativeName: 'Español',
    htmlLang: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    intlLocale: 'es-ES',
    dir: 'ltr',
  },
  fr: {
    code: 'fr',
    nativeName: 'Français',
    htmlLang: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    intlLocale: 'fr-FR',
    dir: 'ltr',
  },
  de: {
    code: 'de',
    nativeName: 'Deutsch',
    htmlLang: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
    intlLocale: 'de-DE',
    dir: 'ltr',
  },
  pt: {
    code: 'pt',
    nativeName: 'Português',
    htmlLang: 'pt-BR',
    hreflang: 'pt',
    ogLocale: 'pt_BR',
    intlLocale: 'pt-BR',
    dir: 'ltr',
  },
  ru: {
    code: 'ru',
    nativeName: 'Русский',
    htmlLang: 'ru',
    hreflang: 'ru',
    ogLocale: 'ru_RU',
    intlLocale: 'ru-RU',
    dir: 'ltr',
  },
  ar: {
    code: 'ar',
    nativeName: 'العربية',
    htmlLang: 'ar',
    hreflang: 'ar',
    ogLocale: 'ar_AR',
    intlLocale: 'ar',
    dir: 'rtl',
  },
  vi: {
    code: 'vi',
    nativeName: 'Tiếng Việt',
    htmlLang: 'vi',
    hreflang: 'vi',
    ogLocale: 'vi_VN',
    intlLocale: 'vi-VN',
    dir: 'ltr',
  },
};

export function isSupportedLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/**
 * Normalize a route path (always leading and trailing slash, e.g. '/' or '/subtitle-converter/')
 * and return the path for the requested locale.
 */
export function getLocalizedPath(basePath: string, locale: Locale): string {
  const normalized = basePath === '/' ? '/' : `/${basePath.replace(/^\/|\/$/g, '')}/`;
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  return normalized === '/' ? `/${locale}/` : `/${locale}${normalized}`;
}

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://tools.ldtiger.com';

// Static output, no adapter: Cloudflare Pages serves the built dist/ directly.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          zh: 'zh-CN',
          'zh-tw': 'zh-TW',
          ja: 'ja-JP',
          ko: 'ko-KR',
          es: 'es-ES',
          fr: 'fr-FR',
          de: 'de-DE',
          pt: 'pt-BR',
          ru: 'ru-RU',
          ar: 'ar',
          vi: 'vi-VN',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'zh-tw', 'ja', 'ko', 'es', 'fr', 'de', 'pt', 'ru', 'ar', 'vi'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});

import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BUNDLES,
  LOCALE_META,
  SUPPORTED_LOCALES,
  getLocalizedPath,
} from '../src/i18n/index.ts';
import { CATEGORIES, TOOLS, buildSearchIndex } from '../src/data/tools.ts';
import { parseSubtitles } from '../src/lib/subtitles.ts';
import { formatRelativeTime } from '../src/lib/timestamp.ts';

test('all supported locales have complete metadata and non-empty copy bundles', () => {
  assert.equal(SUPPORTED_LOCALES.length, 12);
  for (const loc of SUPPORTED_LOCALES) {
    const meta = LOCALE_META[loc];
    assert.ok(meta.nativeName.length > 0, `Missing nativeName for ${loc}`);
    assert.ok(meta.htmlLang.length > 0, `Missing htmlLang for ${loc}`);

    const b = BUNDLES[loc];
    assert.ok(b.site.home.h1.length > 0, `Missing home.h1 for ${loc}`);
    assert.ok(b.site.converter.h1.length > 0, `Missing converter.h1 for ${loc}`);
    assert.ok(b.splitMerge.h1.length > 0, `Missing splitMerge.h1 for ${loc}`);
    assert.ok(b.bilingual.h1.length > 0, `Missing bilingual.h1 for ${loc}`);
    assert.ok(b.timestamp.h1.length > 0, `Missing timestamp.h1 for ${loc}`);
    assert.ok(b.xVideo.h1.length > 0, `Missing xVideo.h1 for ${loc}`);
    assert.equal(b.xVideo.faq.length, 4, `xVideo.faq should have 4 entries for ${loc}`);
  }
});

test('tools, categories, search index, and lib formatters work for every locale', () => {
  for (const loc of SUPPORTED_LOCALES) {
    for (const cat of CATEGORIES) {
      assert.ok(cat.copy[loc].label.length > 0, `Missing category label for ${cat.id} (${loc})`);
    }
    for (const tool of TOOLS) {
      assert.ok(tool.copy[loc].name.length > 0, `Missing tool name for ${tool.id} (${loc})`);
    }
    const index = buildSearchIndex(loc, getLocalizedPath);
    assert.equal(index.length, TOOLS.length);

    const parsed = parseSubtitles('not a subtitle', 'bad.txt', loc);
    assert.equal(parsed.cues.length, 0);
    assert.ok(parsed.warnings.length > 0);

    const relNow = formatRelativeTime(1000, 1000, loc);
    assert.ok(relNow.length > 0);
  }
});

test('getLocalizedPath prefixes non-default locales and keeps en at root', () => {
  assert.equal(getLocalizedPath('/', 'en'), '/');
  assert.equal(getLocalizedPath('/subtitle-converter/', 'en'), '/subtitle-converter/');
  assert.equal(getLocalizedPath('/', 'zh-tw'), '/zh-tw/');
  assert.equal(getLocalizedPath('/timestamp-converter/', 'ja'), '/ja/timestamp-converter/');
  assert.equal(getLocalizedPath('/subtitle-split-merge/', 'ar'), '/ar/subtitle-split-merge/');
});

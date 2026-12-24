import type { APIRoute } from 'astro';
import { SITE_URL, getActiveCategories, getToolsByCategory } from '../data/tools.ts';
import { LOCALE_META, SUPPORTED_LOCALES, getLocalizedPath } from '../i18n/index.ts';

export const prerender = true;

export const GET: APIRoute = () => {
  const langSummary = SUPPORTED_LOCALES.map(
    (loc) => `${LOCALE_META[loc].nativeName} (\`${getLocalizedPath('/', loc)}\`)`
  ).join(', ');

  const lines: string[] = [
    '# ldtiger Tools',
    '',
    '> Free, fast, privacy-first online tools at https://tools.ldtiger.com. File tools run 100% locally in the browser—your files are never uploaded to any server. The X video downloader is the exception: it sends the post ID to public FxTwitter/vxTwitter lookup services and downloads the video directly from X.',
    '',
    '## Key Properties',
    '- Execution: file tools are 100% client-side (browser memory only, work offline after load); the X video downloader queries public lookup APIs by post ID and fetches the video from video.twimg.com',
    '- Cost: Free, no sign-up, no daily usage limits',
    `- Languages (${SUPPORTED_LOCALES.length}): ${langSummary}`,
    '',
  ];

  for (const cat of getActiveCategories()) {
    lines.push(`## ${cat.copy.en.label}`);
    for (const tool of getToolsByCategory(cat.id)) {
      const enUrl = `${SITE_URL}${getLocalizedPath(tool.path, 'en')}`;
      const zhUrl = `${SITE_URL}${getLocalizedPath(tool.path, 'zh')}`;
      lines.push(
        `- [${tool.copy.en.name}](${enUrl}): ${tool.copy.en.description} (Tags: ${tool.tags.join(', ')}; 中文版: ${zhUrl})`
      );
    }
    lines.push('');
  }

  lines.push('## Sitemap');
  lines.push(`- ${SITE_URL}/sitemap-index.xml`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

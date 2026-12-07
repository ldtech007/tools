import type { APIRoute } from 'astro';
import { SITE_URL, getActiveCategories, getToolsByCategory } from '../data/tools.ts';
import { getLocalizedPath } from '../i18n/index.ts';

export const prerender = true;

export const GET: APIRoute = () => {
  const lines: string[] = [
    '# ldtiger Tools',
    '',
    '> Free, fast, privacy-first online tools at https://tools.ldtiger.com. Every tool runs 100% locally in the browser—files and inputs are never uploaded to any server.',
    '',
    '## Key Properties',
    '- Execution: 100% client-side (browser memory only, works offline after load)',
    '- Cost: Free, no sign-up, no daily usage limits',
    '- Languages: English (`/`) and Simplified Chinese (`/zh/`)',
    '',
  ];

  for (const cat of getActiveCategories()) {
    lines.push(`## ${cat.en.label}`);
    for (const tool of getToolsByCategory(cat.id)) {
      const enUrl = `${SITE_URL}${getLocalizedPath(tool.path, 'en')}`;
      const zhUrl = `${SITE_URL}${getLocalizedPath(tool.path, 'zh')}`;
      lines.push(
        `- [${tool.en.name}](${enUrl}): ${tool.en.description} (Tags: ${tool.tags.join(', ')}; 中文版: ${zhUrl})`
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

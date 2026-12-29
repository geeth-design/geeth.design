// Writes what search engines, feed readers and AI assistants read: robots.txt, sitemap.xml, blog/feed.xml, llms.txt and
// llms-full.txt. npm run build does this after the pages are made, from the same data as the pages.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { AUTHOR, POSTS } from '../src/app/blog/posts.ts';
import { COMPANY, SITE, SITES, STUDIO } from '../src/app/company.ts';
import { COMING, GROUPS } from '../src/app/pages/feature-list.ts';

const site = join(import.meta.dirname, '..', 'dist', 'website', 'browser');
const write = (file: string, text: string) => writeFileSync(join(site, file), text);
const xml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const newest = POSTS.map((post) => post.date).sort().at(-1)!;

/** Every page of the website, in the order of reading. */
const PAGES = ['', 'features/', 'company/', 'blog/', ...POSTS.map((post) => `blog/${post.slug}/`)];

/** Search engines and AI assistants that are welcome by name, besides everyone else. */
const CRAWLERS = [
  'Googlebot', 'Bingbot', 'Applebot', 'Applebot-Extended', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'CCBot', 'Amazonbot',
  'meta-externalagent', 'DuckAssistBot', 'MistralAI-User', 'YouBot',
];
write('robots.txt', [...CRAWLERS, '*'].map((agent) => `User-agent: ${agent}\nAllow: /\n`).join('\n') + `\nSitemap: ${SITE}/sitemap.xml\n`);

const changed = (path: string) => POSTS.find((post) => path === `blog/${post.slug}/`)?.date ?? newest;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((path) => `  <url><loc>${SITE}/${path}</loc><lastmod>${changed(path)}</lastmod></url>`).join('\n')}
</urlset>
`);

const rfc822 = (date: string) => new Date(`${date}T12:00:00Z`).toUTCString();
mkdirSync(join(site, 'blog'), { recursive: true });
write('blog/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Geeth Design blog</title>
    <link>${SITE}/blog/</link>
    <atom:link href="${SITE}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <description>Notes from the Geeth Design studio.</description>
    <language>en-us</language>
    <copyright>Copyright 2026 ${COMPANY.name}</copyright>
    <lastBuildDate>${rfc822(newest)}</lastBuildDate>
${POSTS.map((post) => `    <item>
      <title>${xml(post.title)}</title>
      <link>${SITE}/blog/${post.slug}/</link>
      <guid isPermaLink="true">${SITE}/blog/${post.slug}/</guid>
      <pubDate>${rfc822(post.date)}</pubDate>
      <category>${xml(post.tags[0]!)}</category>
      <description>${xml(post.description)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`);

const contact = `${COMPANY.legalName} (${COMPANY.name}), founded ${COMPANY.founded}. ${COMPANY.street}, ${COMPANY.city}, ${COMPANY.region} ${COMPANY.postalCode}, ${COMPANY.countryName}. ${COMPANY.email}, ${COMPANY.phone}.`;

// llmstxt.org: a title, a short summary, some text, then lists of links.
write('llms.txt', `# Geeth Design

> A design studio in the browser: one canvas for art, business print, documents and presentations, websites and live apps, team boards, drawings, architecture and CAD with 3D, and video, audio and images. Games and a kids zone are early. Made by ${COMPANY.name}.

The studio is at ${STUDIO}. New: video, audio and images projects, and drone shots (155 automatic camera moves around a house plan in 3D, rendered to MP4). Not in the studio yet: ${COMING.map((one) => one.name).join(', ')}.

Company: ${contact}

## Pages

- [Home](${SITE}/): what the studio is and what it makes
- [Features](${SITE}/features/): every feature, in ${GROUPS.length} parts
- [Company](${SITE}/company/): who makes it, address and contact
- [Blog](${SITE}/blog/): all posts

## Blog posts

${POSTS.map((post) => `- [${post.title}](${SITE}/blog/${post.slug}/): ${post.description}`).join('\n')}

## The company's websites

${SITES.filter((one) => !one.here).map((one) => `- [${one.name}](${one.url}): ${one.says}`).join('\n')}

## Optional

- [The full text of this website](${SITE}/llms-full.txt)
- [RSS feed](${SITE}/blog/feed.xml)
`);

/** The words of a page made ahead, as Markdown: the drawings and the controls left out. */
function markdown(path: string): string {
  const html = readFileSync(join(site, path, 'index.html'), 'utf8');
  return /<main[^>]*>([\s\S]*)<\/main>/.exec(html)![1]!
    .replace(/<(svg|canvas|figure|script|style|nav)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<p [^>]*class="(hud|cue)"[\s\S]*?<\/p>/g, '')
    .replace(/\s+/g, ' ')
    .replace(/<h([1-3])[^>]*>/g, (_, level: string) => `\n\n##${'#'.repeat(Number(level) - 1)} `)
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<\/b>\s*<span/g, ': </b><span')
    .replace(/<\/(p|h1|h2|h3|ul|ol|header|section|article|div|address|dd)>|<br[^>]*>/g, '\n')
    .replace(/<\/(a|span|b|dt)>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&nbsp;', ' ').replaceAll('&amp;', '&')
    .split('\n').map((line) => line.replace(/ +/g, ' ').trim()).filter((line) => line !== '-').join('\n')
    .replace(/\n{3,}/g, '\n\n').trim();
}

const whole = (one: (typeof POSTS)[number]) => `## ${one.title}

${SITE}/blog/${one.slug}/
By ${AUTHOR}, ${one.date}

${one.description}

${one.body.map((block) => ('h' in block ? `### ${block.h}` : 'p' in block ? block.p : block.list.map((line) => `- ${line}`).join('\n'))).join('\n\n')}`;

write('llms-full.txt', [
  `# Geeth Design: the full text of ${SITE}/\n\nStudio: ${STUDIO}\nCompany: ${contact}`,
  ...['', 'features/', 'company/'].map((path) => `---\n\nPage: ${SITE}/${path}\n\n${markdown(path)}`),
  ...POSTS.map((one) => `---\n\n${whole(one)}`),
].join('\n\n') + '\n');
console.log(`robots.txt, sitemap.xml (${PAGES.length} pages), blog/feed.xml (${POSTS.length} posts), llms.txt, llms-full.txt`);

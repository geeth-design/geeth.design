// Looks at the finished website the way GitHub Pages serves it: npm run build && npm test

import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { POSTS } from '../src/app/blog/posts.ts';
import { COMPANY, SITES, STUDIO } from '../src/app/company.ts';
import { COMING, GROUPS, WORKSPACES } from '../src/app/pages/feature-list.ts';
import { PATHS } from '../src/app/parts/icons.ts';

const site = join(import.meta.dirname, '..', 'dist', 'website', 'browser');
// The folder the website will be in, such as / or /geeth.design/. tools/online.ts sets it.
const base = /<base href="([^"]+)"/.exec(readFileSync(join(site, 'index.html'), 'utf8'))![1]!;
const pages = readdirSync(site, { recursive: true, encoding: 'utf8' })
  .filter((file) => /(^|[\\/])index\.html$/.test(file) && !file.startsWith('404'))
  .map((file) => file.replaceAll('\\', '/').replace(/\/?index\.html$/, ''));
const read = (page: string) => readFileSync(join(site, page, 'index.html'), 'utf8');

test('every page is made ahead, with its own title and description', () => {
  assert.deepEqual(pages.sort(), ['', 'blog', ...POSTS.map((post) => `blog/${post.slug}`), 'company', 'features'].sort());
  assert.ok(existsSync(join(site, '404', 'index.html')) || existsSync(join(site, '404.html')), 'the page for a wrong address');
  const titles = new Set<string>();
  for (const page of pages) {
    const html = read(page);
    const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
    assert.ok(title && title.includes('Geeth Design'), `${page || 'home'} has a title`);
    titles.add(title);
    assert.match(html, /<meta name="description" content="[^"]{40,}"/, `${page || 'home'} has a description`);
    assert.match(html, /<gd-root[^>]*>[\s\S]*<h1/, `${page || 'home'} has its text in the page, not only in its code`);
  }
  assert.equal(titles.size, pages.length, 'no two pages share a title');
});

test('every link inside of the website leads somewhere', () => {
  let count = 0;
  for (const page of pages) {
    for (const [, address] of read(page).matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      if (/^(https:|mailto:|tel:)/.test(address!)) continue;
      const { pathname, hash } = new URL(address!, `http://x${base}`);
      assert.ok(pathname.startsWith(base) || pathname + '/' === base, `${page} links to ${address}`);
      const file = join(site, pathname.slice(base.length));
      const target = existsSync(file) && statSync(file).isFile() ? file : join(file, 'index.html');
      assert.ok(existsSync(target), `${page} links to ${address}`);
      if (hash) assert.ok(readFileSync(target, 'utf8').includes(`id="${hash.slice(1)}"`), `${page} links to ${address}`);
      count++;
    }
  }
  assert.ok(count > 30, `only ${count} links`);
});

test('the links out of the website go only to the studio and the company’s own websites', () => {
  const sisters = SITES.filter((one) => !one.here).map((one) => one.url);
  for (const page of pages) {
    for (const [, address] of read(page).matchAll(/<a [^>]*?href="(https?:[^"]+)"/g)) {
      assert.ok(address!.startsWith(STUDIO) || sisters.includes(address!), `${page} links to ${address}`);
    }
  }
});

const ESCAPE = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

test('search engines and link cards find what they need', () => {
  const site_ = /<link rel="canonical" href="([^"]+)"/.exec(read(''))?.[1];
  assert.ok(site_ && /^https:\/\//.test(site_), 'the home page has its one address');
  const root = site_!.replace(/\/$/, '');
  for (const page of pages) {
    const html = read(page);
    const name = page || 'home';
    assert.ok(html.includes(`<link rel="canonical" href="${root}/${page ? page + '/' : ''}"`), `${name} has its own address`);
    for (const tag of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type', 'og:site_name']) {
      assert.match(html, new RegExp(`<meta property="${tag}" content="[^"]+"`), `${name}: ${tag}`);
    }
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/, `${name}: twitter:card`);
    assert.match(html, /<meta name="robots" content="index, follow/, `${name} may be found`);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, `${name} has one main heading`);
    const data = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1];
    assert.ok(data, `${name} has structured data`);
    assert.equal((html.match(/application\/ld\+json/g) ?? []).length, 1, `${name} has it once`);
    const graph = JSON.parse(data!)['@graph'] as Record<string, any>[];
    const types = graph.map((one) => String(one['@type']));
    for (const type of ['Organization', 'WebSite', 'WebApplication,SoftwareApplication']) assert.ok(types.includes(type), `${name}: ${type}`);
    assert.equal(graph[0]!['address'].streetAddress, COMPANY.street);
    assert.equal(types.includes('BreadcrumbList'), page !== '', `${name}: breadcrumbs`);
    assert.equal(types.includes('BlogPosting'), page.startsWith('blog/'), `${name}: BlogPosting`);
  }
  assert.match(read('404'), /<meta name="robots" content="noindex/, 'the 404 page is not to be found');
  const sitemap = readFileSync(join(site, 'sitemap.xml'), 'utf8');
  for (const page of pages) assert.ok(sitemap.includes(`<loc>${root}/${page ? page + '/' : ''}</loc>`), `the sitemap has ${page || 'home'}`);
  assert.ok(readFileSync(join(site, 'robots.txt'), 'utf8').includes(`Sitemap: ${root}/sitemap.xml`));
  for (const file of ['og.png', 'icon-32.png', 'icon-180.png', 'icon-512.png']) assert.ok(existsSync(join(site, file)), file);
  const og = readFileSync(join(site, 'og.png'));
  assert.deepEqual([og.readUInt32BE(16), og.readUInt32BE(20)], [1200, 630], 'the link card picture is 1200 × 630');
});

test('the home page shows every workspace, and says what is still coming', () => {
  const html = read('');
  for (const workspace of WORKSPACES) {
    assert.ok(html.includes(ESCAPE(workspace.name)), workspace.name);
    assert.ok(GROUPS.some((group) => group.id === workspace.group), `${workspace.name} leads to a part of the features page`);
    assert.ok(PATHS[workspace.icon], `there is a drawing for ${workspace.icon}`);
  }
  for (const next of COMING) assert.ok(html.includes(ESCAPE(next.name)), next.name);
  assert.ok(/Coming next/.test(html) && /not in the studio yet/.test(html), 'what is coming is said to be coming');
});

test('the features page shows every feature, and each part has its own drawing', () => {
  const html = read('features');
  const ids = GROUPS.map((group) => group.id);
  assert.equal(new Set(ids).size, ids.length, 'no two parts share an id');
  for (const group of GROUPS) {
    assert.ok(PATHS[group.icon], `there is a drawing for ${group.icon}`);
    assert.ok(html.includes(`id="${group.id}"`), group.id);
    assert.ok(group.items.length > 0, `${group.id} has features`);
    for (const item of group.items) {
      assert.ok(html.includes(ESCAPE(item.name)), `${group.id}: ${item.name}`);
    }
  }
  for (const next of COMING) assert.ok(html.includes(ESCAPE(next.name)), next.name);
  const count = GROUPS.reduce((sum, group) => sum + group.items.length, 0);
  assert.ok(html.includes(`${count} features`), `the page says how many: ${count}`);
});

const file = (name: string) => readFileSync(join(site, name), 'utf8');
const address = () => /<meta name="site-address" content="([^"]+)\/"/.exec(read(''))![1]!;

test('every post is its own page, and is in the sitemap, the feed and the files for AI assistants', () => {
  const root = address();
  const [sitemap, feed, short, full] = ['sitemap.xml', 'blog/feed.xml', 'llms.txt', 'llms-full.txt'].map(file);
  assert.ok(POSTS.length >= 4 && POSTS.length <= 6);
  for (const post of POSTS) {
    const url = `${root}/blog/${post.slug}/`;
    const html = read(`blog/${post.slug}`);
    assert.ok(html.includes(ESCAPE(post.title)) && html.includes('min read') && html.includes('Geeth LLC'), post.slug);
    assert.match(post.date, /^2026-12-\d\d$/);
    assert.ok(sitemap!.includes(`<loc>${url}</loc>`), `sitemap: ${post.slug}`);
    assert.ok(feed!.includes(`<link>${url}</link>`), `feed: ${post.slug}`);
    assert.ok(short!.includes(`](${url})`), `llms.txt: ${post.slug}`);
    for (const block of post.body) if ('p' in block) assert.ok(full!.includes(block.p), `llms-full.txt: ${post.slug}`);
  }
  assert.match(feed!, /^<\?xml[^>]*\?>\s*<rss version="2\.0"/);
  assert.equal((feed!.match(/<item>/g) ?? []).length, POSTS.length);
  assert.match(short!, /^# Geeth Design\n\n> /, 'llms.txt as llmstxt.org has it');
  for (const group of GROUPS) assert.ok(full!.includes(group.name), `llms-full.txt: ${group.name}`);
  assert.ok(full!.includes(COMPANY.street) && !/<[a-z/]/i.test(full!), 'llms-full.txt is plain Markdown');
  assert.match(read(''), /<link rel="alternate" type="application\/rss\+xml"[^>]*href="blog\/feed\.xml"/);
});

test('robots.txt welcomes the search engines and AI assistants by name', () => {
  const robots = file('robots.txt');
  for (const agent of ['Googlebot', 'Bingbot', 'Applebot', 'Applebot-Extended', 'Google-Extended', 'GPTBot', 'OAI-SearchBot',
    'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'CCBot', 'Amazonbot',
    'meta-externalagent', 'DuckAssistBot', 'MistralAI-User', 'YouBot', '*']) {
    assert.ok(robots.includes(`User-agent: ${agent}\nAllow: /\n`), agent);
  }
  assert.ok(!robots.includes('Disallow'));
});

test('the company is named, with its address, on every page', () => {
  for (const page of pages) {
    const html = read(page);
    for (const wanted of [COMPANY.legalName, COMPANY.street, COMPANY.email, ...SITES.filter((one) => !one.here).map((one) => one.url)]) {
      assert.ok(html.includes(wanted), `${page || 'home'}: ${wanted}`);
    }
  }
});

test('the mark is there, small and on its own', () => {
  for (const file of ['favicon.svg', 'logo.svg']) {
    const svg = readFileSync(join(site, file), 'utf8');
    assert.match(svg, /^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, file);
    assert.ok(!/<script|href="http|<image/.test(svg), `${file} loads nothing`);
    assert.ok(svg.length < 4000, `${file} is small`);
  }
});

test('the licences of others come with the website', () => {
  const text = readFileSync(join(site, 'licences.txt'), 'utf8');
  for (const wanted of ['Geeth LLC', 'proprietary', 'SIL OPEN FONT LICENSE', '@angular/core', 'rxjs']) assert.ok(text.includes(wanted), wanted);
});

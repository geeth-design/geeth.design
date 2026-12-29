// Looks at the finished website the way GitHub Pages serves it: npm run build && npm test

import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { GROUPS } from '../src/app/pages/feature-list.ts';
import { PATHS } from '../src/app/parts/icons.ts';

const site = join(import.meta.dirname, '..', 'dist', 'website', 'browser');
// The folder the website will be in, such as / or /geeth.design/. tools/online.ts sets it.
const base = /<base href="([^"]+)"/.exec(readFileSync(join(site, 'index.html'), 'utf8'))![1]!;
const pages = readdirSync(site, { recursive: true, encoding: 'utf8' })
  .filter((file) => /(^|[\\/])index\.html$/.test(file) && !file.startsWith('404'))
  .map((file) => file.replaceAll('\\', '/').replace(/\/?index\.html$/, ''));
const read = (page: string) => readFileSync(join(site, page, 'index.html'), 'utf8');

test('every page is made ahead, with its own title and description', () => {
  assert.deepEqual(pages.sort(), ['', 'features']);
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
      if (/^(https:|mailto:)/.test(address!)) continue;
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

test('the links out of the website go only to the studio', () => {
  for (const page of pages) {
    for (const [, address] of read(page).matchAll(/<a [^>]*?href="(https:[^"]+)"/g)) {
      assert.ok(address!.startsWith('https://studio.geeth.design'), `${page} links to ${address}`);
    }
  }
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
      const name = item.name.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
      assert.ok(html.includes(name), `${group.id}: ${item.name}`);
    }
  }
  const count = GROUPS.reduce((sum, group) => sum + group.items.length, 0);
  assert.ok(html.includes(`${count} features`), `the page says how many: ${count}`);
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

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync('dist' + path, 'utf8');
const sitemap = read('/sitemap-0.xml');
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
  .filter(p => /^\/(blog|resources)\//.test(p));

test('resource routes and blog index', () => {
  assert.ok(pages.includes('/resources/') && pages.includes('/blog/'));
  assert.ok(pages.length >= 7);
});

for (const path of pages) test(path, () => {
  const html = read(path + 'index.html');
  assert.equal(html.match(/<h1\b/g)?.length,1);
  for (const [,tag] of html.matchAll(/<script([^>]*)>/g)) {
    assert.match(tag,/application\/ld\+json|src="\//);
  }
  for (const [,link] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
    const url = new URL(link,'https://signalridgeit.com');
    const file = url.pathname + (url.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync('dist' + file), link);
    if (url.hash) assert.ok(read(file).includes('id="' + url.hash.slice(1) + '"'),link);
  }
  if (path.startsWith('/blog/') && path !== '/blog/') {
    assert.ok(read('/blog/index.html').includes('href="' + path + '"'));
    assert.ok(html.includes('"BlogPosting"'));
  }
  if (path.startsWith('/resources/') && path !== '/resources/') {
    assert.ok(read('/resources/index.html').includes('href="' + path + '"'));
    assert.ok(html.includes('src="/print-checklist.js"'));
    assert.ok(html.includes('type="checkbox"'));
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const page = readFileSync('index.html','utf8');
test('one visible H1 and three consolidated service offers', () => {
  assert.equal((page.match(/<h1[ >]/g)||[]).length,1);
  assert.equal((page.match(/class="offer"/g)||[]).length,3);
  assert.ok(!page.includes('id="problems"'));
  assert.ok(!page.includes('id="workflow-example"'));
  assert.ok(!page.includes('class="problem-strip"'));
  assert.ok(!page.includes('class="problem-map"'));
});
test('behind-the-work roster is removed and no interval loop exists', () => {
  assert.ok(!page.includes('class="behind-preview"'));
  assert.ok(!page.includes('Behind the work'));
  assert.ok(!page.includes('Hermes team / Grok team'));
  assert.ok(!page.includes('class="agent-row"'));
  assert.ok(!page.includes('setInterval'));
});
test('responsive portrait and skyline images preserve aspect ratio', () => {
  const portraitRule = page.match(/\.founder-portrait\{[^}]+\}/)?.[0];
  assert.ok(portraitRule?.includes('height:auto'));
  assert.ok(portraitRule?.includes('aspect-ratio:1/1'));
  const skylineRule = page.match(/\.hero-proof \.mpls-photo\{[^}]+\}/)?.[0];
  assert.ok(skylineRule?.includes('height:auto'));
  assert.ok(skylineRule?.includes('aspect-ratio:16/9'));
});
test('Ops replaces Prep with an accurate public demo capture', () => {
  const hero = page.match(/<section class="hero">[\s\S]*?<\/section>/)[0];
  assert.ok(!page.includes('prep.hutchgroupllc.com'));
  assert.ok(hero.includes('Stop losing good customers'));
  assert.ok(hero.includes('slow follow-up.'));
  assert.ok(hero.includes('Shannon Hutcheson'));
  assert.ok(hero.includes('Minneapolis'));
  assert.ok(hero.includes('Twin Cities small businesses'));
  const proof = page.match(/<section class="proof-product"[\s\S]*?<\/section>/)[0];
  assert.ok(proof.includes('https://ops.hutchgroupllc.com/'));
  assert.ok(proof.includes('/assets/ops-command-center.png'));
  assert.ok(proof.includes('Changes reset on refresh'));
});
test('business proof is clearly a demonstration and CTA is consistent', () => {
  assert.ok(page.includes('Interactive discovery demo · sample data'));
  assert.ok(page.includes('not a measured customer outcome'));
  const links = [...page.matchAll(/<a[^>]+href="\/opportunity-review\/"[^>]*>([^<]+)<\/a>/g)];
  assert.ok(links.length>=3);
  assert.ok(links.every(link=>link[1]==='Request a free 15-minute review'));
});

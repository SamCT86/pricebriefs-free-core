import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = p => fs.readFileSync(new URL(p, root), 'utf8');

test('THE HIDDEN COST: 28s cinematic experience wired with 6 scenes, permanent CTAs and preserved video', () => {
  const home = read('index.html');
  assert.match(home, /id="hidden-cost-experience"/);
  assert.match(home, /pb-hidden-cost\.css\?v=20261130-hc28/);
  assert.match(home, /pb-hidden-cost\.mjs\?v=20261130-hc28/);
  assert.equal((home.match(/data-scene="\d"/g) || []).length, 6);
  assert.match(home, /Check your own products for free/);
  assert.match(home, /Explore a sample audit/);
  assert.match(home, /id="pb-v8-video"/);
});

test('THE HIDDEN COST: zero network/storage, 28000ms timeline, manual pause memory & reduced motion', () => {
  const js = read('assets/pb-hidden-cost.mjs');
  const css = read('assets/pb-hidden-cost.css');
  assert.match(js, /const DURATION_MS = 28000/);
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /userPaused/);
  assert.doesNotMatch(js, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage/);
  assert.ok((Buffer.byteLength(js) + Buffer.byteLength(css)) < 35000, 'Asset weight stays far under 100 KB');
});
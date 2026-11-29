import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = p => fs.readFileSync(new URL(p, root), 'utf8');
const ALL_15 = [
  'index.html','product/index.html','how-it-works/index.html','app/index.html',
  'pricing/index.html','request/index.html','agency/index.html','sample-brief/index.html',
  'trust/index.html','guides/price-mismatch/index.html','guides/price-match-checklist/index.html',
  'privacy/index.html','terms/index.html','thanks/index.html','404.html'
];

test('PB 2.0: all 15 HTML routes load pb-commerce-20.css, unified #F7F5EE theme-color and preserve strict CSP', () => {
  const hdr = read('_headers');
  assert.match(hdr, /connect-src 'none'/);
  assert.match(hdr, /form-action 'none'/);
  assert.match(hdr, /script-src 'self'/);
  for (const p of ALL_15) {
    const h = read(p);
    assert.equal((h.match(/pb-commerce-20\.css\?v=20261129-pb20p2/g) || []).length, 1, p);
    assert.match(h, /<meta name="theme-color" content="#F7F5EE">/, p);
    assert.doesNotMatch(h, /\$349|\$649/, 'Stale historical pricing in ' + p);
  }
});

test('PB 2.0: The Commerce Signal includes accessible Pause/Resume control, reduced-motion guard and zero network calls', () => {
  const home = read('index.html');
  assert.match(home, /id="pb20-pause-motion"/);
  assert.match(home, /pb-signal-20\.mjs\?v=20261129-pb20/);
  assert.match(home, /THE COMMERCE SIGNAL/);
  const js = read('assets/pb-signal-20.mjs');
  assert.match(js, /prefers-reduced-motion: reduce/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /visibilitychange/);
  assert.doesNotMatch(js, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|localStorage/);
});

test('PB 2.0: design tokens match Master Blueprint v1 exactly', () => {
  const css = read('assets/pb-commerce-20.css');
  for (const tok of ['--paper: #F7F5EE', '--ink: #183B30', '--forest: #245540', '--copper: #95572E', '--evidence-dark: #163A30']) {
    assert.ok(css.includes(tok), 'Missing token ' + tok);
  }
});
import test from 'node:test';
import assert from 'node:assert/strict';

const nothing = () => null;
Object.assign(globalThis, {
  matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, localStorage: { getItem: nothing, setItem() {} }, sessionStorage: { getItem: nothing, setItem() {}, removeItem() {} },
  location: new URL('https://www.tarifas.cab/?q=medium'), document: { referrer: '', activeElement: null, body: {}, addEventListener() {}, documentElement: { dataset: {} }, createElement: () => ({ getContext: nothing, classList: { toggle() {} }, setAttribute() {}, append() {} }) },
});
const { Menu, cityHref, beyond } = await import('./menu.js');
const { way } = await import('../cities/signs.js');

test('who has come from the other city can still begin a new game', () => {
  const parts = Object.fromEntries(['.begin', '.road small', '.via', '.start'].map((s) => [s, { style: { setProperty() {} }, textContent: '', remove: () => void delete parts[s], focus() {} }]));
  const menu = Object.assign(Object.create(Menu.prototype), { trip: way('thessaloniki', 'athens'), sheets: { e: true }, hud: {}, label() {}, at: (s) => parts[s] ?? null, e: { querySelectorAll: () => (parts['.via'] ? [parts['.via']] : []) } });
  menu.progress(0.5);
  assert.match(parts['.road small'].textContent, /χλμ/);
  menu.ready();
  menu.fit = false; // «Νέο παιχνίδι»: the streets where it begins have to load
  menu.progress(0);
  assert.equal(parts['.road small'].textContent, '0%');
});

test('a city sign carries along ?alone and the code of whoever sent them, or all of the address in trying mode', () => {
  const saved = globalThis.location;
  try {
    globalThis.location = new URL('https://www.tarifas.cab/?alone=1&f=AEHKM&q=light');
    assert.equal(cityHref('/thessaloniki'), '/thessaloniki?alone=1&f=AEHKM');
    globalThis.location = new URL('https://www.tarifas.cab/?alone&f=AEHKM&q=light');
    assert.equal(cityHref('/'), '/?alone=&f=AEHKM');
    globalThis.trying = true;
    assert.equal(cityHref('/'), '/?alone&f=AEHKM&q=light');
  } finally {
    delete globalThis.trying;
    globalThis.location = saved;
  }
});

test('the start screen links to the source code and leaves out the removed links and code button', () => {
  const node = (tag) => ({
    tag, className: '', innerHTML: '', textContent: '', hidden: false, style: { setProperty() {} },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
    setAttribute() {}, append() {}, after() {}, remove() {}, focus() {}, getContext: nothing,
    querySelector: () => node('div'), querySelectorAll: () => [],
  });
  const savedDocument = globalThis.document, savedTimeout = globalThis.setTimeout;
  try {
    globalThis.document = {
      hidden: true, referrer: '', activeElement: null, body: {}, addEventListener() {}, documentElement: { dataset: {} },
      createElement: (tag) => node(tag),
    };
    globalThis.setTimeout = () => 0;
    const menu = new Menu({ root: node('div') }, () => {});
    const html = menu.e.innerHTML;
    const fork = html.match(/<p class="fork">[\s\S]*?<\/p>/)?.[0] || '';
    const foot = html.match(/<p class="foot">[\s\S]*?<\/p>/)?.[0] || '';
    assert.match(fork, /href="https:\/\/github\.com\/harrykaripidis\/tarifas-skg" target="_blank" rel="noopener noreferrer">Source code<\/a>/);
    assert.match(foot, /<a class="source" href="https:\/\/github\.com\/harrykaripidis\/tarifas-skg" target="_blank" rel="noopener noreferrer">Source code<\/a>/);
    for (const gone of ['Διαφημιστείτε', 'Τι κρατάμε', 'Όροι', 'Έχω κωδικό', '/diafimistite', '/aporrito', '/oroi', 'data-page="code"']) {
      assert.ok(!html.includes(gone), `start screen should not contain ${gone}`);
    }
    for (const kept of ['Πώς παίζεται', 'Ρυθμίσεις', 'Φέρτε φίλους', 'Made by', 'Forked from christosporios/tarifas']) {
      assert.ok(html.includes(kept), `start screen should keep ${kept}`);
    }
  } finally {
    globalThis.document = savedDocument;
    globalThis.setTimeout = savedTimeout;
  }
});

test('those in the other cities are counted without the one that the page is in', () => {
  const towns = { athens: 261, thessaloniki: 132, patra: 31, larissa: 0 };
  assert.equal(beyond(towns, 'athens'), 'και 163 σε άλλες πόλεις');
  assert.equal(beyond(towns, 'thessaloniki'), 'και 292 σε άλλες πόλεις');
  assert.equal(beyond({ athens: 261, thessaloniki: 132 }, 'athens2'), 'και 132 στη Θεσσαλονίκη', 'only one: by its name');
  assert.equal(beyond({ athens: 261 }, 'athens'), '');
  assert.equal(beyond(undefined, 'athens'), '', 'from a server of before');
});

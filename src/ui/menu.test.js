import test from 'node:test';
import assert from 'node:assert/strict';

const nothing = () => null;
Object.assign(globalThis, {
  matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, localStorage: { getItem: nothing, setItem() {} }, sessionStorage: { getItem: nothing, setItem() {}, removeItem() {} },
  location: new URL('https://www.tarifas.cab/?q=medium'), document: { referrer: '', activeElement: null, body: {}, addEventListener() {}, documentElement: { dataset: {} }, createElement: () => ({ getContext: nothing, classList: { toggle() {} }, setAttribute() {}, append() {} }) },
});
const { Menu, cityHref } = await import('./menu.js');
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

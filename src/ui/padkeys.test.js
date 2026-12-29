// The controller buttons settings page and what it says after a swap.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { padKeysPage, padMessage } from './padkeys.js';

test('what the page says after a controller button is chosen', () => {
  const labels = { a: '✕', x: '□', b: '○' };
  assert.equal(padMessage({ ok: true, action: 'x', physical: 'a', swapped: 'a', old: 'x' }, labels), 'Το «Κόρνα» είναι τώρα ✕. Το □ πήγε στο «Απάντηση 1 / Επιλογή».');
  assert.equal(padMessage({ ok: true, action: 'x', physical: 'x' }, labels), 'Το «Κόρνα» είναι τώρα □.');
  assert.equal(padMessage({ ok: true, same: true }, labels), '');
  assert.equal(padMessage(null, labels), '');
});

test('the page lists every action, captures a controller button, resets and cleans up', () => {
  const savedDocument = globalThis.document;
  const node = (tag) => {
    const n = { tag, className: '', innerHTML: '', type: '', textContent: '', children: [], attrs: {}, blur() {}, focus() {}, setAttribute(k, v) { n.attrs[k] = v; }, append(...xs) { n.children.push(...xs); } };
    n.querySelector = (sel) => (sel === '.keyset' ? (n.keyset ??= node('span')) : null);
    return n;
  };
  const says = node('p'), device = node('p'), list = node('div'), home = node('button'), page = node('div');
  page.querySelector = (sel) => ({ '.says': says, '.pad-device': device, '.keyrows': list, '.home': home })[sel] || null;
  const sheet = { querySelector: (sel) => (sel === '.page' ? page : null) };
  let shown = null;
  const sheets = { show(kind, from, html) { shown = { kind, from, html }; return sheet; } };
  const remaps = [], resets = [];
  const pad = {
    labels: () => ({ a: '✕', x: '□' }),
    describe: () => ({ id: 'DualSense', make: 'DualSense', standard: true, labels: { a: '✕', x: '□' } }),
    remap: (action, done) => remaps.push([action, done]),
    resetButtons: () => resets.push(true),
  };
  globalThis.document = { createElement: node };
  try {
    const e = padKeysPage(sheets, sheet, pad);
    assert.equal(e, sheet);
    assert.equal(shown.kind, 'padkeys');
    assert.equal(list.children.length, 14);
    assert.match(device.textContent, /DualSense/);
    assert.equal(list.children.find((b) => b.innerHTML.includes('Κόρνα')).querySelector('.keyset').innerHTML.includes('□'), true);
    const row = list.children.find((b) => b.innerHTML.includes('Κόρνα'));
    row.onclick();
    assert.equal(remaps.at(-1)[0], 'x');
    assert.match(says.textContent, /Πατήστε ένα κουμπί/);
    remaps.at(-1)[1]({ ok: true, action: 'x', physical: 'a', swapped: 'a', old: 'x' });
    assert.match(says.textContent, /Κόρνα.*✕.*Απάντηση 1/);
    home.onclick();
    assert.equal(resets.length, 1);
    assert.match(says.textContent, /όλα.*αρχή/i);
    sheets.gone();
    assert.equal(remaps.at(-1)[0], null, 'closing stops listening for a controller button');
  } finally {
    if (savedDocument === undefined) delete globalThis.document;
    else globalThis.document = savedDocument;
  }
});

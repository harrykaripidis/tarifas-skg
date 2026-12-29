import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CITIES } from './all.js';
import { FIRST, SIGNS, doorOf, isCity, mapOf, onwards, passed, twins, way, where } from './signs.js';

const ids = Object.keys(SIGNS);
test('every city has its sign, its page and a road to every other', () => {
  assert.deepEqual(ids.toSorted(), Object.keys(CITIES).toSorted());
  assert.equal(SIGNS[FIRST].path, '/');
  for (const id of ids) {
    if (mapOf(id) !== id) { assert.equal(SIGNS[id].path, SIGNS[mapOf(id)].path); continue; } // another server for the page of a city that has one: no road leads from Athens to Athens
    assert.ok(id === FIRST || (SIGNS[id].path === `/${id}` && existsSync(new URL(`../../app/(game)/${id}/page.tsx`, import.meta.url))), id);
    assert.equal(SIGNS[id].sign, SIGNS[id].is.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase());
    for (const to of ids) assert.equal(!!way(id, to), mapOf(to) === to && id !== to);
  }
  const short = ids.map((id) => SIGNS[id].short);
  assert.ok(new Set(short).size === ids.length && short.every((s) => /^[a-z]{3}\d?$/.test(s) && !existsSync(new URL(`../../app/${s}`, import.meta.url))));
  assert.ok(isCity('athens') && !isCity('constructor') && !isCity('') && !isCity('lamia'));
});
test('the second Athens is Athens in everything but its server', () => {
  assert.deepEqual([mapOf('athens2'), mapOf('athens'), mapOf('patra')], ['athens', 'athens', 'patra']);
  assert.deepEqual([twins('athens'), twins('athens2'), twins('patra')], [['athens', 'athens2'], ['athens', 'athens2'], ['patra']]);
  assert.equal(where('athens2'), 'στη Δεύτερη Αθήνα');
  assert.equal(doorOf('athens2').path, '/city/athens2');
  assert.equal(new Set(ids.map((id) => doorOf(id).port)).size, ids.length);
});
test('the second Thessaloniki is Thessaloniki in everything but its server', () => {
  assert.deepEqual([mapOf('thessaloniki2'), twins('thessaloniki2')], ['thessaloniki', ['thessaloniki', 'thessaloniki2']]);
  assert.equal(where('thessaloniki2'), 'στη Δεύτερη Θεσσαλονίκη');
  assert.equal(doorOf('thessaloniki2').path, '/city/thessaloniki2');
  assert.deepEqual(['athens', 'thessaloniki', 'patra', 'athens2'].map((id) => doorOf(id).port), [5181, 5191, 5201, 5211], 'a new city moves no other to another port');
});
test('the road back passes the same towns the other way round', () => {
  const up = way('athens', 'thessaloniki'), down = way('thessaloniki', 'athens');
  assert.equal(up.km, down.km);
  assert.deepEqual(up.past.map(([town]) => town), down.past.map(([town]) => town).reverse());
  for (const w of [up, down]) assert.ok(w.past.every(([, at], k) => at > (w.past[k - 1]?.[1] ?? 0) && at < w.km));
  assert.deepEqual([0, 0.17, 0.18, 0.5, 0.99].map((done) => passed(up, done)), ['', '', 'Θήβα', 'Λαμία', 'Κατερίνη']);
  assert.deepEqual([0.1, 0.14, 0.99].map((done) => passed(down, done)), ['', 'Κατερίνη', 'Θήβα']);
});
test('a page shows the way to every other city that it may show, and never to its own', () => {
  assert.deepEqual(onwards('athens', 'athens thessaloniki'), [{ id: 'thessaloniki', km: 502 }]);
  assert.deepEqual(onwards('thessaloniki', 'athens thessaloniki lamia'), [{ id: 'athens', km: 502 }]);
  for (const nothing of [undefined, '', 'athens']) assert.deepEqual(onwards('athens', nothing), []);
});

import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { list } from '../ui/top.js';
import { T, Top, level } from './top.js';

const kept = new Map();
globalThis.localStorage = { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v) };
beforeEach(() => (kept.clear(), kept.set('tarifas-top', '1')));

/** A driver at the wheel. at(euros, stars, of): the places they have now. go(secs): that long in an empty cab. */
function set() {
  const said = [], notes = [], record = { there: true, note: (what, more) => notes.push([what, more]) };
  const game = { fares: { state: 'free', hush: 0, queue: [], talk: { busy: false } }, first: { on: false }, hud: { busy: false }, map: { open: false }, onair: { soon: false }, tips: { wait: 0 } };
  const top = new Top(record, (text) => said.push(text)), one = (place, of) => ({ list: [], of, ...(place && { me: [place, 10] }) });
  const s = { top, said, notes, record, game, at: (euros, stars, of = 40) => (top.hear({ euros: one(euros, of), stars: one(stars, of) }), s), go: (secs) => { for (let t = 0; t < secs; t += 0.5) top.update(0.5, game, game.taken); return said.splice(0); } };
  return s;
}

test('whoever gets into the first ten or the first three hears it once, and whoever drops out as well', () => {
  const s = set();
  assert.deepEqual(s.at(20).go(60), []);
  assert.deepEqual(s.at(10).go(20), ['Μπήκατε στους 10 πρώτους στις εισπράξεις.']);
  assert.deepEqual(s.at(4).go(T.apart), []);
  assert.deepEqual(s.at(3).go(60), ['Μπήκατε στους 3 πρώτους στις εισπράξεις.']);
  assert.deepEqual(s.go(3600), []);
  assert.deepEqual(s.at(6).go(60), ['Βγήκατε από τους 3 πρώτους στις εισπράξεις.']);
  assert.deepEqual(s.go(3600), []);
  assert.deepEqual(s.at(15).go(60), ['Βγήκατε από τους 10 πρώτους στις εισπράξεις.']);
  assert.deepEqual(s.notes.map(([, m]) => [m.up, m.of, m.in]), [[true, 10, 'euros'], [true, 3, 'euros'], [false, 3, 'euros'], [false, 10, 'euros']]);
});
test('where somebody stands when they sit down, or come back to the wheel, is no news', () => {
  const s = set();
  assert.deepEqual(s.at(2, 7).go(600), []);
  s.record.there = false, s.at(null, null).go(300), (s.record.there = true);
  assert.deepEqual(s.go(10), [], 'the city has not seen yet that they are back');
  assert.deepEqual(s.at(5, 7).go(600), []);
  s.top.begin();
  assert.deepEqual(s.at(1, 1).go(600), []);
});
test('one place too few is no loss yet, nor is a moment', () => {
  const s = set();
  s.at(3).go(10);
  assert.deepEqual(s.at(4).go(600), []);
  assert.deepEqual([s.at(9).go(30), s.at(2).go(600)], [[], []]);
  assert.deepEqual([level(10), level(11), level(11, 1), level(12, 1), level(4, 2), level(5, 2), level(undefined, 2)], [1, 0, 1, 0, 2, 1, 0]);
});
test('it waits for an empty cab and until nothing else is there to read, and says how it is then', () => {
  const s = set();
  s.at(20).go(40), (s.game.fares.state = 'riding');
  assert.deepEqual(s.at(9).go(120), []);
  s.game.fares.state = 'free', (s.game.taken = true);
  assert.deepEqual(s.at(2).go(20), []);
  s.game.taken = null;
  assert.deepEqual(s.go(10), ['Μπήκατε στους 3 πρώτους στις εισπράξεις.']);
  s.game.fares.state = 'riding', s.at(20).go(120), s.at(1).go(1), (s.game.fares.state = 'free');
  assert.deepEqual(s.go(3600), [], 'down and up again during a ride');
});
test('the same on both lists is one line, and the first of all says where to find them', () => {
  kept.clear();
  const s = set();
  s.at(20, 20).go(40);
  assert.deepEqual(s.at(8, 9).go(20), ['Μπήκατε στους 10 πρώτους στις εισπράξεις και στα αστέρια. Όλη η κατάταξη είναι στο μενού.']);
  assert.deepEqual(s.at(2, 20).go(T.apart * 3), ['Μπήκατε στους 3 πρώτους στις εισπράξεις.', 'Βγήκατε από τους 10 πρώτους στα αστέρια.']);
});
test('with hardly anybody at the wheel it says nothing, nor when a new day begins', () => {
  const s = set();
  s.at(12, null, 14).go(40);
  assert.deepEqual([s.at(9, null, 14).go(600), s.at(9, null, 15).go(600)], [[], []]);
  assert.deepEqual(s.at(2, null, 14).go(20), ['Μπήκατε στους 3 πρώτους στις εισπράξεις.']);
  assert.deepEqual([s.at(null, null, 0).go(600), s.at(1, null, 1).go(600)], [[], []]);
});
test('whoever goes in and out all evening does not hear it all evening', () => {
  const s = set(), said = []; // the minutes
  s.at(20, 20).go(40);
  for (let min = 0; min < 240; min += 2) said.push(...s.at(min % 4 ? 14 : 7, min % 8 < 4 ? 14 : 2).go(120).map(() => min));
  assert.ok(said.length >= 4 && said.length <= 8, `${said.length} in four hours`);
  assert.ok(said.filter((min) => min < 60).length <= 3, `at ${said} minutes`);
});
test('the page marks our own line, also below the ten, and tells whoever is not on it how to get there', () => {
  const l = { name: 'Εισπράξεις', what: 'Από τις 6', shown: (n) => `${n} €`, none: 'Μπαίνετε με την πρώτη κούρσα.' }, ten = Array.from({ length: 10 }, (_, i) => [i + 40, 100 - i]);
  const lines = (html) => [...html.matchAll(/<li(?: class="([^"]*)")?><b>(\d+)<\/b><span>([^<]*)<\/span><i>([^<]*)<\/i>/g)].map((m) => m.slice(1));
  assert.deepEqual(lines(list(l, { list: ten, of: 30, me: [2, 99] }, 41)).slice(0, 3), [[undefined, '1', 'Ταξί 40', '100 €'], ['me', '2', 'Εσείς', '99 €'], [undefined, '3', 'Ταξί 42', '98 €']]);
  assert.deepEqual(lines(list(l, { list: ten, of: 30, me: [17, 12] }, 5)).at(-1), ['me below', '17', 'Εσείς', '12 €']);
  assert.ok(list(l, { list: ten, of: 30 }, 5).includes(l.none) && !list(l, { list: ten, of: 30, me: [17, 12] }, 5).includes(l.none));
});

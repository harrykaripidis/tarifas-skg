// Shops at street level where shops really are, and flats where none is known.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { numbers, pieces } from '../../tools/numbers.mjs';
import { chance, level, mapped, trade as sold } from '../../tools/trade.mjs';
import { inCity, inPublic, says, whole } from '../../tools/whole.mjs';
import { Nav } from '../game/nav.js';
import { SHEETS } from '../game/sheets.js';
import { aloof, homely } from './houses.js';
import { EXARCHIA, KOUKAKI, PORT } from './quarters.js';
import { bayOf } from './signs.js';
import { packed, read, square, trade } from './trade.js';

const { RIM = {} } = await says('rim-map.js'), rim = existsSync(inCity('rim.bin')) && readFileSync(inCity('rim.bin')), own = readFileSync(inCity('trades.bin'));
const S = new Int16Array(own.buffer.slice(own.byteOffset, own.byteOffset + own.length)), more = Array.from({ length: S.length / 2 }, (_, k) => [S[k * 2], S[k * 2 + 1]]);
const map = whole(), told = {}, list = [...pieces({ inPublic, sheets: SHEETS, rim, RIM })];
numbers(new Nav().read(map.graph, map.places), list, told);
const files = sold(told, mapped(list), more, told), flats = told.walls.filter((w) => w.style === 0), share = (l, f) => l.filter(f).length / l.length;

test('most of the shops found a front, and three in four fronts of blocks have flats', () => {
  assert.ok(told.used > (more.length + mapped(list).length) * 0.55, `${told.used}`);
  const homes = share(flats, (w) => !w.level);
  assert.ok(homes > 0.7 && homes < 0.85, `${homes}`);
});

test('a house with a shop has it on the street where the shop is, and a street with many has them nearly everywhere', () => {
  for (const w of told.walls) if (w.shops) assert.ok(w.level > 0);
  assert.ok(share(flats.filter((w) => w.n > 11), (w) => w.level === 3) > 0.8);
  const quiet = flats.filter((w) => w.cls === 4 && !w.n);
  assert.ok(quiet.length > 1e4 && share(quiet, (w) => w.level) < 0.08, `${share(quiet, (w) => w.level)} of ${quiet.length}`);
  assert.ok(told.walls.filter((w) => w.style === 5 && w.level).every((w) => told.walls.some((o) => o.h === w.h && o.shops)), 'no invented shops in a public building');
});

test('more of them along a street never makes fewer', () => {
  for (let cls = 0; cls < 6; cls++) for (let n = 0; n < 30; n++) for (const market of [false, true]) {
    assert.ok(chance(n + 1, cls, market) >= chance(n, cls, market) && chance(n, cls, true) >= chance(n, cls, false) && chance(n, cls, market) <= 1);
    assert.ok(level(n + 1, cls) >= level(n, cls) && level(n, cls) < 4 && !!level(n, cls) === n > 0);
  }
});

test('a page finds those of every piece again, in the order of its walls, and goes on without them', async () => {
  const get = async (path, as, open) => { const v = files.get(path.slice(7, -4)); return open(v.buffer.slice(v.byteOffset, v.byteOffset + v.length)); };
  for (const [sheet, i, j, mine] of told.at) assert.deepEqual([...(await trade(get, sheet, i, j))], mine.map((w) => w.level), `${sheet} ${i} ${j}`);
  assert.equal(await trade(async () => { throw new Error('gone'); }, 'south', 99, 99), undefined);
  assert.equal(read(packed(-1, 9, [])).get(15)?.length, 0);
  assert.notEqual(square('map', -1, 0), square('map', 0, 0));
});

test('blocks go by it, and so do public buildings; the port and Εξάρχεια keep their shutters', () => {
  const house = (seed, busy, more = {}) => ({ seed, told: true, style: 0, levels: 5, q: 0, shops: [], rings: [[[0, 0, 1, busy], [12, 0, 0, 0], [12, 9, 0, 0], [0, 9, 0, 0]]], ...more }), all = (busy, more, south = true) => { let n = 0; for (let k = 0; k < 500; k++) n += homely(house(k, busy, more), south); return n / 500; };
  for (const south of [true, false]) assert.deepEqual([all(0, {}, south), all(1, {}, south), all(3, {}, south)], [1, 0, 0]);
  assert.deepEqual([all(0, { style: 5 }), all(1, { style: 5 }), all(0, { style: 1 }), all(0, { levels: 1 }), all(0, { q: PORT }), all(0, { q: EXARCHIA }), all(0, { shops: [[6, 0.1]] })], [1, 0, 0, 0, 0, 0, 0]);
  assert.ok(all(0, { q: KOUKAKI }) > 0.6 && all(0, { q: KOUKAKI }) < 0.8);
});

test('a corner house with a shop has windows on the side where nothing is sold', () => {
  const corner = (more = {}) => ({ seed: 5, told: true, style: 0, levels: 5, q: 0, shops: [], ...more }), [sold, quiet] = [[0, 0, 1, 2], [0, 9, 1, 0]];
  assert.deepEqual([aloof(corner(), sold), aloof(corner(), quiet), aloof(corner({ style: 5 }), quiet)], [false, true, true]);
  assert.deepEqual([aloof(corner({ told: false }), quiet), aloof(corner({ q: PORT }), quiet), aloof(corner({ style: 1 }), quiet), aloof(corner({ levels: 1 }), quiet)], [false, false, false, false]);
  for (let k = 0; k < 6; k++) assert.ok(['', 'd'].includes(bayOf(corner(), { n: 6, door: 3, homely: true }, k, true)));
});

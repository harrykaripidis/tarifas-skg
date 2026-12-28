import test from 'node:test';
import assert from 'node:assert/strict';
import { GROUND } from '#ground';
import { CHUNK, X0, Z0 } from '../../tools/geo.mjs';
import { open, Town } from '../../tools/halfup.mjs';
import { ALWAYS } from './build.js';
import { KINDS, relit, spans, tunnel } from './spans.js';

const town = new Town(), LAMP = Object.keys(KINDS).indexOf('lamp'), Q = 1 / 50;
const at = (x, z) => { const i = Math.floor((x - X0) / CHUNK), j = Math.floor((z - Z0) / CHUNK), c = open(town.files.get(`${i}_${j}`)[0]); return { c, ox: X0 + i * CHUNK, oz: Z0 + j * CHUNK }; };
const lamps = (P) => { let n = 0; for (let v = 3; v < P.length; v += 4) if (P[v] === LAMP) n++; return n / 4; };

test('every tunnel of the list is one of the map, and every one of the map with lamps is in the list', () => {
  const met = new Set();
  for (const [key, [file]] of town.files) {
    const { s: { deckP: P } } = open(file), [i, j] = key.split('_').map(Number);
    if (P) for (let v = 0; v < P.length; v += 4) if (P[v + 3] === LAMP) { const t = tunnel(X0 + i * CHUNK + P[v] * Q, Z0 + j * CHUNK + P[v + 1] * Q); assert.ok(t, `${key}`); met.add(t); }
  }
  assert.equal(met.size, GROUND.tunnels.length);
});
test('its lamps hang where the photographs show them, and none where they are not lit', () => {
  for (const t of GROUND.tunnels) {
    const { c, ox, oz } = at(t[0], t[1]), was = c.s.deckP.slice(), [P, I] = relit(c.s.deckP, c.s.deckI, ox, oz);
    assert.deepEqual(c.s.deckP, was);
    assert.ok(I.every((v) => v < P.length / 4));
    const lit = lamps(P) - lamps(was);
    if (!t[4]) assert.equal(lit, 0, `${t}`);
  }
});
test('walls shine a little by day in the light of the lamps, and nobody sees a tile', () => {
  const { c, ox, oz } = at(-4939, 3583), { built, road } = spans(c, ox, oz), info = built.info;
  let shine = 0;
  for (let v = 0; v < info.length; v += 4) { assert.notEqual(info[v + 2], 2); if (info[v + 3] > ALWAYS + 0.05 && info[v + 3] < ALWAYS + 1) shine++; }
  assert.ok(shine > 100, `${shine}`);
  assert.ok(road.turn.includes(215));
});
test('no triangle has a corner that shines by itself and another that does not: between the two it would be as bright as a lamp at night', () => {
  const wrong = [];
  for (const [key, [file]] of town.files) {
    const c = open(file), [i, j] = key.split('_').map(Number);
    if (!c.s.deckP) continue;
    const { idx, info } = spans(c, X0 + i * CHUNK, Z0 + j * CHUNK).built, own = (k) => info[idx[k] * 4 + 3] >= ALWAYS;
    for (let k = 0; k < idx.length; k += 3) if (own(k) !== own(k + 1) || own(k) !== own(k + 2)) { wrong.push(key); break; }
  }
  assert.deepEqual(wrong, []);
});
test('a city that does not say what its tunnels are like keeps those of the map', () => {
  const said = GROUND.tunnels;
  GROUND.tunnels = undefined;
  try {
    const { c, ox, oz } = at(-4939, 3583), { built, road } = spans(c, ox, oz);
    assert.ok(built.info.some((v, k) => k % 4 === 2 && v === 2) && !road.turn.includes(215));
  } finally { GROUND.tunnels = said; }
});

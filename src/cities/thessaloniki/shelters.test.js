// The adverts and the stops that only this city has: do they stand in for one that exists, and can they be drawn?
import assert from 'node:assert/strict';
import test from 'node:test';
import { POSTERS } from '../../world/posters.js';
import { stop } from './halts.js';
import { posters } from './posters.js';

/** A canvas that only takes notes: what is written, and whether anything lies nowhere. */
function paper() {
  const words = [], check = (name, args) => assert.ok(args.every((a) => typeof a !== 'number' || Number.isFinite(a)), `${name} ${args}`);
  const g = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (...a) => { check(String(k), a); if (k === 'fillText') words.push(a[0]); return k === 'measureText' ? { width: a[0].length * 15 } : { addColorStop() {} }; }), set: (t, k, v) => ((t[k] = v), true) });
  return { g, words };
}
test('each stands in for an advert that the game has, and nothing of Athens is on it', () => {
  for (const [id, draw] of Object.entries(posters)) {
    assert.ok(POSTERS.some((p) => p.id === id), id);
    const { g, words } = paper();
    draw(g, 'ΘΕΣΣΑΛΟΝΙΚΗΣ');
    assert.ok(words.length > 4 && !/ΠΕΡΑΜΑ|ΕΞΑΡΧΕΙ|ΚΟΛΩΝΑΚΙ|Εξαρχ/.test(words.join()), words.join());
  }
});
test('the plate of a stop has its name in one or two rows and every line, also where there is none and where there are too many', () => {
  const of = (name, lines) => { const p = paper(); stop.plate(p.g, 0, 0, name, lines); return p.words; };
  assert.deepEqual(of('Καμάρα', ['14', '2Κ*']), ['ΟΑΣΘ', 'ΚΑΜΑΡΑ', '14', '2Κ']);
  assert.deepEqual(of('ΑΓΙΑ ΦΩΤΕΙΝΗ - ΠΑΝΕΠΙΣΤΗΜΙΟ', []).length, 3);
  assert.deepEqual(of(null, []), ['ΟΑΣΘ', 'ΣΤΑΣΗ']);
  assert.equal(of('Ν.Σ. ΣΤΑΘΜΟΣ', Array.from({ length: 30 }, (_, k) => String(k))).length, 18);
});

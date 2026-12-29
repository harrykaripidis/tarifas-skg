// The famous buildings of Larissa on its own map: a new map may move a street, and a recipe may grow into one.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

process.env.CITY_ID = 'larissa'; // before anything asks which city it is
const [{ LANDMARKS }, { DIGS, tend }, { CHUNK, X0, Z0, makeHeight, ringArea }, { open }, { inPublic }, { everything }, { readHeights }] = await Promise.all(['../../../tools/cities/larissa-landmarks.mjs', './digs.js', ...['geo', 'halfup', 'whole', 'dividers', 'gentle'].map((f) => `../../../tools/${f}.mjs`)].map((f) => import(f)));
const only = { skip: !existsSync(inPublic('map/landmarks.json')) && 'its map is not here yet' }, SKIN = 9, Q = 1 / 50;
const list = only.skip ? [] : JSON.parse(readFileSync(inPublic('map/landmarks.json'), 'utf8'));
const within = ([x, z], r) => r.reduce((odd, a, i) => { const b = r[(i + 1) % r.length]; return a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0] ? !odd : odd; }, false);

/** Where the map has them, in metres east and south of Κεντρική Πλατεία. */
const PLACES = {
  "Α' Αρχαίο Θέατρο Λάρισας": [-104, -203], 'Άγιος Αχίλλιος': [-263, -320], 'Καμπαναριό του Αγίου Αχιλλίου': [-280, -303], Μπεζεστένι: [-59, -333], 'Μύλος του Παππά': [136, -538], 'Γενί Τζαμί': [298, -117],
  'Άγιος Νικόλαος Λάρισας': [-140, 511], 'Γλυπτός Ποταμός': [-18, 62], 'Δικαστικό Μέγαρο Λάρισας': [-12, 110], 'Δημαρχείο Λάρισας': [-131, 96], 'Άλογο της Λάρισας': [-316, -302], 'Ιστοί της γέφυρας του Πηνειού': [-401, -347], 'Σιδηροδρομικός Σταθμός Λάρισας': [523, 988],
  'AEL FC Arena': [-1465, 2565], 'Στάδιο Αλκαζάρ': [-390, -1136], 'Μνημείο Ολοκαυτώματος': [-288, -13], 'Μνημείο Ιπποκράτη': [-536, -852], 'Συντριβάνι στην Πλατεία Ταχυδρομείου': [187, 172], "Β' Αρχαίο Θέατρο Λάρισας": [-382, -204], 'Κηποθέατρο Αλκαζάρ': [-407, -504],
  'Δημοτικό Θέατρο Ο.Υ.Η.Λ.': [-248, 344], 'Δημοτική Πινακοθήκη Λάρισας': [-1455, 1775], 'Διαχρονικό Μουσείο Λάρισας': [-1978, 2236],
};

test('every recipe finds its outline, and stands where the map has it', only, () => {
  assert.deepEqual(list.map((l) => l.name).sort(), LANDMARKS.map(([name]) => name).sort());
  for (const { name, x, z } of list) assert.ok(PLACES[name] && Math.hypot(x - PLACES[name][0], z - PLACES[name][1]) < 15, `${name}: ${x}, ${z}`);
});
test('none costs more than the dearest of the other cities', only, () => {
  for (const l of list) {
    // about: three triangles for each corner of a prism, two for each of a skin
    const cost = l.parts.reduce((n, [, , shape, , , , , , rings]) => n + rings.reduce((s, r) => s + (shape === SKIN ? (r.length / 3) * 2 : (r.length / 2) * 3), 0), 0);
    assert.ok(cost < 9000, `${l.name}: ${cost} triangles`);
  }
});
test('no street runs through any of them', only, () => {
  const H = makeHeight(readHeights(inPublic('map/height.bin'))), nav = everything(), found = new Set();
  for (const l of list) {
    const street = (p, room, what) => { const hit = nav.nearest(...p, 12, (e) => e.cls < 6 && !e.up); if (hit && hit.d < hit.e.hw + room) found.add(`${l.name} ${what}: ${nav.names[hit.e.name][0]} ${p.map(Math.round)}`); };
    for (const w of l.solid || []) for (let k = 0; k <= 8; k++) street([w[0] + ((w[2] - w[0]) * k) / 8, w[1] + ((w[3] - w[1]) * k) / 8], 0.3, 'wall');
    for (const [low, high, shape, , , , , , rings] of l.parts) {
      const n = shape === SKIN ? 3 : 2;
      for (const r of rings) for (let k = 0; k < r.length; k += n) {
        // whatever is more than a kerb over the ground and lower than a roof that one drives under
        const p = [l.x + r[k] / 100, l.z + r[k + n - 1] / 100], g = (H(...p) - l.y) * 100, [y0, y1] = shape === SKIN ? [r[k + 1], r[k + 1] + 31] : [low, high];
        if (y0 - g < 360 && y1 - g > 30) street(p, 0, 'part');
      }
    }
  }
  assert.deepEqual([...found], []);
});
test('the edge of the dig is convex, as it is cut in one piece', () => {
  for (const { rim } of Object.values(DIGS)) rim.forEach((b, i) => { const a = rim.at(i - 1), c = rim[(i + 1) % rim.length]; assert.ok((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 0, `${b}`); });
});
test('the dig of the theatre fills its edge, with nothing of the ground above left over it', only, () => {
  for (const { deep, rim } of Object.values(DIGS)) {
    const at = (v, o) => Math.floor((v - o) / CHUNK), [xs, zs] = [0, 1].map((k) => rim.map((p) => p[k]));
    let laid = 0;
    for (let i = at(Math.min(...xs), X0); i <= at(Math.max(...xs), X0); i++) for (let j = at(Math.min(...zs), Z0); j <= at(Math.max(...zs), Z0); j++) {
      const c = open(inPublic(`map/c/${i}_${j}.bin`)), ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK;
      tend(c, i, j);
      for (const sort of ['pit', 'asphalt', 'walk', 'ped', 'grass', 'forest', 'ground']) {
        const P = c.s[sort + 'P'], I = c.s[sort + 'I'];
        for (let k = 0; P && k < I.length; k += 3) {
          const t = [0, 1, 2].map((e) => [ox + P[I[k + e] * 2] * Q, oz + P[I[k + e] * 2 + 1] * Q]), size = Math.abs(ringArea(t)), m = [0, 1].map((e) => (t[0][e] + t[1][e] + t[2][e]) / 3);
          if (sort in deep) laid += size;
          else assert.ok(size < 0.5 || !within(m, rim), `${sort} at ${m.map(Math.round)}`);
        }
      }
    }
    assert.ok(Math.abs(laid - Math.abs(ringArea(rim))) < Math.abs(ringArea(rim)) * 0.02, `${laid} square metres of floor`);
  }
});

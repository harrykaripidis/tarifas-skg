// Passenger names, the rare passenger, and the persistent book of rides.
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

// localStorage mock for Node, set BEFORE importing the module so its singleton can read it.
const kept = new Map();
const storage = {
  getItem: (key) => (kept.has(key) ? kept.get(key) : null),
  setItem: (key, value) => void kept.set(key, String(value)),
  removeItem: (key) => void kept.delete(key),
  clear: () => kept.clear(),
};
globalThis.localStorage = storage;

const {
  SPECIAL_NAME, SPECIAL,
  MALE_FIRST, FEMALE_FIRST, MALE_SURNAMES, FEMALE_SURNAMES,
  FOREIGN_MALE_FIRST, FOREIGN_FEMALE_FIRST, FOREIGN_SURNAMES,
  randomName, isSpecial,
  STORE, KEEP, Passengers, passengers,
} = await import('./passengers.js');

beforeEach(() => {
  globalThis.localStorage = storage;
  passengers.clear();
  kept.clear();
});

test('the special passenger is exact and never appears in the ordinary pools', () => {
  assert.equal(SPECIAL_NAME, 'Χάρης Καρυπίδης');
  assert.deepEqual({ ...SPECIAL }, {
    name: 'Χάρης Καρυπίδης',
    chance: 1 / 100,
    tip: 10,
    stars: 5,
    line: 'haris0',
    bye: 'Ευχαριστώ πολύ! Κρατήστε και δέκα ευρώ παραπάνω.',
  });
  assert.ok(Object.isFrozen(SPECIAL));
  assert.equal(SPECIAL.name, SPECIAL_NAME);
  assert.ok(!MALE_FIRST.includes('Χάρης'));
  assert.ok(!FEMALE_FIRST.includes('Χάρης'));
  assert.ok(!MALE_SURNAMES.includes('Καρυπίδης'));
  assert.ok(!FEMALE_SURNAMES.includes('Καρυπίδης'));
  const combos = [
    ...MALE_FIRST.flatMap((a) => MALE_SURNAMES.map((b) => `${a} ${b}`)),
    ...FEMALE_FIRST.flatMap((a) => FEMALE_SURNAMES.map((b) => `${a} ${b}`)),
  ];
  assert.ok(!combos.includes(SPECIAL_NAME));
});

test('the name pools are large, distinct, well spelled and give many thousands of names', () => {
  assert.ok(MALE_FIRST.length >= 120, `male first names: ${MALE_FIRST.length}`);
  assert.ok(FEMALE_FIRST.length >= 120, `female first names: ${FEMALE_FIRST.length}`);
  assert.ok(MALE_SURNAMES.length >= 150, `male surnames: ${MALE_SURNAMES.length}`);
  assert.ok(FEMALE_SURNAMES.length >= 150, `female surnames: ${FEMALE_SURNAMES.length}`);
  assert.equal(MALE_SURNAMES.length, FEMALE_SURNAMES.length);
  for (const [label, list] of Object.entries({ MALE_FIRST, FEMALE_FIRST, MALE_SURNAMES, FEMALE_SURNAMES })) {
    assert.equal(new Set(list).size, list.length, `${label} has duplicates`);
    for (const name of list) {
      assert.equal(typeof name, 'string', label);
      assert.ok(name.length > 0 && name === name.trim(), `${label}: ${JSON.stringify(name)}`);
      assert.ok(!/\s/.test(name), `${label}: ${JSON.stringify(name)}`);
      assert.equal(name, name.normalize('NFC'), `${label}: ${name}`);
      assert.ok(!/[\u0300-\u036f]/.test(name), `${label} is not precomposed: ${name}`);
      assert.ok(/^[Α-Ωα-ωΆΈΉΊΌΎΏάέήίόύώϊϋΐΰ]+$/u.test(name), `${label}: ${name}`);
    }
  }
  for (const name of MALE_SURNAMES) assert.match(name, /(ος|ός|ης|ής|ας|άς|ου|ού)$/, name);
  for (const name of FEMALE_SURNAMES) assert.match(name, /(ου|ού|η|ή|α|ά)$/, name);
  const combos = MALE_FIRST.length * MALE_SURNAMES.length + FEMALE_FIRST.length * FEMALE_SURNAMES.length;
  assert.ok(combos >= 30000, `combinations: ${combos}`);
});

test('randomName picks a first name and a surname of the right gender from r()', () => {
  assert.equal(randomName(false, () => 0), `${MALE_FIRST[0]} ${MALE_SURNAMES[0]}`);
  assert.equal(randomName(true, () => 0), `${FEMALE_FIRST[0]} ${FEMALE_SURNAMES[0]}`);
  assert.equal(randomName(false, () => 0.999999), `${MALE_FIRST.at(-1)} ${MALE_SURNAMES.at(-1)}`);
  assert.equal(randomName(true, () => 0.999999), `${FEMALE_FIRST.at(-1)} ${FEMALE_SURNAMES.at(-1)}`);
  const seq = [0.25, 0.5];
  let i = 0;
  const r = () => seq[i++];
  assert.equal(
    randomName(true, r),
    `${FEMALE_FIRST[Math.floor(0.25 * FEMALE_FIRST.length)]} ${FEMALE_SURNAMES[Math.floor(0.5 * FEMALE_SURNAMES.length)]}`,
  );
  assert.equal(i, 2, 'r is called once for the first name and once for the surname');
  assert.equal(randomName(false, () => 1), `${MALE_FIRST.at(-1)} ${MALE_SURNAMES.at(-1)}`);
});

test('foreign names use Latin pools, picked by gender with the same r()', () => {
  assert.ok(FOREIGN_MALE_FIRST.length >= 40, `male foreign first names: ${FOREIGN_MALE_FIRST.length}`);
  assert.ok(FOREIGN_FEMALE_FIRST.length >= 40, `female foreign first names: ${FOREIGN_FEMALE_FIRST.length}`);
  assert.ok(FOREIGN_SURNAMES.length >= 50, `foreign surnames: ${FOREIGN_SURNAMES.length}`);
  for (const [label, list] of Object.entries({ FOREIGN_MALE_FIRST, FOREIGN_FEMALE_FIRST, FOREIGN_SURNAMES })) {
    assert.equal(new Set(list).size, list.length, `${label} has duplicates`);
    for (const name of list) {
      assert.equal(typeof name, 'string', label);
      assert.ok(name.length > 0 && name === name.trim(), `${label}: ${JSON.stringify(name)}`);
      assert.ok(/^[A-Za-z]+$/.test(name), `${label}: ${name}`);
    }
  }
  assert.equal(FOREIGN_MALE_FIRST.filter((n) => FOREIGN_FEMALE_FIRST.includes(n)).length, 0);
  assert.equal(randomName(false, () => 0, true), `${FOREIGN_MALE_FIRST[0]} ${FOREIGN_SURNAMES[0]}`);
  assert.equal(randomName(true, () => 0, true), `${FOREIGN_FEMALE_FIRST[0]} ${FOREIGN_SURNAMES[0]}`);
  assert.equal(randomName(false, () => 0.999999, true), `${FOREIGN_MALE_FIRST.at(-1)} ${FOREIGN_SURNAMES.at(-1)}`);
  assert.equal(randomName(true, () => 0.999999, true), `${FOREIGN_FEMALE_FIRST.at(-1)} ${FOREIGN_SURNAMES.at(-1)}`);
  const seq = [0.25, 0.5];
  let i = 0;
  const r = () => seq[i++];
  assert.equal(randomName(true, r, true), `${FOREIGN_FEMALE_FIRST[Math.floor(0.25 * FOREIGN_FEMALE_FIRST.length)]} ${FOREIGN_SURNAMES[Math.floor(0.5 * FOREIGN_SURNAMES.length)]}`);
  assert.equal(i, 2, 'r is called once for the first name and once for the surname');
  assert.doesNotMatch(randomName(true, () => 0, true), /[Α-Ωα-ω]/, 'foreign names are not Greek');
  assert.equal(randomName(true, () => 0), `${FEMALE_FIRST[0]} ${FEMALE_SURNAMES[0]}`, 'without the flag names are still Greek');
});

test('randomName always joins a first name with a surname of the same gender and never the special name', () => {
  for (const woman of [false, true]) {
    const first = woman ? FEMALE_FIRST : MALE_FIRST;
    const last = woman ? FEMALE_SURNAMES : MALE_SURNAMES;
    for (let k = 0; k < 250; k++) {
      const name = randomName(woman, () => (k + 0.5) / 250);
      const parts = name.split(' ');
      assert.equal(parts.length, 2, name);
      assert.ok(first.includes(parts[0]), name);
      assert.ok(last.includes(parts[1]), name);
      assert.notEqual(name, SPECIAL_NAME);
    }
  }
  for (let k = 0; k < 100; k++) {
    const name = randomName();
    const [a, b] = name.split(' ');
    const man = MALE_FIRST.includes(a) && MALE_SURNAMES.includes(b);
    const woman = FEMALE_FIRST.includes(a) && FEMALE_SURNAMES.includes(b);
    assert.ok(man || woman, name);
  }
});

test('isSpecial is a deterministic threshold at one in a hundred', () => {
  assert.equal(isSpecial(0), true);
  assert.equal(isSpecial(0.009999), true);
  assert.equal(isSpecial(0.01), false);
  assert.equal(isSpecial(0.011), false);
  assert.equal(isSpecial(0.5), false);
  assert.equal(isSpecial(1), false);
  assert.equal(isSpecial(0), isSpecial(0));
  assert.equal(isSpecial(0.011), isSpecial(0.011));
  for (let k = 0; k < 20; k++) assert.equal(typeof isSpecial(), 'boolean');
});

test('add normalizes a ride, drops unknown fields and returns what was stored', () => {
  const p = new Passengers();
  const stored = p.add({
    name: '  Γιάννης  ',
    stars: 7.456,
    from: '  Λευκός Πύργος ',
    to: 'Αριστοτέλους ',
    review: '  Καλός οδηγός  ',
    fare: 12.345,
    tip: -3,
    at: 1700000000000,
    special: 1,
    guest: '  influencer ',
    city: '  thessaloniki  ',
    junk: 'dropped',
  });
  assert.deepEqual(stored, {
    name: 'Γιάννης',
    stars: 5,
    from: 'Λευκός Πύργος',
    to: 'Αριστοτέλους',
    review: 'Καλός οδηγός',
    fare: 12.35,
    tip: 0,
    at: 1700000000000,
    special: true,
    guest: 'influencer',
    city: 'thessaloniki',
  });
  assert.deepEqual(p.list, [stored]);
  assert.equal('junk' in stored, false);
});

test('add fills defaults, clamps stars/fare/tip and rounds to two decimals', () => {
  const p = new Passengers();
  const before = Date.now();
  const plain = p.add({ name: '   ' });
  const after = Date.now();
  assert.deepEqual(plain, {
    name: 'Επιβάτης',
    stars: 0,
    from: '',
    to: '',
    review: '',
    fare: 0,
    tip: 0,
    at: plain.at,
    special: false,
  });
  assert.ok(plain.at >= before && plain.at <= after, 'at defaults to now');
  assert.equal('guest' in plain, false);
  assert.equal('city' in plain, false);

  const odd = p.add({
    name: 42, stars: -3, from: null, to: 17, review: { x: 1 },
    fare: '4.567', tip: 2.555, at: NaN, special: 'yes',
  });
  assert.equal(odd.name, '42');
  assert.equal(odd.stars, 0);
  assert.equal(odd.from, '');
  assert.equal(odd.to, '17');
  assert.equal(odd.review, '');
  assert.equal(odd.fare, 4.57);
  assert.equal(odd.tip, 2.56);
  assert.ok(Number.isFinite(odd.at));
  assert.equal(odd.special, true);
  assert.equal('guest' in odd, false);
  assert.equal('city' in odd, false);

  const halves = p.add({ name: 'Α', stars: 2.5, fare: 0.005, tip: 1e309, at: '1700000000001', guest: 5, city: '' });
  assert.equal(halves.stars, 2.5, 'halves are kept');
  assert.equal(halves.fare, 0.01);
  assert.equal(halves.tip, 0);
  assert.equal(halves.at, 1700000000001);
  assert.equal('guest' in halves, false);
  assert.equal('city' in halves, false);

  const clamped = p.add({ name: 'Β', stars: '4.567', fare: -9, tip: '3.333', at: 0 });
  assert.equal(clamped.stars, 4.57);
  assert.equal(clamped.fare, 0);
  assert.equal(clamped.tip, 3.33);
  assert.equal(clamped.at, 0, 'a real zero timestamp is kept, not replaced by now');

  for (const bad of [undefined, null, 7, 'text', []]) {
    const row = p.add(bad);
    assert.equal(row.name, 'Επιβάτης');
    assert.equal(row.stars, 0);
    assert.ok(Number.isFinite(row.at));
  }
});

test('rides stay newest first, persist across instances and clear predictably', () => {
  passengers.add({ name: 'Πρώτος', at: 1 });
  passengers.add({ name: 'Δεύτερος', at: 2 });
  const third = passengers.add({ name: 'Τρίτος', at: 3 });
  assert.deepEqual(passengers.list.map((e) => e.name), ['Τρίτος', 'Δεύτερος', 'Πρώτος']);
  assert.deepEqual(passengers.list[0], third);
  assert.deepEqual(new Passengers().list, passengers.list);
  assert.deepEqual(JSON.parse(kept.get(STORE)), passengers.list);

  passengers.clear();
  assert.deepEqual(passengers.list, []);
  assert.equal(kept.get(STORE), '[]', 'clear stores an empty list');
  assert.deepEqual(new Passengers().list, []);
});

test('the history never keeps more than KEEP rides, when adding or when loading', () => {
  const p = new Passengers();
  for (let i = 0; i < KEEP + 7; i++) p.add({ name: `Επιβάτης ${i}`, at: i });
  assert.equal(p.list.length, KEEP);
  assert.equal(p.list[0].name, `Επιβάτης ${KEEP + 6}`);
  assert.equal(p.list.at(-1).name, 'Επιβάτης 7');
  assert.equal(JSON.parse(kept.get(STORE)).length, KEEP);
  const loaded = new Passengers();
  assert.equal(loaded.list.length, KEEP);
  assert.equal(loaded.list[0].name, `Επιβάτης ${KEEP + 6}`);
  assert.equal(loaded.list.at(-1).name, 'Επιβάτης 7');

  // A stored list that is longer than KEEP is cut to its first (newest) KEEP entries.
  kept.set(STORE, JSON.stringify(Array.from({ length: KEEP + 10 }, (_, i) => ({ name: `Παλιός ${i}`, at: i }))));
  const cut = new Passengers();
  assert.equal(cut.list.length, KEEP);
  assert.equal(cut.list[0].name, 'Παλιός 0');
  assert.equal(cut.list.at(-1).name, `Παλιός ${KEEP - 1}`);
});

test('malformed stored history is ignored or cleaned, never thrown, and HTML stays text', () => {
  for (const raw of ['{oops', '', 'null', '42', '"text"', '{"name":"x"}', 'true', '[]']) {
    kept.set(STORE, raw);
    assert.deepEqual(new Passengers().list, [], raw);
  }
  kept.set(STORE, JSON.stringify([
    null, 42, 'x', [], {}, { foo: 'bar' },
    { name: '  Μαρία  ', stars: 99, fare: -4, tip: '2.5', at: '1700000000000' },
    { name: '<img src=x onerror=alert(1)>', from: '<b>Λευκός Πύργος</b>', review: '<script>alert(1)</script>', stars: 'bad', special: 1 },
    { stars: 4.567, guest: 'influencer', city: 'thessaloniki' },
  ]));
  const p = new Passengers();
  assert.equal(p.list.length, 3);
  const [maria, hostile, partial] = p.list;
  assert.equal(maria.name, 'Μαρία');
  assert.equal(maria.stars, 5);
  assert.equal(maria.fare, 0);
  assert.equal(maria.tip, 2.5);
  assert.equal(maria.at, 1700000000000);
  assert.equal(maria.from, '');
  assert.equal(maria.review, '');
  assert.equal(hostile.name, '<img src=x onerror=alert(1)>');
  assert.equal(hostile.from, '<b>Λευκός Πύργος</b>');
  assert.equal(hostile.review, '<script>alert(1)</script>');
  assert.equal(hostile.stars, 0);
  assert.equal(hostile.special, true);
  assert.ok(Number.isFinite(hostile.at));
  assert.equal(partial.name, 'Επιβάτης');
  assert.equal(partial.stars, 4.57);
  assert.equal(partial.guest, 'influencer');
  assert.equal(partial.city, 'thessaloniki');
});

test('missing or broken localStorage never stops a ride being kept in memory', () => {
  const saved = globalThis.localStorage;
  try {
    const brokenStores = [
      undefined,
      {},
      { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() { throw new Error('blocked'); } },
      { getItem: () => '{broken', setItem: () => { throw new Error('full'); } },
    ];
    for (const broken of brokenStores) {
      globalThis.localStorage = broken;
      const p = new Passengers();
      assert.deepEqual(p.list, []);
      const row = p.add({ name: 'Γιάννης', fare: 5 });
      assert.equal(row.name, 'Γιάννης');
      assert.equal(row.fare, 5);
      assert.deepEqual(p.list, [row], 'the ride is still kept in memory when saving fails');
      p.clear();
      assert.deepEqual(p.list, []);
    }
  } finally {
    globalThis.localStorage = saved;
  }
});

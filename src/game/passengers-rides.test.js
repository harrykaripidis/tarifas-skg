// A ride in the back: every passenger has a name, the owner's own passenger is rare and gives ten euros more, and every paid ride goes into the history.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.location = new URL('http://localhost/?q=light');
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
globalThis.localStorage = { kept: {}, getItem(k) { return this.kept[k] ?? null; }, setItem(k, v) { this.kept[k] = String(v); }, removeItem(k) { delete this.kept[k]; } };
const { Fares } = await import('./fares.js'), { Talk } = await import('./talk.js'), { Tape } = await import('./tape.js'), { Answers } = await import('./answers.js'), { Refusal } = await import('./refuse.js'), { Rare } = await import('./rare.js'), { Last } = await import('./last.js');
const { passengers, STORE, KEEP, SPECIAL, SPECIAL_NAME, FOREIGN_FEMALE_FIRST, FOREIGN_SURNAMES } = await import('./passengers.js'), { words } = await import('./remarks.js'), { NAMES } = await import('./guests.js');
const { SIGNS } = await import('../cities/signs.js'), { CITY } = await import('#here'), CITY_NAME = SIGNS[CITY.id].is;
const { tariff } = await import('./tariff.js');

const none = () => {};
/** A cab like rare.test.js: enough of the game for a ride from the door to the receipt. */
function cab({ done = 5, met = [] } = {}) {
  localStorage.kept = { 'tarifas-guests': JSON.stringify(met), 'tarifas-gift': '9e15' };
  passengers.clear();
  const said = [], notes = [], ends = [], toasts = [], riders = [], none_ = none, f = Object.create(Fares.prototype), car = { x: 0, z: 0, h: 0, v: 0, travel: 0, hits: [], lateral: 0 };
  const row = (to, x, z) => [to, to, x * 10, z * 10, 0, x * 10, z * 10], famous = [row('στη Βουλή', 1500, 0), row('στο Θησείο', 1500, 300), row('στην Πλάκα', 1500, -300), row('στο Νιάρχος', 9000, 0), row('στο Καλλιμάρμαρο', 1500, 600), row('στην Ομόνοια', 1500, -600), row('στο Μικρολίμανο', 1500, 900)];
  const nav = { places: { famous }, edges: [{ i: 0, len: 100, a: 0, b: 0 }], names: { 7: ['Οδός Αριστοτέλους', 'Aristotelous'] }, shut: { off: () => false }, nearest: () => ({ e: { name: 7 }, s: 50, x: 0, z: 0, d: 0 }), under: () => null, offRoad: () => false, at: () => [0, 0, 1, 0] };
  Object.assign(f, {
    t: 100, state: 'free', stopFor: 0, freeAt: 90, hush: 0, queue: [], heard: [], stars: [], money: 10, done, good: 0, shift: 1, empty: 0, signFor: 0, outside: 0, lately: [], asking: null, hail: [], known: [['στο Σύνταγμα', 'Syntagma', 0, 0]], stuck: () => false,
    ways: { plan: () => null }, detour: { update: none }, tape: new Tape(), save: none, guide: none, startTalk: () => said.push('small talk'),
    g: {
      car, nav, people: { setRider: none, send: none, enter: none, path: () => null, walkers: [], actors: [] }, touch: false, first: { on: false }, map: { ride: none, pins: [], offers: [], thess(mark, offers) { this.pins.push(mark); this.offers = offers; } }, clock: { hour: 12, now: 0 }, weather: { rain: 0 }, cabin: { drawMeter: none },
      sound: { cash: () => said.push('cash'), meter: none, door: none, hushNow: none, preload: none, left: 0, recorded: () => true, say(text) { said.push(text); return 2; } },
      hud: { prompt: (s) => s && said.push(s), toast: (s) => toasts.push(s), receipt: (r) => r && (f.paper = r), job: none, stats: none, choices: none, runs: none, subtitle: none, promise: none, thirst: none, rider: (name, special) => riders.push([name, !!special]) },
      record: { note: (n, m) => notes.push([n, m]), board: (R) => { R.from = { t: 0, km: 0, lines: 0 }; }, end: (R, how, paid, last, then) => ends.push([how, paid, then]) },
    },
  });
  f.talk = Object.assign(Object.create(Talk.prototype), { f, g: f.g, can: { plain: true }, tales: [], state: 'idle', mic: { open: none }, leave: none, stop: none, update: none, weigh: () => null, streets: async () => {}, tells: none, note: none, board(R) { R.talk ??= []; } });
  f.answers = new Answers(f), f.refusal = new Refusal(f), f.rare = new Rare(f), f.host = { board() {}, greets: () => false };
  f.workshop = { board: none, update() {}, waits() {}, arrive() {}, end() {} }, f.smell = { board() {}, update() {} }, f.sugar = { board() {}, update() {} }, f.treat = f.admire = { update() {} };
  const go = (secs, v = 8) => { for (let i = 0; i < secs * 10 && f.ride; i++) (car.v = v), (car.x += v / 10), (car.travel += v / 10), (f.t += 0.1), (f.stopFor = v < 0.6 ? f.stopFor + 0.1 : 0), f.converse(0.1), f.state === 'paying' ? f.paying(0.1, v) : f.riding(0.1, v), (car.hits = []); };
  // Somebody in the back, with a known street or the owner himself.
  const with_ = (p) => { p = { look: { kind: [0.87, 1, 0, 0], hair: { r: 0.1 }, top: { set() {} }, legs: { set() {} } }, woman: true, tourist: false, ...p }; f.board((f.p = p)); return r; };
  const r = { f, car, said, notes, ends, toasts, riders, go, with: with_, note: (what) => notes.filter(([n]) => n === what).map(([, m]) => m) };
  return r;
}
const near = (r) => ((r.car.x = r.f.ride.dest.x - Math.min(60, r.f.ride.dest.radius * 0.7)), (r.car.z = r.f.ride.dest.z), r.go(3));
const arrive = (r) => (near(r), r.go(30, 0), r);

test('every ordinary passenger gets a Greek name, shown in the cab and in the ride history', () => {
  const r = cab().with({ street: 7 });
  assert.equal(r.f.ride.pickup, 'Αριστοτέλους');
  assert.equal(Last.prototype.ride(r.f.ride).pickup, 'Αριστοτέλους', 'the pickup street survives a page reload');
  assert.equal(Last.prototype.ride(r.f.ride).p.name, r.f.ride.p.name, 'and so does their name');
  assert.ok(r.f.ride.from && typeof r.f.ride.from === 'object', 'record.board still keeps its own R.from checkpoint');
  arrive(r);
  const [saved] = passengers.list;
  assert.ok(saved && /^[Α-ΩΆΈΉΊΌΎΏΪΫα-ωάέήίόύώϊϋΐΰ]+ [Α-ΩΆΈΉΊΌΎΏΪΫα-ωάέήίόύώϊϋΐΰ]+$/.test(saved.name), saved?.name);
  assert.equal(r.f.ride, null);
  assert.equal(saved.name, saved.name.trim());
  assert.equal(saved.from, 'Αριστοτέλους');
  assert.equal(saved.to.toLocaleUpperCase('el').normalize('NFD').replace(/\u0301/g, '').normalize('NFC'), r.f.paper.to, 'same place as on the receipt');
  assert.ok(saved.stars >= 1 && saved.stars <= 5);
  assert.ok(saved.review.length > 0 && saved.review === r.f.paper.remark);
  assert.equal(saved.special, false);
  assert.equal(saved.city, CITY_NAME);
  assert.ok(r.riders.some(([name, special]) => name === saved.name && !special), 'the name stands in the cab');
  assert.deepEqual(JSON.parse(localStorage.kept[STORE]), passengers.list);
});

test('a tourist passenger gets a foreign name and the English voice, while Greek passengers keep Greek names', () => {
  const savedRandom = Math.random;
  Math.random = () => 0; // foreign pools' first names and surname
  try {
    const r = cab().with({ street: 7, tourist: true });
    const p = r.f.ride.p;
    assert.equal(p.tourist, true);
    assert.equal(p.voice, 'sloane');
    assert.equal(r.f.ride.tourist, true);
    const [first, last] = p.name.split(' ');
    assert.ok(FOREIGN_FEMALE_FIRST.includes(first), p.name);
    assert.ok(FOREIGN_SURNAMES.includes(last), p.name);
    assert.doesNotMatch(p.name, /[Α-Ωα-ω]/, 'no Greek letters in a foreign name');
    assert.ok(r.riders.some(([name]) => name === p.name));
    assert.equal(Last.prototype.ride(r.f.ride).p.name, p.name);
    arrive(r);
    const [saved] = passengers.list;
    assert.equal(saved.name, p.name);
    assert.equal(saved.special, false);

    // an explicit false is respected and never rolled into a tourist, even with Math.random()=0
    Math.random = () => 0;
    const greek = cab().with({ street: 7, tourist: false });
    assert.equal(greek.f.ride.p.tourist, false);
    assert.equal(greek.f.ride.p.voice, 'anna');
    assert.equal(greek.f.ride.tourist, false);
    assert.match(greek.f.ride.p.name, /[Α-Ωα-ω]/);

    // on the first rides of a new driver there are no tourists
    Math.random = () => 0;
    const fresh = cab({ done: 1 }).with({ street: 7, tourist: true });
    assert.equal(fresh.f.ride.p.tourist, false);
    assert.equal(fresh.f.ride.p.voice, 'anna');
    assert.match(fresh.f.ride.p.name, /[Α-Ωα-ω]/);
  } finally {
    Math.random = savedRandom;
  }
});

test('ThessTarifas carries the tourist flag and foreign name to the passenger and the ride', () => {
  const savedRandom = Math.random;
  Math.random = () => 0;
  try {
    const r = cab();
    r.f.ensureThess();
    const req = { id: 'thess-1', name: 'Emma Smith', woman: true, tourist: true, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0 };
    const p = r.f.thessPassenger(req);
    assert.deepEqual([p.name, p.woman, p.tourist], ['Emma Smith', true, true]);
    r.f.board(p);
    assert.equal(r.f.ride.p.tourist, true);
    assert.equal(r.f.ride.p.voice, 'sloane');
    assert.equal(r.f.ride.p.name, 'Emma Smith');
    assert.equal(r.f.ride.tourist, true);

    // a foreign tourist request with no name is named from the foreign pools
    const r2 = cab();
    r2.f.ensureThess();
    const blank = r2.f.thessPassenger({ id: 'thess-2', woman: true, tourist: true, streetId: 7, s: 50, side: 1, x: 150, z: 0 });
    r2.f.board(blank);
    const [first, last] = r2.f.ride.p.name.split(' ');
    assert.ok(FOREIGN_FEMALE_FIRST.includes(first));
    assert.ok(FOREIGN_SURNAMES.includes(last));

    // a Greek request keeps its Greek name and stays non-tourist even with Math.random()=0
    const r3 = cab();
    r3.f.ensureThess();
    const greek = r3.f.thessPassenger({ id: 'thess-3', name: 'Μαρία', woman: true, tourist: false, streetId: 7, s: 50, side: 1, x: 150, z: 0 });
    r3.f.board(greek);
    assert.equal(r3.f.ride.p.name, 'Μαρία');
    assert.equal(r3.f.ride.p.tourist, false);
    assert.equal(r3.f.ride.p.voice, 'anna');
  } finally {
    Math.random = savedRandom;
  }
});

test('the owner Haris Karipidis is rare, gives five stars and ten euros over the meter, and has his own review', () => {
  let special = 0;
  for (let i = 0; i < 200; i++) {
    const r = cab().with({ special: true });
    assert.ok(r.f.ride.p.name === SPECIAL_NAME && r.f.ride.p.special === true);
    if (i % 50 === 0 || i === 199) {
      const before = r.f.money;
      arrive(r);
      const [saved] = passengers.list, paid = r.f.paper;
      assert.equal(saved.name, SPECIAL_NAME);
      assert.equal(saved.special, true);
      assert.equal(saved.stars, SPECIAL.stars);
      assert.equal(saved.tip, SPECIAL.tip);
      assert.equal(paid.stars, SPECIAL.stars);
      assert.equal(paid.tip, SPECIAL.tip);
      assert.equal(paid.remark, words(SPECIAL.line));
      assert.equal(saved.review, words(SPECIAL.line));
      assert.equal(saved.city, CITY_NAME);
      assert.ok(r.f.money - before >= paid.fare + SPECIAL.tip - 0.01, 'the meter plus ten, and whatever else the ride paid');
      assert.ok(r.toasts.some((t) => t.includes(SPECIAL_NAME)), 'his arrival is announced');
      assert.ok(r.riders.some(([name, mark]) => name === SPECIAL_NAME && mark));
      special++;
    }
  }
  assert.ok(special >= 4);
});

test('the history keeps only the newest KEEP rides, newest first, and clears when asked', () => {
  const r = cab();
  for (let i = 0; i < KEEP + 5; i++) passengers.add({ name: `Πελάτης ${i}`, stars: 4, from: 'Α', to: 'Β', review: 'Καλά', fare: 5, tip: 1, at: 1000 + i });
  assert.equal(passengers.list.length, KEEP);
  assert.equal(passengers.list[0].name, `Πελάτης ${KEEP + 4}`);
  assert.equal(passengers.list.at(-1).name, `Πελάτης 5`);
  assert.notEqual(r.f.ride, null);
  passengers.clear();
  assert.deepEqual(passengers.list, []);
  assert.deepEqual(JSON.parse(localStorage.kept[STORE]), []);
});

test('a guest passenger keeps their own name in the history', () => {
  const r = arrive(cab().with({ guest: 'frapes', voice: 'frapes', look: {} }));
  const [saved] = passengers.list;
  assert.equal(saved.guest, 'frapes');
  assert.equal(saved.name, 'Φραπές');
  assert.equal(saved.special, false);
  assert.equal(saved.review, words('frapes0'));
});

test('an unlawful double tariff can be caught: the passenger gets out and leaves one star', () => {
  const savedRandom = Math.random;
  tariff.setMode('double');
  Math.random = () => 0;
  try {
    const r = cab().with({ street: 7 });
    r.f.g.clock.hour = 12;
    r.f.ride.dest.x = r.f.ride.dest.px = 1e5;
    r.go(1, 8);
    assert.equal(r.f.ride.tariffRolled, true);
    assert.ok(r.f.ride.catch > 3 && r.f.ride.catch <= 5);
    r.go(10, 8);
    assert.ok(r.f.ride.quits, 'the passenger said they are getting out');
    r.go(3, 0);
    assert.equal(r.f.ride, null);
    assert.deepEqual(r.f.stars, [1]);
    assert.equal(r.f.money, 10, 'unpaid, with a star');
    assert.ok(r.said.some((l) => /Διπλή ταρίφα|Double fare/.test(l)));
    assert.ok(r.toasts.some((t) => t.includes('διπλή ταρίφα') && t.includes('αστέρι')));
  } finally {
    Math.random = savedRandom;
    tariff.reset();
  }
});

test('a double tariff at night is lawful and the passenger stays', () => {
  const savedRandom = Math.random;
  tariff.setMode('double');
  Math.random = () => 0;
  try {
    const r = cab().with({ street: 7 });
    r.f.g.clock.hour = 2;
    r.f.ride.dest.x = r.f.ride.dest.px = 1e5;
    r.go(15, 8);
    assert.ok(r.f.ride && !r.f.ride.quits);
    assert.deepEqual(r.f.stars, []);
  } finally {
    Math.random = savedRandom;
    tariff.reset();
  }
});

test('ThessTarifas list: pending offers put pickup pins on the map, and only an accepted one puts a passenger in the street', () => {
  const r = cab(), reqA = { id: 'thess-1', name: 'Μαρία', woman: true, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0, remaining: 80, total: 90 };
  const reqB = { id: 'thess-2', name: 'Νίκος', woman: false, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: -1, x: -200, z: 50, remaining: 80, total: 90 };
  r.f.addHailer = () => null;
  const app = { active: null, offers: [reqA, reqB], update() {}, picked() { this.active = null; return reqB; } };
  r.f.thess = app;
  r.f.state = 'free';
  r.f.update(0.1);
  assert.equal(r.f.thessHail, null, 'nobody stands in the street until a request is accepted');
  assert.ok(!r.f.hail.some((p) => p.thess));
  assert.ok(reqA.dest && reqB.dest, 'both requests have their destination chosen for the list');
  assert.deepEqual(r.f.g.map.offers.map((p) => p.el), ['Μαρία', 'Νίκος'], 'the pickup places of the list are on the map');
  assert.equal(r.f.g.map.pins.at(-1), null, 'no destination pin before one is accepted');

  app.active = reqB;
  app.offers = [reqA];
  r.f.update(0.1);
  assert.equal(r.f.thessHail?.thess, 'thess-2');
  assert.deepEqual(r.f.g.map.pins.at(-1), { x: reqB.dest.px, z: reqB.dest.pz, el: 'Προορισμός' });
  assert.deepEqual(r.f.g.map.offers.map((p) => p.el).sort(), ['Μαρία', 'Νίκος'], 'the accepted pickup stays on the map with the pending ones');

  app.offers = [];
  r.f.update(0.1);
  assert.deepEqual(r.f.g.map.offers.map((p) => p.el), ['Νίκος'], 'a rejected request leaves the map');
});

test('ThessTarifas announces its passenger, puts them on the pickup street and they board when the cab stops', () => {
  const r = cab(), req = { id: 'thess-1', name: 'Γιώργος Παπαδόπουλος', woman: false, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0, remaining: 80, total: 90 };
  r.f.addHailer = () => null;
  const app = { request: req, picks: 0, update() {}, picked() { this.picks++; this.request = null; return req; } };
  r.f.thess = app;
  r.f.state = 'free';
  r.f.update(0.1);
  assert.equal(r.f.thessHail.name, req.name);
  assert.deepEqual([r.f.thessHail.thess, r.f.thessHail.street, r.f.thessHail.woman], [req.id, req.streetId, false]);
  assert.ok(r.f.hail.includes(r.f.thessHail));
  assert.ok(r.toasts.some((t) => t.includes('ThessTarifas') && t.includes(req.name) && t.includes(req.street)));
  assert.ok(req.dest && req.dest.el && typeof req.dest === 'object', 'the destination is chosen with the request');
  assert.deepEqual(Object.keys(req.dest).sort(), ['el', 'en', 'px', 'pz', 'x', 'z']);
  assert.ok(Object.values(req.dest).every((v) => typeof v !== 'object'), 'only plain values, no nav internals');
  assert.deepEqual(r.f.g.map.pins.at(-1), { x: req.dest.px, z: req.dest.pz, el: 'Προορισμός' }, 'the destination pin is on the map');
  r.car.x = req.x - 12;
  r.car.z = req.z;
  r.f.update(0.1);
  assert.equal(app.picks, 1);
  assert.equal(r.f.state, 'boarding');
  assert.equal(r.f.p.name, req.name);
  assert.equal(r.f.thessHail, null);
  assert.equal(r.f.g.map.pins.at(-1), null, 'the pending pin becomes the ride mark');
  assert.ok(!r.f.hail.some((p) => p.thess === req.id));
  assert.ok(r.said.some((t) => t.startsWith('ThessTarifas:')));
});

test('ThessTarifas: pulling away while boarding drops the app passenger and never leaves a ghost', () => {
  const r = cab(), req = { id: 'thess-1', name: 'Γιώργος Παπαδόπουλος', woman: false, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0, remaining: 80, total: 90 };
  r.f.addHailer = () => null;
  const app = { request: req, picks: 0, update() {}, picked() { this.picks++; this.request = null; return req; } };
  r.f.thess = app;
  r.f.state = 'free';
  r.f.update(0.1);
  r.car.x = req.x - 12;
  r.car.z = req.z;
  r.f.update(0.1);
  assert.equal(r.f.state, 'boarding');
  r.car.v = 8;
  r.f.update(0.1);
  assert.equal(r.f.state, 'free');
  assert.equal(r.f.p, null);
  assert.equal(r.f.thessHail, null);
  assert.equal(r.f.thessDests.size, 0, 'the chosen destination is forgotten too');
  assert.equal(r.f.g.map.pins.at(-1), null, 'and its pin goes');
  assert.ok(!r.f.hail.some((p) => p.thess === req.id));
  assert.ok(!r.f.g.people.actors.some((p) => p.thess === req.id), 'no actor is left standing for a consumed request');
  // the next request brings its own passenger and cannot be consumed by an old one
  app.request = { ...req, id: 'thess-2', x: 160 };
  r.f.update(0.1);
  assert.equal(r.f.thessHail?.thess, 'thess-2');
  assert.deepEqual(r.f.hail.filter((p) => p.thess).map((p) => p.thess), ['thess-2']);
});

test('ThessTarifas chooses the destination before pickup, and the same destination is given to the ride', () => {
  const r = cab(), req = { id: 'thess-1', name: 'Γιώργος Παπαδόπουλος', woman: false, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0, remaining: 80, total: 90 };
  r.f.addHailer = () => null;
  const app = { request: req, update() {}, picked() { this.request = null; return req; } };
  r.f.thess = app;
  r.f.state = 'free';
  r.f.update(0.1);
  const dest = req.dest, chosen = r.f.thessDests.get(req.id);
  assert.ok(dest.el && Number.isFinite(dest.px) && Number.isFinite(dest.pz));
  assert.deepEqual(r.f.g.map.pins.at(-1), { x: dest.px, z: dest.pz, el: 'Προορισμός' });
  assert.deepEqual(r.f.g.map.offers, [{ x: req.x, z: req.z, el: req.name }], 'the pickup place is on the map too');
  r.car.x = req.x - 12;
  r.car.z = req.z;
  r.f.update(0.1);
  assert.equal(r.f.state, 'boarding');
  assert.equal(r.f.g.map.pins.at(-1), null);
  r.f.board(r.f.p);
  assert.equal(r.f.ride.dest.el, dest.el);
  assert.equal(r.f.ride.dest.px, dest.px);
  assert.equal(r.f.thessDests.size, 0);
  assert.equal(chosen.el, dest.el);
  assert.equal(r.f.g.map.pins.at(-1), null);
});

test('ThessTarifas destination waits for map pieces, is cleared on cancel, and stale results are ignored', async () => {
  const wait = () => new Promise((ok) => setTimeout(ok, 0));
  const r = cab(), req = { id: 'thess-1', name: 'Γιώργος', woman: false, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0, remaining: 80, total: 90 };
  r.f.addHailer = () => null;
  const app = { request: req, update() {}, picked() { this.request = null; return req; } };
  r.f.thess = app;
  r.f.state = 'free';
  const holds = [], pending = [];
  const pieces = {
    along: (dest, legs) => ({ dest, legs }),
    hold(name, spots) {
      holds.push([name, spots]);
      if (name !== 'thess:thess-1' || spots === null) return Promise.resolve();
      return new Promise((resolve, reject) => pending.push({ resolve, reject }));
    },
    doors: async () => [],
  };
  r.f.g.pieces = pieces;
  r.f.choosing = function* (far) {
    assert.equal(far, true);
    yield [{ x: 1500, z: 0 }];
    return { el: 'στη Βουλή', en: 'Parliament', x: 150, z: 0, px: 152, pz: 4, ask: ['Πηγαίνετε στη Βουλή.', 'Parliament, please.'] };
  };
  r.f.update(0.1);
  assert.equal(req.dest, undefined, 'not yet, while the streets are coming');
  assert.equal(r.f.g.map.pins.at(-1), null);
  assert.equal(pending.length, 1);
  assert.equal(holds.at(-1)[0], 'thess:thess-1');
  pending[0].resolve();
  await wait();
  assert.equal(pending.length, 2, 'the final streets are held too');
  assert.equal(req.dest, undefined);
  pending[1].resolve();
  await wait();
  assert.equal(req.dest.el, 'στη Βουλή');
  assert.equal(req.dest.px, 152);
  r.f.update(0.1);
  assert.deepEqual(r.f.g.map.pins.at(-1), { x: 152, z: 4, el: 'Προορισμός' });

  // cancel while the first streets are still coming: drop the plan and ignore the late answer
  const r2 = cab(), req2 = { id: 'thess-2', name: 'Γιώργος', woman: false, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0, remaining: 80, total: 90 };
  r2.f.addHailer = () => null;
  const app2 = { request: req2, update() {}, picked() { this.request = null; return req2; } };
  r2.f.thess = app2;
  r2.f.state = 'free';
  const pending2 = [], holds2 = [];
  r2.f.g.pieces = {
    along: (dest, legs) => ({ dest, legs }),
    hold(name, spots) {
      holds2.push([name, spots]);
      if (name !== 'thess:thess-2' || spots === null) return Promise.resolve();
      return new Promise((resolve) => pending2.push(resolve));
    },
    doors: async () => [],
  };
  r2.f.choosing = function* () { yield [{ x: 1500, z: 0 }]; return { el: 'στη Βουλή', en: 'Parliament', x: 150, z: 0, px: 152, pz: 4 }; };
  r2.f.update(0.1);
  app2.request = null;
  r2.f.update(0.1);
  assert.equal(r2.f.thessPlans.size, 0);
  assert.ok(holds2.some(([name, spots]) => name === 'thess:thess-2' && spots === null), 'the piece hold is released');
  assert.equal(r2.f.g.map.pins.at(-1), null);
  pending2[0]();
  await wait();
  assert.equal(req2.dest, undefined, 'the late choice does not land on a cancelled request');
  assert.equal(r2.f.thessDests.size, 0);
});

test('ThessTarifas destination failure releases the hold and retries later', async () => {
  const wait = () => new Promise((ok) => setTimeout(ok, 0));
  const r = cab(), req = { id: 'thess-1', name: 'Γιώργος', woman: false, street: 'Οδός Αριστοτέλους', streetId: 7, s: 50, side: 1, x: 150, z: 0, remaining: 80, total: 90 };
  r.f.addHailer = () => null;
  const app = { request: req, update() {}, picked() { this.request = null; return req; } };
  r.f.thess = app;
  r.f.state = 'free';
  const holds = [];
  r.f.g.pieces = {
    along: (dest, legs) => ({ dest, legs }),
    hold(name, spots) {
      holds.push([name, spots]);
      if (name !== 'thess:thess-1' || spots === null) return Promise.resolve();
      return Promise.reject(new Error('bad piece'));
    },
    doors: async () => [],
  };
  r.f.choosing = function* () { yield [{ x: 1500, z: 0 }]; return { el: 'στη Βουλή', en: 'Parliament', x: 150, z: 0, px: 152, pz: 4 }; };
  r.f.update(0.1);
  await wait();
  assert.equal(r.f.thessPlans.size, 0);
  assert.ok(r.f.thessRetries.get('thess-1') > r.f.t);
  assert.ok(holds.some(([name, spots]) => name === 'thess:thess-1' && spots === null));
  assert.equal(req.dest, undefined);
});

test('switching to a lawful tariff or night cancels a pending double-fare catch', () => {
  const savedRandom = Math.random;
  tariff.setMode('double');
  Math.random = () => 0;
  try {
    const r = cab().with({ street: 7 });
    r.f.g.clock.hour = 12;
    r.f.ride.dest.x = r.f.ride.dest.px = 1e5;
    r.go(1, 8);
    assert.ok(r.f.ride.catch > 0);
    tariff.setMode('single');
    r.go(15, 8);
    assert.ok(r.f.ride && !r.f.ride.quits);
    assert.equal(r.f.ride.catch, null);
    assert.deepEqual(r.f.stars, []);

    tariff.setMode('double');
    const n = cab().with({ street: 7 });
    n.f.g.clock.hour = 12;
    n.f.ride.dest.x = n.f.ride.dest.px = 1e5;
    n.go(1, 8);
    assert.ok(n.f.ride.catch > 0);
    n.f.g.clock.hour = 2; // double fare is lawful at night
    n.go(1, 8);
    assert.equal(n.f.ride.catch, null);
    assert.ok(!n.f.ride.quits);
    assert.deepEqual(n.f.stars, []);
  } finally {
    Math.random = savedRandom;
    tariff.reset();
  }
});

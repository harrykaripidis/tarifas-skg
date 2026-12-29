// «ThessTarifas»: the phone app that brings pickups, driven here with a fake clock, fake nav and fake storage.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const initial = new Map();
globalThis.localStorage = {
  getItem: (k) => (initial.has(k) ? initial.get(k) : null),
  setItem: (k, v) => void initial.set(k, String(v)),
  removeItem: (k) => void initial.delete(k),
};
const { STORE, FIRST_WAIT, WAIT, MAX_PENDING, TOURIST, RANGE, ThessTarifas, thess } = await import('./thess.js');
const { randomName } = await import('./passengers.js');

/** An in-memory localStorage. */
const memory = (start = {}) => {
  const data = new Map(Object.entries(start));
  return {
    data,
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => void data.set(k, String(v)),
    removeItem: (k) => void data.delete(k),
  };
};

const CAR = { x: 100, z: -40, h: 0 };
const EDGE = { i: 7, main: 1, cls: 3, name: 'egnatia', len: 120 };

/** A nav whose nearest street is whatever the test gives back. */
const navWith = ({ nearest, names = { egnatia: ['Εγνατία'] }, shut = { off: () => false } } = {}) => ({
  names,
  shut,
  nearest: nearest ?? ((x, z) => ({ e: EDGE, d: 0, s: 30, x, z })),
});

const world = (nav = navWith()) => ({ car: CAR, nav });

const make = (rng = () => 0, storage = memory()) => new ThessTarifas({ storage, rng });

/** A fixed list of rng values, then fallback. */
const scripted = (values, fallback = 0) => {
  let i = 0;
  return () => (i < values.length ? values[i++] : fallback);
};

/** A small deterministic generator. */
const seeded = (seed) => {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
};

/** Switch on and let FIRST_WAIT pass. */
const arrive = (t, nav = navWith()) => {
  t.set(true);
  return t.update(FIRST_WAIT, world(nav));
};

test('exports the contract and starts off', () => {
  assert.equal(STORE, 'tarifas-thesstarifas');
  assert.equal(FIRST_WAIT, 5);
  assert.deepEqual(WAIT, [7, 13]);
  assert.equal(MAX_PENDING, 12);
  assert.equal(TOURIST, 0.25);
  assert.deepEqual(RANGE, [220, 650]);
  const t = make();
  assert.equal(t.on, false);
  assert.equal(t.request, null);
  assert.equal(t.active, null);
  assert.deepEqual(t.offers, []);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(t.revision, 0);
  assert.ok(thess instanceof ThessTarifas);
});

test('toggle and set persist; a new instance loads the switch', () => {
  const storage = memory();
  const t = new ThessTarifas({ storage, rng: () => 0 });
  assert.equal(t.toggle(), true);
  assert.equal(t.on, true);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(storage.data.get(STORE), '1');

  const again = new ThessTarifas({ storage, rng: () => 0 });
  assert.equal(again.on, true);
  assert.equal(again.wait, FIRST_WAIT);
  assert.equal(again.request, null);
  assert.equal(again.set(false), false);
  assert.equal(storage.data.get(STORE), '0');
  assert.equal(new ThessTarifas({ storage }).on, false);
  assert.equal(again.set(true), true);
  assert.equal(again.set(true), true);
  assert.equal(again.on, true);
  assert.equal(new ThessTarifas({ storage }).on, true);

  // only the exact stored '1' means on
  assert.equal(new ThessTarifas({ storage: memory({ [STORE]: 'true' }) }).on, false);
  assert.equal(new ThessTarifas({ storage: memory({ [STORE]: 'yes' }) }).on, false);
  assert.equal(new ThessTarifas({ storage: memory({ [STORE]: '1' }) }).on, true);

  // switching off clears an active request and keeps everything quiet
  const store2 = memory();
  const busy = new ThessTarifas({ storage: store2, rng: () => 0 });
  const req = arrive(busy);
  assert.ok(req);
  const rev = busy.revision;
  assert.equal(busy.set(false), false);
  assert.equal(busy.on, false);
  assert.equal(busy.request, null);
  assert.deepEqual(busy.offers, []);
  assert.equal(busy.revision, rev + 1);
  assert.equal(store2.data.get(STORE), '0');
  assert.equal(busy.update(1000, world()), null);
  assert.equal(busy.revision, rev + 1);
  assert.equal(new ThessTarifas({ storage: store2 }).on, false);

  // and on again starts a fresh FIRST_WAIT with no old request
  assert.equal(busy.set(true), true);
  assert.equal(busy.wait, FIRST_WAIT);
  assert.equal(busy.request, null);
  assert.equal(busy.update(FIRST_WAIT - 1, world()), null);
  assert.ok(busy.update(1, world()));
});

test('missing or broken storage never throws', () => {
  for (const storage of [null, {}, { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } }]) {
    const t = new ThessTarifas({ storage, rng: () => 0 });
    assert.equal(t.on, false);
    assert.equal(t.toggle(), true);
    assert.equal(t.on, true);
    assert.equal(t.set(false), false);
    assert.equal(t.on, false);
  }

  const saved = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  try {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('blocked'); } });
    const blocked = new ThessTarifas({ rng: () => 0 });
    assert.equal(blocked.on, false);
    assert.equal(blocked.toggle(), true);
    assert.equal(blocked.on, true);

    delete globalThis.localStorage;
    const gone = new ThessTarifas({ rng: () => 0 });
    assert.equal(gone.on, false);
    assert.equal(gone.toggle(), true);
    assert.equal(gone.on, true);

    const store = memory();
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: store });
    const dflt = new ThessTarifas();
    dflt.set(true);
    assert.equal(store.data.get(STORE), '1');
    assert.equal(new ThessTarifas().on, true);
  } finally {
    if (saved) Object.defineProperty(globalThis, 'localStorage', saved);
    else delete globalThis.localStorage;
  }
});

test('while off nothing happens; playing false and bad dt freeze timers', () => {
  const t = make();
  for (let i = 0; i < 20; i++) assert.equal(t.update(100, world()), null);
  assert.equal(t.request, null);
  assert.equal(t.revision, 0);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(t.update(100), null);

  t.set(true);
  const rev = t.revision;
  assert.equal(t.update(100, { ...world(), playing: false }), null);
  assert.equal(t.request, null);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(t.revision, rev);
  for (const dt of [0, -3, NaN, Infinity, -Infinity, undefined, '3']) assert.equal(t.update(dt, world()), null);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(t.revision, rev);

  const req = t.update(FIRST_WAIT, world());
  assert.ok(req);
  const shown = { ...req };
  assert.equal(t.update(1000, { ...world(), playing: false }), req);
  assert.deepEqual(req, shown);
  assert.equal(t.revision, rev + 1);
});

test('after FIRST_WAIT a valid pickup request arrives once', () => {
  const queries = [];
  const nav = navWith({
    nearest: (x, z, r) => {
      queries.push([x, z, r]);
      return { e: EDGE, d: 0, s: 30, x, z };
    },
  });
  const t = make(() => 0);
  assert.equal(t.set(true), true);
  assert.equal(t.revision, 1);
  assert.equal(t.update(FIRST_WAIT - 0.5, world(nav)), null);
  assert.equal(t.revision, 1);
  assert.equal(t.wait, 0.5);
  const req = t.update(0.5, world(nav));
  assert.ok(req);
  assert.deepEqual(t.offers, [req]);
  assert.equal(t.active, null);
  assert.equal(t.request, null);
  assert.equal(t.on, true);
  assert.equal(t.revision, 2);
  assert.ok(t.wait >= WAIT[0] && t.wait <= WAIT[1]);
  assert.equal(req.id, 'thess-1');
  assert.equal(req.street, 'Εγνατία');
  assert.equal(req.streetId, 'egnatia');
  assert.equal(req.s, 30);
  assert.equal(req.side, 1);
  assert.equal(req.woman, true);
  assert.equal(req.tourist, false, 'rng()=0 is a Greek woman');
  assert.equal(req.name, randomName(true, () => 0));
  assert.ok(!('remaining' in req) && !('total' in req), 'a request has no deadline');
  const d = Math.hypot(req.x - CAR.x, req.z - CAR.z);
  assert.ok(d >= RANGE[0] && d <= RANGE[1], `distance ${d}`);
  assert.deepEqual(queries[0], [CAR.x + RANGE[0], CAR.z, 80]);

  // the wait after the first is not eaten by the same step, and nothing about the request ticks down
  const same = t.update(1, world(nav));
  assert.equal(same, req);
  assert.equal(t.offers.length, 1);
  assert.equal(t.offers[0], req);
  assert.equal(t.revision, 2);
  assert.equal(t.wait, WAIT[0] - 1);
});

test('pickup selection respects the street filter and distance limits', () => {
  const run = (nav, rng = () => 0) => {
    const t = make(rng);
    const req = arrive(t, nav);
    return { t, req };
  };

  // accepted streets: cls 3, 4, missing (defaults to 3), and even a main road lower class
  for (const extra of [{ cls: 3 }, { cls: 4 }, { cls: undefined }, { cls: 0 }]) {
    const e = { ...EDGE, ...extra };
    if ('cls' in extra && extra.cls === undefined) delete e.cls;
    const nav = navWith({ nearest: (x, z, r, ok) => (ok(e) ? { e, d: 0, s: 12, x, z } : null) });
    const { req, t } = run(nav);
    assert.ok(req, JSON.stringify(extra));
    assert.equal(req.streetId, 'egnatia');
    assert.equal(t.revision, 2);
  }

  // rejected streets: not main, class 5, short, no name
  for (const extra of [{ main: 0 }, { main: undefined }, { cls: 5 }, { len: 24 }, { len: 0 }, { name: '' }]) {
    const e = { ...EDGE, ...extra };
    if ('main' in extra && extra.main === undefined) delete e.main;
    let calls = 0;
    const nav = navWith({
      nearest: (x, z, r, ok) => {
        calls++;
        return ok(e) ? { e, d: 0, s: 12, x, z } : null;
      },
    });
    const { req, t } = run(nav);
    assert.equal(req, null, JSON.stringify(extra));
    assert.equal(t.revision, 1);
    assert.equal(t.wait, 5);
    assert.equal(calls, 40);
  }

  // a street closing soon is skipped, and the filter asks with 60 seconds
  const asked = [];
  const shut = {
    off: (e, secs) => {
      asked.push([e, secs]);
      return e === EDGE;
    },
  };
  const closedNav = navWith({
    shut,
    nearest: (x, z, r, ok) => (ok(EDGE) ? { e: EDGE, d: 0, s: 12, x, z } : null),
  });
  const closed = run(closedNav);
  assert.equal(closed.req, null);
  assert.ok(asked.length === 40 && asked.every(([e, secs]) => e === EDGE && secs === 60));

  // no shut helper at all is fine
  const openNav = {
    names: { egnatia: ['Εγνατία'] },
    nearest: (x, z, r, ok) => (ok(EDGE) ? { e: EDGE, d: 0, s: 12, x, z } : null),
  };
  assert.ok(run(openNav).req);

  // a hit under 120 m from the cab is skipped, exactly 120 m is accepted
  let nearCalls = 0;
  const near = run(navWith({
    nearest: () => {
      nearCalls++;
      return { e: EDGE, d: 0, s: 12, x: CAR.x, z: CAR.z };
    },
  }));
  assert.equal(near.req, null);
  assert.equal(near.t.wait, 5);
  assert.equal(nearCalls, 40);
  assert.ok(run(navWith({ nearest: (x, z) => ({ e: EDGE, d: 0, s: 12, x: CAR.x + 120, z: CAR.z }) })).req);

  // hit.d over 80 m is skipped, exactly 80 m is accepted
  assert.equal(run(navWith({ nearest: (x, z) => ({ e: EDGE, d: 80.5, s: 12, x, z }) })).req, null);
  assert.ok(run(navWith({ nearest: (x, z) => ({ e: EDGE, d: 80, s: 12, x, z }) })).req);

  // a street without a usable display name is skipped
  for (const names of [{}, { egnatia: [] }, { egnatia: [''] }, { egnatia: ['   '] }]) {
    const out = run(navWith({ names, nearest: (x, z) => ({ e: EDGE, d: 0, s: 12, x, z }) }));
    assert.equal(out.req, null);
    assert.equal(out.t.wait, 5);
  }
});

test('when no pickup is found update retries later without crashing', () => {
  const t = make(() => 0);
  let calls = 0;
  const empty = {
    names: { egnatia: ['Εγνατία'] },
    nearest: () => {
      calls++;
      return null;
    },
  };
  t.set(true);
  assert.equal(t.update(FIRST_WAIT, world(empty)), null);
  assert.equal(t.request, null);
  assert.equal(t.revision, 1);
  assert.equal(t.wait, 5);
  assert.equal(calls, 40);

  assert.equal(t.update(4.5, world(empty)), null);
  assert.equal(calls, 40);
  assert.equal(t.wait, 0.5);
  assert.equal(t.update(0.5, world(empty)), null);
  assert.equal(calls, 80);
  assert.equal(t.wait, 5);
  assert.equal(t.revision, 1);

  const req = t.update(5, world());
  assert.ok(req);
  assert.equal(req.id, 'thess-1');
  assert.equal(t.revision, 2);

  // missing nav or car, or a nav with bogus hits, also just waits and retries
  const lonely = make(() => 0);
  lonely.set(true);
  assert.equal(lonely.update(FIRST_WAIT, { car: CAR }), null);
  assert.equal(lonely.wait, 5);
  assert.equal(lonely.update(FIRST_WAIT, { nav: empty }), null);
  assert.equal(lonely.wait, 5);

  const noWorld = make(() => 0);
  noWorld.set(true);
  assert.equal(noWorld.update(FIRST_WAIT), null);
  assert.equal(noWorld.wait, 5);

  const bogus = navWith({ nearest: () => ({ e: EDGE, d: 0, s: NaN, x: NaN, z: NaN }) });
  const b = make(() => 0);
  assert.equal(arrive(b, bogus), null);
  assert.equal(b.wait, 5);
});

test('a pending request never expires and stays in the list until accepted or rejected', () => {
  const t = make(() => 0);
  const req = arrive(t);
  assert.ok(req);
  assert.ok(!('remaining' in req) && !('total' in req));
  t.wait = 1e9; // no new request while time passes
  assert.equal(t.update(1e6, world()), req);
  assert.equal(t.request, null);
  assert.deepEqual(t.offers, [req]);
  assert.equal(t.revision, 2);
  assert.ok(!('remaining' in req), 'no countdown is kept');

  // when the next request comes, the old one is still in the list
  t.wait = 0.5;
  assert.equal(t.update(0.5, world()), req, 'the oldest is still the current request');
  assert.equal(t.offers.length, 2);
  assert.equal(t.offers[0], req);
  assert.equal(t.offers[1].id, 'thess-2');
  assert.equal(t.revision, 3);
});

test('accept and reject: more pending requests up to the cap, and choosing another swaps the active one back to the list', () => {
  const t = make(() => 0);
  t.set(true);
  const first = t.update(FIRST_WAIT, world());
  assert.deepEqual(t.offers, [first]);
  assert.equal(t.active, null);
  assert.equal(t.request, null);
  assert.equal(t.revision, 2);
  assert.equal(t.accept('nope'), null);
  assert.equal(t.reject('nope'), null);

  // requests keep coming up to MAX_PENDING and none of them expire
  for (let i = 2; i <= MAX_PENDING; i++) {
    t.update(WAIT[0], world());
    assert.equal(t.offers.at(-1)?.id, `thess-${i}`);
  }
  assert.equal(t.offers.length, MAX_PENDING);
  assert.ok(MAX_PENDING >= 10, 'plenty of requests on the phone');
  assert.ok(t.offers.every((r) => !('remaining' in r) && !('total' in r)));
  const revFull = t.revision;
  t.update(WAIT[0], world());
  assert.equal(t.offers.length, MAX_PENDING, 'the list stays at its cap while full');
  assert.equal(t.offers.at(-1)?.id, `thess-${MAX_PENDING}`);
  assert.equal(t.revision, revFull);

  const chosen = t.offers[1], rev = t.revision;
  assert.equal(t.accept(chosen.id), chosen);
  assert.equal(t.active, chosen);
  assert.equal(t.request, chosen);
  assert.ok(!('remaining' in chosen));
  assert.equal(t.offers.length, MAX_PENDING - 1);
  assert.equal(t.revision, rev + 1);
  assert.equal(t.accept(chosen.id), null, 'the active request is no longer in the pending list');

  const other = t.offers[0], beforeSwap = t.revision;
  assert.equal(t.accept(other.id), other);
  assert.equal(t.active, other);
  assert.equal(t.request, other);
  assert.equal(t.offers.length, MAX_PENDING - 1);
  assert.equal(t.offers[0], chosen, 'the one accepted before goes back to the list');
  assert.ok(!('remaining' in chosen));
  assert.equal(t.revision, beforeSwap + 1);

  const dropped = t.offers[2], beforeDrop = t.revision;
  assert.equal(t.reject(dropped.id), dropped);
  assert.equal(t.offers.includes(dropped), false);
  assert.equal(t.revision, beforeDrop + 1);
  assert.equal(t.reject(dropped.id), null);

  const beforeNew = t.revision;
  t.update(t.wait, world());
  assert.equal(t.offers.at(-1)?.id, `thess-${MAX_PENDING + 1}`, 'a slot freed by rejecting lets the next request in');
  assert.equal(t.offers.length, MAX_PENDING - 1);
  assert.equal(t.revision, beforeNew + 1);

  const pending = t.offers.length;
  assert.equal(t.cancel(), other);
  assert.equal(t.active, null);
  assert.equal(t.request, null);
  assert.equal(t.offers.length, pending, 'pending requests stay after cancelling the active one');
  assert.ok(t.wait >= WAIT[0] && t.wait <= WAIT[1]);
  assert.equal(t.cancel(), null);
  assert.equal(t.picked(), null);

  // a new request may still come while one is active
  const again = make(() => 0);
  assert.equal(arrive(again)?.id, 'thess-1');
  again.accept('thess-1');
  assert.equal(again.update(WAIT[0], world())?.id, 'thess-1', 'the active one stays the current request');
  assert.equal(again.offers[0]?.id, 'thess-2', 'and a new offer arrives while it is active');
});

test('picked and cancel clear the active request and reschedule in WAIT', () => {
  const waits = new Set();
  for (let seed = 1; seed <= 20; seed++) {
    const t = make(seeded(seed));
    const req = arrive(t);
    assert.ok(req);
    assert.equal(t.accept(req.id), req);
    const rev = t.revision;

    const old = t.picked();
    assert.equal(old, req);
    assert.equal(t.request, null);
    assert.equal(t.active, null);
    assert.equal(t.on, true);
    assert.equal(t.revision, rev + 1);
    assert.ok(t.wait >= WAIT[0] && t.wait <= WAIT[1], `wait ${t.wait}`);
    waits.add(t.wait);

    // nothing to pick or cancel: no change, no bump
    assert.equal(t.picked(), null);
    assert.equal(t.cancel(), null);
    assert.equal(t.revision, rev + 1);
    assert.equal(t.wait >= WAIT[0] && t.wait <= WAIT[1], true);

    const w = t.wait;
    assert.equal(t.update(w - 0.5, world()), null);
    const next = t.update(0.6, world());
    assert.ok(next);
    assert.equal(next.id, 'thess-2');
    assert.equal(t.revision, rev + 2);
    assert.equal(t.accept(next.id), next);

    const before = t.revision;
    assert.equal(t.cancel(), next);
    assert.equal(t.request, null);
    assert.equal(t.on, true);
    assert.equal(t.revision, before + 1);
    assert.ok(t.wait >= WAIT[0] && t.wait <= WAIT[1]);
    assert.equal(t.update(t.wait, world())?.id, 'thess-3');
  }
  assert.ok(waits.size > 5, `only ${waits.size} distinct waits`);
});

test('riding clears an active request and restarts FIRST_WAIT after the ride', () => {
  const t = make(() => 0);
  const req = arrive(t);
  assert.ok(req);
  const rev = t.revision;

  assert.equal(t.update(3, { ...world(), riding: true }), null);
  assert.equal(t.request, null);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(t.revision, rev + 1);

  // stays paused for the whole ride
  for (let i = 0; i < 5; i++) assert.equal(t.update(100, { ...world(), riding: true }), null);
  assert.equal(t.request, null);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(t.revision, rev + 1);

  // after the ride the next request takes FIRST_WAIT
  assert.equal(t.update(FIRST_WAIT - 0.5, world()), null);
  const next = t.update(0.6, world());
  assert.ok(next);
  assert.equal(next.id, 'thess-2');

  // riding during a wait also resets it to FIRST_WAIT, without a revision bump
  t.accept(next.id);
  t.picked();
  const burn = WAIT[0] / 2;
  t.update(burn, world());
  assert.equal(t.wait, WAIT[0] - burn);
  const before = t.revision;
  assert.equal(t.update(0.1, { ...world(), riding: true }), null);
  assert.equal(t.wait, FIRST_WAIT);
  assert.equal(t.revision, before);
  assert.equal(t.update(FIRST_WAIT - 0.5, world()), null);
  assert.equal(t.update(0.6, world())?.id, 'thess-3');
});

test('large dt adds at most one request per step and never eats the wait', () => {
  const t = make(() => 0);
  t.set(true);
  const first = t.update(10000, world());
  assert.ok(first);
  assert.equal(first.id, 'thess-1');
  assert.ok(!('remaining' in first));
  assert.equal(t.revision, 2);
  assert.deepEqual(t.offers, [first]);
  assert.equal(t.request, null);
  assert.equal(t.wait, WAIT[0]);

  // the wait that was just set is not eaten by that same step; the next huge step adds just one more
  const second = t.update(10000, world());
  assert.equal(second, first);
  assert.equal(t.offers.length, 2);
  assert.equal(t.offers[0], first, 'older requests never expire');
  assert.equal(t.offers[1].id, 'thess-2');
  assert.equal(t.revision, 3);
  assert.equal(t.wait, WAIT[0]);
});

test('rng drives pickup position, gender, name, side and ids deterministically', () => {
  const run = (rng) => {
    let calls = 0;
    // the first three candidates find nothing, the fourth does
    const nav = navWith({ nearest: (x, z) => (++calls >= 4 ? { e: EDGE, d: 0, s: 30, x, z } : null) });
    const t = new ThessTarifas({ storage: memory(), rng });
    const req = arrive(t, nav);
    return { t, req, calls };
  };
  const a = run(seeded(12345));
  const b = run(seeded(12345));
  const c = run(seeded(54321));
  assert.ok(a.req && b.req && c.req);
  assert.equal(a.calls, 4);
  assert.deepEqual(a.req, b.req);
  assert.notDeepEqual(a.req, c.req);
  const d = Math.hypot(a.req.x - CAR.x, a.req.z - CAR.z);
  assert.ok(d >= RANGE[0] && d <= RANGE[1], `distance ${d}`);
  assert.equal(a.req.id, 'thess-1');

  // rng = () => 0 is the lowest corner: angle 0, distance RANGE[0], woman, first names, side 1
  const zero = run(() => 0);
  assert.ok(zero.req);
  assert.deepEqual([zero.req.x, zero.req.z], [CAR.x + RANGE[0], CAR.z]);
  assert.equal(zero.req.woman, true);
  assert.equal(zero.req.side, 1);
  assert.equal(zero.req.name, randomName(true, () => 0));

  // rng = () => 1 stays inside RANGE
  const high = new ThessTarifas({ storage: memory(), rng: () => 1 });
  const far = arrive(high);
  assert.ok(far);
  assert.ok(Math.abs(Math.hypot(far.x - CAR.x, far.z - CAR.z) - RANGE[1]) < 1e-9);

  // a man's name from the same rng the module was given, with no tourist roll for men
  const t = make(scripted([0, 0, 0.9, 0.4, 0.6, 0]));
  const man = arrive(t);
  assert.ok(man);
  assert.equal(man.woman, false);
  assert.equal(man.tourist, false);
  assert.equal(man.side, 1);
  assert.equal(man.name, randomName(false, scripted([0.4, 0.6])));

  // a woman rolled as a tourist gets a foreign name, chosen with the request
  const tourist = arrive(make(scripted([0, 0, 0.1, 0.9, 0.4, 0.6, 0])));
  assert.ok(tourist);
  assert.equal(tourist.woman, true);
  assert.equal(tourist.tourist, true);
  assert.equal(tourist.name, randomName(true, scripted([0.4, 0.6]), true));
  assert.doesNotMatch(tourist.name, /[Α-Ωα-ω]/);

  // a woman whose roll stays low is Greek
  const greekWoman = arrive(make(scripted([0, 0, 0.1, 0.1, 0.4, 0.6, 0])));
  assert.equal(greekWoman.tourist, false);
  assert.equal(greekWoman.name, randomName(true, scripted([0.4, 0.6])));

  // on the first rides (greek: true) nobody is a tourist and the roll is not even made
  const early = make(scripted([0, 0, 0.1, 0.9, 0.4, 0.6, 0]));
  early.set(true);
  const greekReq = early.update(FIRST_WAIT, { ...world(), greek: true });
  assert.ok(greekReq);
  assert.equal(greekReq.woman, true);
  assert.equal(greekReq.tourist, false);
  assert.equal(greekReq.name, randomName(true, scripted([0.9, 0.4])));

  // ids increment per request and Math.random is never touched when rng is given
  const real = Math.random;
  Math.random = () => {
    throw new Error('Math.random used');
  };
  try {
    const z = make(() => 0);
    assert.equal(arrive(z)?.id, 'thess-1');
    z.accept('thess-1');
    z.picked();
    z.update(z.wait, world());
    assert.equal(z.update(FIRST_WAIT, world())?.id, 'thess-2');
    z.accept('thess-2');
    z.cancel();
    z.update(z.wait, world());
    assert.equal(z.update(FIRST_WAIT, world())?.id, 'thess-3');
  } finally {
    Math.random = real;
  }
});

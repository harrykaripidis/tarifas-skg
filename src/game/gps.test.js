// The GPS: it leads where the passenger wants to go, or to the pin of a driver with an empty cab, finds a new way when somebody turns elsewhere, and knows when it is there.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { everything } from '../../tools/dividers.mjs';
import { BANS } from '../cities/athens/bans.js';
import { Gps, Lead } from './gps.js';
import { Way } from './way.js';

const nav = everything(), known = nav.places.famous.map((f) => [f[0], f[1], f[2] / 10, f[3] / 10]), STEP = 4; // metres
const spot = (x, z) => { const n = nav.nearest(x, z, 200, (e) => e.main && e.cls < 5), [, , dx, dz] = nav.at(n.e, n.s); return { x: n.x, z: n.z, px: n.x + 5, pz: n.z, e: n.e, s: n.s, en: '', h: Math.atan2(dz, dx) }; };
function cab(x, z) {
  const notes = [], holds = [], { h, ...at } = spot(x, z), car = { x: at.x, z: at.z, h, travel: 0 };
  const game = { nav, car, record: { note: (...n) => notes.push(n) }, fares: { ways: new Way(nav, known), ride: null }, pieces: { along: () => [], hold: async (name, l) => void holds.push([name, !!l]) } }, gps = new Gps(game, BANS);
  const wait = (secs) => { for (let t = 0; t < secs; t += 0.1) gps.update(0.1); };
  /** Drives along what it draws, as far as so many metres. */
  const drive = (metres) => {
    let l = [], i = 2, route;
    for (let gone = 0; gone < metres && gps.plan; gone += STEP) {
      if (route !== gps.routes) (route = gps.routes), (l = gps.line()), (i = 2);
      for (let d = STEP; d > 0.01 && i < l.length; ) {
        const dx = l[i] - car.x, dz = l[i + 1] - car.z, q = Math.hypot(dx, dz), k = Math.min(1, d / (q || 1));
        if (q > 0.01) car.h = Math.atan2(dz, dx);
        (car.x += dx * k), (car.z += dz * k), (d -= q * k);
        if (k === 1 || q < 0.01) i += 2;
      }
      car.travel += STEP;
      wait(0.5);
    }
  };
  return { game, gps, car, notes, holds, wait, drive };
}

test('it looks for its satellites first, and asks where to', () => {
  const { gps, wait } = cab(60, 20);
  assert.equal(gps.shows, 'sky');
  wait(7), assert.deepEqual([gps.shows, gps.turn, gps.line()], ['idle', null, []]);
});
test('a pin on the map: all the way there, without a wrong turn, and then it is done', async () => {
  const { gps, notes, holds, wait, drive } = cab(60, 20);
  wait(7);
  assert.equal(await gps.set(-610, -984), true);
  wait(0.2), assert.equal(gps.shows, 'calc');
  wait(2), assert.equal(gps.shows, 'way');
  assert.ok(gps.left > 900 && gps.left < 4000 && gps.turn.at >= 0, `${gps.left}`);
  assert.equal(notes[0][0], 'gps');
  drive(5000);
  assert.deepEqual([gps.shows, gps.goal, gps.strays, holds.at(-1)], ['there', null, 0, ['gps', false]]);
  wait(9), assert.equal(gps.shows, 'idle');
});
test('from the centre to Glyfada', async () => {
  const { gps, wait, drive } = cab(60, 20);
  wait(7), await gps.set(1050, 12300), wait(2), drive(20000);
  assert.deepEqual([gps.shows, gps.strays], ['there', 0]);
});
test('whoever drives on where it says to turn gets another way', async () => {
  const { gps, car, wait } = cab(60, 20);
  wait(7), await gps.set(-610, -984), wait(2);
  const was = gps.routes, off = spot(400, 300);
  Object.assign(car, { x: off.x, z: off.z, h: off.h }), wait(1);
  assert.equal(gps.strays, 0, 'it could be the middle of a junction');
  wait(1);
  assert.deepEqual([gps.strays, gps.shows, gps.again, gps.routes > was], [1, 'calc', true, true]);
  wait(2), assert.equal(gps.shows, 'way');
});
test('who gets in decides where it leads to, and a place without a street is none', async () => {
  const { gps, game, wait } = cab(60, 20);
  wait(7), await gps.set(-610, -984), wait(2);
  game.fares.ride = { dest: spot(1500, -900) }, wait(2);
  assert.deepEqual([gps.goal, gps.free, gps.plan.dest], [null, false, game.fares.ride.dest]);
  assert.equal(await gps.set(-610, -984), false, 'not now');
  game.fares.ride = null, wait(1), assert.equal(gps.shows, 'idle');
  assert.equal(await gps.set(-30000, 30000), false);
});
test('switched off it forgets the way, and on again it finds it', async () => {
  const { gps, game, wait } = cab(60, 20);
  wait(7), await gps.set(-610, -984), wait(2), gps.sleep();
  assert.deepEqual([gps.on, gps.goal, gps.plan, gps.line()], [false, null, null, []]);
  game.fares.ride = { dest: spot(1500, -900) }, gps.wake(), wait(1);
  assert.equal(gps.shows, 'sky'), wait(4);
  assert.deepEqual([gps.shows, gps.plan.dest, gps.strays], ['way', game.fares.ride.dest, 0]);
});
test('in a hairpin it stays on its way, and nobody is told to turn back, whichever way the street is drawn', () => {
  const ways = new Way(nav, known), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), way = ({ pts }, k) => Math.atan2(pts[k][1] - pts[k - 1][1], pts[k][0] - pts[k - 1][0]);
  const bent = nav.edges.filter((e) => e?.main && !e.one && e.cls < 6 && e.len > 30 && e.pts.slice(2).reduce((sum, _, k) => sum + Math.abs(wrap(way(e, k + 2) - way(e, k + 1))), 0) > 1.8), wrong = [];
  assert.ok(bent.length > 50, `${bent.length}`);
  for (const e of bent) for (const dir of [1, -1]) {
    const s = dir > 0 ? e.len - 1 : 1, [px, pz] = nav.at(e, s), dest = { e, s, x: px, z: pz, px, pz, en: '' }, old = { dest, legs: [{ e, dir }], turn: nav.shut.turn };
    for (let d = 4; d < e.len - 8; d += 8) {
      const [x, z, dx, dz] = nav.at(e, d, dir), car = { x, z, h: Math.atan2(dz, dx) };
      nav.decks.follow(car);
      const from = ways.here(car);
      if (from.e === e && (!ways.keeps(old, from, car, dest) || ways.plan(car, dest).back)) wrong.push(`${e.i} ${dir} ${Math.round(d)}`);
    }
  }
  assert.deepEqual(wrong, []);
});

/** The same cab with somebody in the back who has been asked the way. */
function asked(from, to) {
  const c = cab(...from), dest = spot(...to), lead = (c.game.fares.ways.bans = null, new Lead(c.game));
  c.game.fares.ride = { dest };
  const wait = (secs) => { for (let t = 0; t < secs; t += 0.1) lead.update(0.1); };
  return { ...c, dest, lead, wait };
}
test('whoever asks the way gets the next turn, how far it is and into which street, at once', () => {
  const { lead, wait } = asked([60, 20], [-610, -984]);
  wait(0.2), assert.equal(lead.sign.wait, true);
  wait(1.5);
  const { turn, metres, says } = lead.sign, first = lead.plan.turns[0];
  assert.equal(turn.kind, first.kind), assert.equal(turn.side, first.side), assert.equal(says, (first.street || first.stay)?.[0] ?? lead.name(first)), assert.ok(says);
  assert.ok(metres > 0 && metres < 1500, `${metres}`);
});
test('the metres on the sign go down while the cab drives, between two looks as well', () => {
  const { lead, wait, car } = asked([60, 20], [-610, -984]);
  wait(2);
  const was = lead.sign.metres;
  car.travel += 5;
  assert.ok(Math.abs(was - 5 - lead.sign.metres) < 0.01);
});
test('a cab that goes another way gets a new one from where it is', () => {
  const { lead, wait, car } = asked([60, 20], [-610, -984]);
  wait(2);
  const old = lead.plan.legs, there = spot(900, 600);
  Object.assign(car, { x: there.x, z: there.z, h: there.h });
  wait(2.2), assert.deepEqual([lead.sign.wait, lead.sign.says], [true, 'Νέα διαδρομή…']);
  wait(1.5), assert.ok(!lead.sign.wait && lead.plan.legs !== old && lead.plan.legs[0].e === lead.plan.from.e);
});
test('once the forbidden turns are known the way is looked for again, and goes through none of them', () => {
  const id = (l) => l.e.i * 2 + (l.dir < 0 ? 1 : 0);
  const through = (lead) => { const l = lead.plan.legs.map(id); return BANS.some((b) => l.some((_, k) => b.every((v, j) => l[k + j] === v))); };
  let met = 0;
  for (const b of BANS.slice(0, 60)) {
    const [first, last] = [nav.edges[b[0] >> 1], nav.edges[b.at(-1) >> 1]];
    if (!first?.main || !last?.main || first.cls > 4 || last.cls > 4) continue;
    const mid = (e) => nav.at(e, e.len / 2), [ax, az] = mid(first), [bx, bz] = mid(last), { lead, wait, car } = asked([ax, az], [bx, bz]), [, , dx, dz] = nav.at(first, 1, b[0] & 1 ? -1 : 1);
    car.h = Math.atan2(dz, dx);
    wait(2);
    if (!lead.plan || !through(lead)) continue;
    met++;
    lead.heed(BANS), wait(2);
    assert.ok(!through(lead), `${b}`);
  }
  assert.ok(met > 0, 'without the signs some way goes through one');
});

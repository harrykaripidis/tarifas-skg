// The paper map of the game: the driver's own cab with a heading arrow, and a compass rose.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
globalThis.location ??= { search: '' };
globalThis.devicePixelRatio ??= 1;
globalThis.document ??= { body: { classList: { add() {}, contains: () => false } }, createElement: () => ({ getContext: () => null, style: {} }), addEventListener() {} };
const { PaperMap, chart, openZoom, rose, SMALL, LEAST } = await import('./hud.js'), { Overview } = await import('./overview.js');

const W = 800, H = 600, WHERE = 'Είστε εδώ';
/** A canvas context that remembers what was drawn on it. */
function pen(log) {
  return new Proxy({}, {
    get(t, k) {
      if (k in t || typeof k === 'symbol') return t[k];
      if (k === 'measureText') return (s) => ({ width: [...String(s)].length * 8 });
      if (k === 'createLinearGradient') return () => ({ addColorStop() {} });
      return (...a) => void log.push([k, ...a]);
    },
    set(t, k, v) { t[k] = v; log.push(['=', k, v]); return true; },
  });
}
const EMPTY = () => ({ boundary: [], edges: [], names: [], places: { famous: [] }, shut: { on: [], turn: 0 } });
/** A map of W by H pixels drawn for real, with what went onto the paper and what over it. */
function map(more = {}, { W: w = W, H: h = H } = {}) {
  const gLog = [], paperLog = [], g = pen(gLog), c = { clientWidth: w, clientHeight: h, width: 0, height: 0, getContext: () => g };
  const m = Object.assign(Object.create(PaperMap.prototype), {
    c, g, nav: EMPTY(), view: { x: 100, z: 50, k: 0.5 }, sea: [], known: { on: new Map() }, guide: null, here: null, fetch: async () => false,
    paper: { width: 0, height: 0, getContext: () => pen(paperLog) },
  }, more);
  m.draw();
  const cut = gLog.findIndex(([k, a]) => k === 'drawImage' && a === m.paper);
  return { m, gLog, paperLog, under: gLog.slice(0, cut), over: gLog.slice(cut + 1) };
}
const said = (log, t) => log.find(([k, s]) => k === 'fillText' && s === t);
/** The big map of /admin, without a page. */
function admin() {
  const gLog = [], g = pen(gLog), c = { clientWidth: W, clientHeight: H, width: 0, height: 0, getContext: () => g };
  const nav = { ...EMPTY(), shut: { on: [], turn: 0, today: [], off: () => false }, checks: { on: [] }, tell() {} };
  const m = Object.assign(Object.create(Overview.prototype), {
    c, g, nav, view: { x: 0, z: 0, k: 1 }, sea: [], known: { on: new Map() }, guide: null, here: null, car: undefined, fetch: async () => false,
    paper: { width: 0, height: 0, getContext: () => pen([]) }, taxis: new Map(), queues: [], picked: null, mouse: null, ahead: 0, day: -1, all: [],
  });
  Object.defineProperty(m, 'events', { get: () => [] });
  m.draw();
  return gLog;
}

test('the driver\'s own cab is marked where it is, turned the way it faces, with or without a GPS', () => {
  const car = { x: 140, z: 70, h: 1.2 }, here = ([k, x, y]) => k === 'translate' && x === 420 && y === 310; // view 100, 50 at half a pixel to the metre: (140-100)*.5+400, (70-50)*.5+300
  for (const more of [{ car }, { car, guide: { line: () => [], free: false } }, { car, guide: { line: () => [], free: true } }]) {
    const { paperLog, under, over } = map(more);
    assert.ok(over.some(here), 'at the cab position');
    assert.ok(over.some(([k, h]) => k === 'rotate' && h === car.h), 'its arrow turned to the heading');
    assert.deepEqual(said(over, WHERE)?.slice(2), [420, 310 + 54 + 1], 'under it');
    assert.ok(over.some(([k, p, v]) => k === '=' && p === 'fillStyle' && v === '#da2e1c'), 'in its own red, not the yellow of other cabs');
    assert.deepEqual(paperLog.map(([k]) => k), ['drawImage'], 'none of it is baked into the paper');
    assert.ok(!said(under, WHERE) && !said(under, 'Είστε κάπου εδώ'), 'the paper does not carry it either');
  }
});
test('at the start of a shift the marker stands where the card says, whatever the car says', () => {
  const { over } = map({ car: { x: 0, z: 0, h: 0 }, here: { x: 140, z: 70, h: -0.8 } });
  assert.ok(over.some(([k, x, y]) => k === 'translate' && x === 420 && y === 310));
  assert.ok(over.some(([k, h]) => k === 'rotate' && h === -0.8));
  assert.ok(said(over, WHERE));
});
test('the word moves over the cab at the lower edge and stays inside the map', () => {
  const bottom = map({ car: { x: 140, z: 610, h: 0 } }), word = said(bottom.over, WHERE); // at (420, 580)
  assert.deepEqual(word.slice(2), [420, 580 - 54 + 1], 'above it, since below there is no room');
  const corner = map({ car: { x: 880, z: 120, h: 0 } }), right = said(corner.over, WHERE); // at (790, 335)
  assert.ok(right[2] < 800 - 40, 'pulled in from the right edge');
});
test('a map of nobody in particular (the one in /admin) has no "you are here" marker', () => {
  const { over } = map({});
  assert.ok(!said(over, WHERE));
  assert.ok(!over.some(([k]) => k === 'rotate'));
  assert.ok(said(over, 'N'), 'but it has the compass');
});
test('the compass rose is printed in the top right corner, north up, and stays out of the paper', () => {
  const { under, over, paperLog } = map({ car: { x: 140, z: 70, h: 1.2 } }), i = over.findIndex(([k, x, y]) => k === 'translate' && x === 761 && y === 39); // 25 px across, 14 px in
  assert.ok(i >= 0, 'top right');
  assert.ok(over.slice(i).some(([k, x, y, r]) => k === 'arc' && x === 0 && y === 0 && r === 25), 'a rose of 25 pixels');
  assert.ok(over.slice(i).some(([k, t]) => k === 'fillText' && t === 'N'), 'with north on it');
  assert.ok(!over.slice(i).some(([k]) => k === 'rotate'), 'nothing turns it: the map is north-up');
  assert.ok(!said(under, 'N') && paperLog.every(([k]) => k === 'drawImage'), 'drawn over the paper, not baked into it');
});
test('on a phone the compass is smaller and still inside the corner', () => {
  const { over } = map({ car: { x: 100, z: 50, h: 0 } }, { W: 360, H: 640 }), i = over.findIndex(([k, x, y]) => k === 'translate' && x === 326 && y === 34); // 20 px across, 14 px in
  assert.ok(i >= 0);
  assert.ok(over.slice(i).some(([k, x, y, r]) => k === 'arc' && x === 0 && y === 0 && r === 20));
  assert.ok(said(over, 'N') && said(over, WHERE));
});
test('if the map ever turns, the compass turns with it: north is -z', () => {
  const log = [], g = pen(log);
  rose(g, 100, 100, 25);
  const north = said(log, 'N');
  assert.ok(north && north[2] === 0 && north[3] < 0, 'north straight up');
  assert.ok(!log.some(([k]) => k === 'rotate'), 'north-up needs no turn');
  log.length = 0;
  rose(g, 100, 100, 25, Math.PI / 2);
  assert.ok(log.some(([k, r]) => k === 'rotate' && r === Math.PI / 2), 'turned clockwise as the map is');
});
test('on the big map in /admin the compass sits in the lower corner, clear of its buttons', () => {
  const gLog = admin(), r = 23;
  assert.ok(gLog.some(([k, x, y]) => k === 'translate' && x === W - r - 12 && y === H - r - 12));
  assert.ok(gLog.some(([k, t]) => k === 'fillText' && t === 'N'));
  assert.ok(!said(gLog, WHERE), 'nobody is "you" there');
});
test('the map opens with the side streets of the part on it, and a whole village of them is drawn in a few paths', () => {
  for (const h of [390, 720, 950, 1440]) assert.ok(openZoom(h) > SMALL, `side streets on the map at ${h} px high`);
  const nav = { ...EMPTY(), edges: Array.from({ length: 150 }, (_, i) => ({ cls: 4, hw: 3, len: 80, name: 0, pts: [[-1000 + i * 10, 0], [-920 + i * 10, 0]] })), names: [['', '']] };
  const draw = (k) => { const log = []; chart(pen(log), nav, { x: 0, z: 0, k }, [W, H], {}); return log; };
  const side = (log) => log.filter(([k, p, v]) => k === '=' && p === 'strokeStyle' && v === '#cfc4a8');
  const log = draw(openZoom(720));
  assert.ok(side(log).length, 'side streets drawn');
  const strokes = log.filter(([k]) => k === 'stroke').length; // 3 paths for the 150 side streets, and the boundary of the city
  assert.ok(strokes <= 4, `150 side streets go in 3 paths (got ${strokes} strokes with the boundary)`);
  assert.ok(!side(draw(SMALL)).length, 'below the threshold the paper keeps only the avenues and the main streets');
});
test('pending ThessTarifas pickup pins are printed on the paper map, and the map fits them with the cab', () => {
  const { under, over } = map({ car: { x: 140, z: 70, h: 0 }, thessOffers: [{ x: 160, z: 80, el: 'Μαρία' }, { x: 120, z: 60, el: 'Νίκος' }] });
  assert.ok(said(under, 'Μαρία'));
  assert.ok(said(under, 'Νίκος'));
  assert.ok(under.some(([k, x, y, r]) => k === 'arc' && x === 430 && y === 289 && r === 7.5), 'a pickup pin stands at the customer',);
  assert.ok(!said(over, 'Μαρία'));
  const m = map({ car: { x: 140, z: 70, h: 0 } }).m;
  m.open = false;
  m.thess(null, [{ x: 160, z: 80, el: 'Μαρία' }]);
  assert.deepEqual(m.thessOffers, [{ x: 160, z: 80, el: 'Μαρία' }]);
  assert.equal(m.thessTo, null);
  assert.equal(m.view, null);
  m.view = { x: 1, z: 2, k: 0.5 };
  m.thess(null, [{ x: 160, z: 80, el: 'Μαρία' }]);
  assert.deepEqual(m.view, { x: 1, z: 2, k: 0.5 }, 'the same pins do not reset the view');
  m.thess({ x: 200, z: 100, el: 'Προορισμός' }, [{ x: 160, z: 80, el: 'Μαρία' }]);
  assert.equal(m.thessTo.x, 200);
  assert.equal(m.thessOffers.length, 1);
  const view = m.both();
  assert.ok(Number.isFinite(view.k) && view.k > 0 && view.k <= 0.7);
  m.ride(null, { x: 300, z: 100 });
  assert.deepEqual(m.thessOffers, []);
  assert.equal(m.thessTo, null);
});
test('a ThessTarifas request pin is printed on the paper map, and cleared when cancelled or a ride starts', () => {
  const { m, under, over } = map({ car: { x: 140, z: 70, h: 0 }, thessTo: { x: 200, z: 100, el: 'Προορισμός' } });
  assert.ok(said(under, 'Προορισμός'), 'the pin label is baked into the paper');
  assert.ok(!said(over, 'Προορισμός'));
  assert.ok(under.some(([k, x, y, r]) => k === 'arc' && x === 450 && y === 297 && r === 9), 'the pin head is at the destination');
  const m2 = map({ car: { x: 140, z: 70, h: 0 } }).m;
  m2.open = false;
  m2.thess({ x: 200, z: 100, el: 'Προορισμός' });
  assert.deepEqual(m2.thessTo, { x: 200, z: 100, el: 'Προορισμός' });
  assert.equal(m2.view, null);
  m2.view = { x: 1, z: 2, k: 0.5 };
  m2.thess({ x: 200, z: 100, el: 'Προορισμός' });
  assert.deepEqual(m2.view, { x: 1, z: 2, k: 0.5 }, 'the same pin does not reset the view');
  m2.thess({ x: NaN, z: 0 });
  assert.equal(m2.thessTo, null, 'bad coordinates clear the pin');
  m2.thess({ x: 200, z: 100, el: 'Προορισμός' });
  m2.ride(null, { x: 300, z: 100 });
  assert.equal(m2.thessTo, null, 'a real ride clears the pending pin');
  assert.equal(m2.mark.x, 300);
  m2.mark = null;
  m2.from = null;
  m2.thess({ x: 200, z: 100, el: 'Προορισμός' });
  const view = m2.both();
  assert.ok(Number.isFinite(view.k) && view.k > 0 && view.k <= 0.7, 'the open map fits the cab and the pin');
});
test('at the zoom the map opens with, it asks for the side streets of the view too', () => {
  const asked = [], m = Object.assign(Object.create(PaperMap.prototype), {
    nav: { grown: 1 }, c: { clientWidth: 1100, clientHeight: 605 },
    pieces: { hold: (name, spots) => (asked.push(...spots), Promise.resolve()) },
  });
  void m.fetch({ x: 9453, z: 11942, k: openZoom(720) });
  assert.equal(asked.length, 1);
  assert.ok(asked[0].wide > 0 && asked[0].side > 0, 'both wide and side squares');
});
test('while the map moves, the far streets go into a few strokes and the names and side streets wait', () => {
  const edges = Array.from({ length: 400 }, (_, i) => ({
    cls: i % 5, hw: 3 - (i % 3) * 0.5, len: 80, name: 1, main: 1,
    pts: [[-1200 + (i % 40) * 60, Math.floor(i / 40) * 60], [-1140 + (i % 40) * 60, Math.floor(i / 40) * 60]],
  }));
  const nav = { ...EMPTY(), boundary: [[-2000, -2000], [2000, -2000], [2000, 2000], [-2000, 2000]], edges, names: [['', ''], ['Οδός', 'Street']], at: () => [0, 0, 1, 0] };
  const draw = (quick, k) => { const log = []; chart(pen(log), nav, { x: 0, z: 0, k }, [W, H], { quick, taken: () => [] }); return log; };
  const still = draw(false, 0.2), moving = draw(true, 0.2), far = draw(true, SMALL / 2);
  assert.ok(still.some(([k]) => k === 'fillText'), 'the still map has names');
  assert.ok(!moving.some(([k]) => k === 'fillText'), 'no names while the fingers move');
  assert.ok(!moving.some(([k, p, v]) => k === '=' && p === 'strokeStyle' && v === '#cfc4a8'), 'no side streets while the fingers move');
  assert.ok(far.filter(([k]) => k === 'stroke').length < 20, `400 far streets in a few strokes, not hundreds (${far.filter(([k]) => k === 'stroke').length})`);
});
test('new pickup pins do not move an open map the driver panned, and fit round the cab not where the shift began', () => {
  const { m } = map({ car: { x: -6000, z: 17000, h: 0 }, from: { x: 0, z: 0, el: 'Ξεκινήσατε εδώ' } });
  m.open = true;
  m.view = { x: -9000, z: 19000, k: LEAST };
  m.draw = () => {};
  m.thess(null, [{ x: -6100, z: 17100, el: 'Μαρία' }]);
  assert.deepEqual(m.view, { x: -9000, z: 19000, k: LEAST }, 'keeps the view the driver panned');
  clearTimeout(m.later);
  m.where = () => null;
  const fit = m.both();
  assert.ok(fit.x > -6300 && fit.x < -5800 && fit.z > 16600 && fit.z < 17400, `fits the cab and the pin (${fit.x}, ${fit.z}), not the shift start at 0, 0`);
  m.open = false;
  m.thess(null, [{ x: -6050, z: 17050, el: 'Νίκος' }]);
  assert.equal(m.view, null, 'the next open fits the new pins');
});
test('a slow map follows the fingers with a quick map, then draws it all when they rest', () => {
  const frames = [], calls = [];
  globalThis.requestAnimationFrame = (fn) => (frames.push(fn), frames.length);
  try {
    const { m } = map({});
    m.open = true;
    m.cost = 50;
    m.draw = (quick) => calls.push(!!quick);
    m.moved();
    assert.deepEqual(calls, []);
    frames.shift()();
    assert.deepEqual(calls, [true], 'quick while moving, not shrinking the old paper');
    assert.ok(m.later, 'the whole map waits for the fingers to rest');
    clearTimeout(m.later);
  } finally {
    delete globalThis.requestAnimationFrame;
  }
});

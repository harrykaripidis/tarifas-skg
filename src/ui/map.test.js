// The paper map of the game: the driver's own cab with a heading arrow, and a compass rose.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
globalThis.location ??= { search: '' };
globalThis.devicePixelRatio ??= 1;
globalThis.document ??= { body: { classList: { add() {}, contains: () => false } }, createElement: () => ({ getContext: () => null, style: {} }), addEventListener() {} };
const { PaperMap, rose } = await import('./hud.js'), { Overview } = await import('./overview.js');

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

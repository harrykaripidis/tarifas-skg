// The map at the end of a film: whatever the graphics card makes of it, the way is never drawn over the street or the passenger (27 Dec 2026: a player sent a film like that).
import assert from 'node:assert/strict';
import { test } from 'node:test';

const drawn = []; // what was done to which canvas
let empty = false; // whether a canvas forgets what is drawn on it
const pen = (c, how) => new Proxy({}, {
  get: (t, k) => t[k] ?? ((...a) => {
    drawn.push([c, k, a, t.fillStyle]);
    if (k === 'measureText') return { width: a[0].length * 9 };
    if (k === 'createLinearGradient') return { addColorStop() {} };
    if (k === 'getImageData') return { data: [0, 0, 0, empty ? 0 : 255] };
  }),
  set: (t, k, v) => ((t[k] = v), true),
});
const canvas = () => ({ getContext(_, how) { return (this.how ??= how), (this.g ??= pen(this)); }, style: {} });
Object.assign(globalThis, { matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {} }, location: { search: '' }, document: { createElement: canvas, addEventListener() {}, body: { classList: { add() {}, contains: () => false } } } });
const { Paint } = await import('./paint.js'), { PAPER, Route } = await import('./route.js');

const nav = { boundary: [[-900, -900], [900, -900], [900, 900]], edges: [], places: { famous: [] }, names: [] };
const paper = { fare: 5, tip: 1, cut: 0, half: 0, stars: 5, remark: 'Καλό.', to: 'ΠΛΑΤΕΙΑ ΑΤΤΙΚΗΣ' }, film = { map: 2, paper: 5, end: 8, subs: [] };
for (const bare of [false, true]) test(`the way lies on paper, ${bare ? 'also when the map came out empty' : 'and the map on that'}`, () => {
  empty = bare;
  const paint = new Paint([720, 1280], paper), page = canvas();
  paint.unfold(new Route({ way: Array.from({ length: 60 }, (_, i) => [i * 8, i * 5]), mark: { x: 480, z: 300 }, paper }), nav, null);
  assert.equal(paint.map.how.willReadFrequently, true, 'the map is drawn without the graphics card');
  assert.equal(paint.bare, bare);
  drawn.length = 0;
  paint.over(page.getContext('2d'), 3.5, film);
  const all = drawn.filter(([c]) => c === page), at = (is) => all.findIndex(is), ground = at(([, k, a, ink]) => k === 'fillRect' && ink === PAPER && String(a) === '0,0,720,1280'), map = at(([, k, a]) => k === 'drawImage' && a[0] === paint.map), way = at(([, k]) => k === 'stroke');
  assert.ok(ground >= 0 && ground < map && map < way, `paper ${ground}, map ${map}, way ${way}`);
});

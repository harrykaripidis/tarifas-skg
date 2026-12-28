// Real direction signs beside the road, as somebody has read them: panels of several colours above each other on two posts or one, and those that only point to one side cut to a point there.
// A city has them in one of its `sites` (src/cities/<id>/ground.js), see athens/boards.js. They go into the props and the signs of their piece of the map, so nothing here is a draw call of its own.
import { CHUNK, X0, Z0 } from '../../tools/geo.mjs';
import { write } from './gantry.js';

const KERB = 0.14, STEEL = 0x83888b, Q = 1 / 50, BOARD = 10; // the last one: the blue boards of the map among the traffic signs (tools/signs.mjs)
export const LOW = 2.2; // metres from the pavement to the lowest panel: people walk under it
const GAP = 0.05, LARGE = 90; // metres between two panels; cm: from this half width on a board has two posts
/** By size: pixels to a metre, how high a line in Greek is and how much more with Latin under it, the letters of both, the arrow. */
const BIG = { m: 120, one: 40, two: 22, greek: 31, latin: 19, arrow: 15 }, SMALL = { m: 150, one: 34, two: 17, greek: 25, latin: 15, arrow: 12 };
const LONG = 17, EDGE = 4; // letters in one line of Greek; pixels of rim
const GROUNDS = { b: ['#0b3f8c', '#ffffff', '#f4c81d'], g: ['#0a5a34', '#ffffff', '#f4c81d'], n: ['#5f3413', '#ffffff', '#f4c81d'], w: ['#d3d4d1', '#17181a', '#17181a'], y: ['#e9b71c', '#17181a', '#17181a'] }; // ground, rim and Latin, Greek
const TURNS = { u: 0, r: Math.PI / 2, l: -Math.PI / 2, R: Math.PI / 4, L: -Math.PI / 4 };
const AHEAD = { 1.1: [28, 2.6], 0.7: [16, 1.8] }, OVER = [45, 1.5]; // metres before a board, by half its width, in which no tree stands between it and the driver, and to each side of the line on which he looks at it; the same for those over the lanes

/** Greek in one line or two. */
const lines = (greek) => {
  if (greek.length <= LONG || !greek.includes(' ')) return [greek];
  const words = greek.replace(/\. /g, '.\u00a0').split(' '); // «Ελ. Βενιζέλος» stays in one piece
  let k = 1;
  while (k < words.length - 1 && words.slice(0, k + 1).join(' ').length <= greek.length / 2 + 2) k++;
  return [words.slice(0, k).join(' '), words.slice(k).join(' ')];
};
const row = ([, greek, latin], S) => lines(greek).length * S.one + (latin ? S.two : 0);
/** Which side a panel points to as a whole: 1 right, -1 left, or 0. */
export const points = ([, says]) => (says.every(([way]) => way === 'r') ? 1 : says.every(([way]) => way === 'l') ? -1 : 0);
/** The panels of a board from the top: { panel, w, h (pixels), hh (half of it in metres), y (its middle above the pavement) }, and how high all of it is. */
export function stack(half, panels) {
  const S = half * 100 > LARGE ? BIG : SMALL, w = Math.round(2 * half * S.m), all = panels.map((panel) => ({ panel, S, w, h: 2 * EDGE + 8 + panel[1].reduce((s, l) => s + row(l, S), 0) }));
  let top = LOW;
  for (const p of all.toReversed()) (p.hh = p.h / S.m / 2), (p.y = top + p.hh), (top += 2 * p.hh + GAP);
  return { all, top: top - GAP };
}
/** The outline of one that points to a side, for whoever reads it; from behind it is that of the other side. */
const tip = (p) => Math.min(0.24, (p.h / p.w) * 0.6), outline = (to, t) => (to > 0 ? [[-1, -1], [1 - t, -1], [1, 0], [1 - t, 1], [-1, 1]] : [[1, -1], [1, 1], [t - 1, 1], [-1, 0], [t - 1, -1]]);

/** The part of the city with these. rows: [x, z in dm, the way of those who read it in thousandths of a radian, half its width in cm, panels: [ground, lines: [arrow, Greek, Latin, what is beside it]]];
    over: the gantries that go with them, which only have their trees cut here; away: where boards of the map are, in whole metres, that these stand in for. */
export function wayside(rows, over = [], away = []) {
  const place = ([X, Z, a, half, panels]) => ({ x: X / 10, z: Z / 10, f: [Math.cos(a / 1000), Math.sin(a / 1000)], half: half / 100, panels }), all = rows.map(place), gone = new Set(away);
  const views = [...all.map((o) => ({ ...o, far: AHEAD[o.half] })), ...over.map((g) => ({ ...place(g), far: [OVER[0], OVER[1] + Math.max(...g[6].map(([m, wide]) => Math.abs(m) + wide / 2)) / 100] }))];
  const standing = (i, j) => { const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK; return all.filter(({ x, z }) => x >= ox && x < ox + CHUNK && z >= oz && z < oz + CHUNK).map((o) => ({ ...o, ox, oz, r: [-o.f[1], o.f[0]] })); };

  function tend(c) {
    c.traffic = c.traffic?.filter(([x, z, , on]) => on[0][0] !== BOARD || !gone.has(`${Math.round(c.ox + x * Q)} ${Math.round(c.oz + z * Q)}`));
    const T = c.s.trees, near = T ? views.filter(({ x, z }) => x > c.ox - OVER[0] && x < c.ox + CHUNK + OVER[0] && z > c.oz - OVER[0] && z < c.oz + CHUNK + OVER[0]) : [];
    if (!near.length) return;
    const hides = (k) => { const x = c.ox + T[k] * Q, z = c.oz + T[k + 1] * Q; return near.some(({ x: X, z: Z, f, far }) => { const back = -(x - X) * f[0] - (z - Z) * f[1]; return back > -1.5 && back < far[0] && Math.abs((z - Z) * f[0] - (x - X) * f[1]) < far[1]; }); };
    c.s.trees = T.filter((_, k) => !hides(k - (k % 4)));
  }
  function build(P, i, j, H) {
    for (const { x, z, f, r, ox, oz, half, panels } of standing(i, j)) {
      const y = H(x, z) + KERB, { top } = stack(half, panels), thick = half * 100 > LARGE ? 0.045 : 0.03;
      for (const v of half * 100 > LARGE ? [-0.73 * half, 0.73 * half] : [0]) { const px = x + r[0] * v, pz = z + r[1] * v, foot = H(px, pz) + KERB - 0.1; P.box([px - ox, foot, pz - oz], r, f, thick, thick, y + top - 0.04 - foot, 0, STEEL); }
    }
    return { glows: [], spots: [] };
  }
  /** As `boards` in seafront.js. */
  function boards(i, j, H) {
    const out = [];
    for (const { x, z, f, r, ox, oz, half, panels } of standing(i, j)) for (const p of stack(half, panels).all) {
      const to = points(p.panel), y = H(x, z) + KERB + p.y, at = (o) => ({ x: x - ox - f[0] * o, y, z: z - oz - f[1] * o, hw: half, hh: p.hh, gap: 0 });
      out.push({ ...at(0.06), key: `way ${JSON.stringify([half, p.panel])}`, w: p.w, h: p.h, r, lit: -12, pts: to ? outline(to, tip(p)) : undefined, draw: (g) => paint(g, p, to) });
      out.push({ ...at(0.05), key: 'back', w: 8, h: 8, r: [-r[0], -r[1]], lit: 0, pts: to ? outline(-to, tip(p)) : undefined, draw: (g) => ((g.fillStyle = '#8d9193'), g.fillRect(0, 0, 8, 8)) });
    }
    return out;
  }
  return { tend, build, boards };
}

function arrow(g, x, y, a, s, col) {
  g.save(), g.translate(x, y), g.rotate(a), g.scale(s / 25, s / 25), g.beginPath();
  for (const [p, q] of [[0, -25], [19, -4], [6.5, -4], [6.5, 25], [-6.5, 25], [-6.5, -4], [-19, -4]]) g.lineTo(p, q);
  (g.fillStyle = col), g.fill(), g.restore();
}
/** What stands beside a name: an aeroplane, or the number of a motorway in its box. */
function beside(g, what, x, y, s, [ground, ink]) {
  g.save(), g.translate(x, y), (g.fillStyle = ink);
  if (what === 'air') {
    g.rotate(Math.PI / 4), g.scale(s / 10, s / 10), g.beginPath();
    for (const [p, q] of [[0, -10], [1.5, -7], [1.5, -3], [10, 3], [10, 5], [1.5, 2.5], [1.2, 7], [4, 9], [4, 10.5], [0, 9.4], [-4, 10.5], [-4, 9], [-1.2, 7], [-1.5, 2.5], [-10, 5], [-10, 3], [-1.5, -3], [-1.5, -7]]) g.lineTo(p, q);
    g.fill();
  } else g.fillRect(-s, -s, 2 * s, 2 * s), (g.textAlign = 'center'), write(g, what, 0, s * 0.65, s * 1.8, 2 * s, ground);
  g.restore();
}
/** to: the side that all of it points to. Lines that share an arrow have one between them. */
function paint(g, { panel: [ground, says], S, w: W, h: H }, to) {
  const [back, rim, ink] = GROUNDS[ground], t = tip({ w: W, h: H }) * W / 2;
  (g.fillStyle = rim), g.fillRect(0, 0, W, H), (g.fillStyle = back);
  if (to) {
    const e = EDGE, X = (x) => (to > 0 ? x : W - x);
    g.beginPath(), [[e, e], [W - t - e * 0.4, e], [W - e * 1.4, H / 2], [W - t - e * 0.4, H - e], [e, H - e]].forEach(([x, y]) => g.lineTo(X(x), y)), g.fill();
  } else g.fillRect(EDGE, EDGE, W - 2 * EDGE, H - 2 * EDGE);
  const col = rim, wide = S.arrow * 2 + 12;
  let y = EDGE + 4;
  for (let k = 0; k < says.length; ) {
    const way = says[k][0], first = y;
    for (; k < says.length && says[k][0] === way; k++) {
      const [, greek, latin, badge] = says[k], right = way === 'r' || way === 'R', a = way ? wide : 10, b = badge ? S.arrow * 2 + 10 : 8, tail = to ? Math.max(0, t - 10) : 0, x0 = right ? b : a + tail, x1 = right ? W - a - tail : W - b, room = x1 - x0;
      g.textAlign = way ? (right ? 'right' : 'left') : 'center';
      const x = way ? (right ? x1 : x0) : (x0 + x1) / 2, high = row(says[k], S);
      lines(greek).forEach((part, n) => write(g, part, x, y + n * S.one + S.one * 0.8, S.greek, room, ink));
      if (latin) write(g, latin, x, y + high - S.two * 0.25, S.latin, room, rim, 500);
      if (badge) beside(g, badge, right ? b / 2 + 4 : W - b / 2 - 4, y + high / 2, S.arrow * 0.85, [back, rim]);
      y += high;
    }
    if (way) { const m = wide / 2 + 3 + (to ? Math.max(0, t - 10) / 2 : 0); arrow(g, way === 'r' || way === 'R' ? W - m : m, to ? H / 2 : (first + y) / 2, TURNS[way], S.arrow, col); }
  }
}

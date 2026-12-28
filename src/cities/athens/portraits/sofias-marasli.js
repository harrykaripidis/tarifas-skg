// Βασιλίσσης Σοφίας with Μαρασλή, measured on panoramas of 2022 (Mapillary 409844987980076, 1137641826823468, 742206043788675, 151485774195983, 1693754370983267, 1140675046577179, 1028395817858403),
// and the south side of the avenue on 5056396241139040, 811494159885200, 1307370759802868 and 2511026905704419.
// The hoarding and the builders' lift that stood before the left house that summer are left out, since they were there for the works only.
import { DOOR, ground, says } from './draw.js';

const AT = [1077, -85], LOW = -1.95;
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const CREAM = 0xeee7d0, WHITE = 0xf3f1ea, STONE = 0xcbbcab;
const floor = (k) => 4.4 + 3.05 * k, ROOF = floor(5);
/** The terrace under the roof: a wall in deep shade and pots before it. */
const terrace = (seed) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#b3ab98'), f.addColorStop(1, '#8b8474'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let x = w * 0.06; x < w - 40; x += w * 0.19) (g.fillStyle = '#d9d6cb'), g.fillRect(x, h * 0.22, w * 0.1, h), (g.fillStyle = '#3b4347'), g.fillRect(x + 4, h * 0.25, w * 0.1 - 8, h);
  for (let k = 0; k < w / 26; k++) {
    const x = w * r(), top = h * (0.25 + 0.4 * r()), wide = 14 + 22 * r();
    for (let q = 0; q < 60; q++) (g.fillStyle = ['#38502c', '#4f6b38', '#2b3f25', '#668048'][q % 4]), g.beginPath(), g.ellipse(x + wide * (r() - 0.5) * 2, top + (h - top) * r(), 6, 3, 3 * r(), 0, 7), g.fill();
  }
};
/** A window of the ground floor in its stone frame, with grey film on the pane. */
const pale = (g, w, h) => {
  ground(g, w, h, '#b9aa9a'), (g.fillStyle = '#e4ddd0'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.84), (g.fillStyle = '#9c8d7d'), g.fillRect(0, h * 0.94, w, h * 0.06);
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5e7277'), f.addColorStop(1, '#465a60'), (g.fillStyle = f), g.fillRect(w * 0.11, h * 0.11, w * 0.78, h * 0.73);
};
const plate = (g, w, h) => { ground(g, w, h, '#24418c'), (g.strokeStyle = '#e8ebf2'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΜΑΡΑΣΛΗ', w / 2, h * 0.52, w * 0.84, 'plain', h * 0.48, '#f2f4f8'); };

// the uprights that part the bays, and the parts of a floor: those with a balustrade come further out than the ones with a low wall
const FINS = { S: [4.7, 13], M: [4.8, 13, 17.2] };
const rail = (f, a, z, y, o) => [['rails', [f, a, z, y, 0.92, o, 'bars', WHITE]], ['boxes', [f, a, z, y + 0.88, y + 1, o - 0.08, o + 0.05, WHITE]], ['boxes', [f, a, z, y - 0.24, y, 0, o + 0.08, WHITE]]];
const wall = (f, a, z, y, o) => [['boxes', [f, a, z, y - 0.24, y + 0.5, o - 0.1, o, WHITE]], ['boxes', [f, a, z, y - 0.24, y, 0, o - 0.1, WHITE]], ['boxes', [f, a, z, y + 0.84, y + 0.88, o - 0.07, o - 0.03, 0xd9d9d4]]];
const things = [
  ...rail('S', 5, 13, 1.35, 1.1),
  ...rail('S', 0.4, 16.9, floor(0), 1.3), ...rail('M', 0.5, 17.2, floor(0), 1.3), ...rail('S', 0.4, 16.9, floor(4), 1.3), ...rail('M', 0.5, 17.2, floor(4), 1.3),
  ...[1, 2, 3].flatMap((k) => [...wall('S', 0.4, 4.7, floor(k), 0.95), ...rail('S', 4.7, 13.28, floor(k), 1.35), ...wall('S', 13.28, 16.9, floor(k), 0.95), ...wall('M', 0.5, 4.8, floor(k), 0.95), ...rail('M', 4.8, 13.28, floor(k), 1.35), ...wall('M', 13.28, 17.2, floor(k), 0.95)]),
  ...range(5).flatMap((k) => rail('M', 17.5, 21.6, floor(k), 0.95)),
];
const of = (what) => things.filter(([w]) => w === what).map(([, t]) => t);
// The wall is a thin box and its windows are painted: render of the wall shader is a third darker, and these two houses are the white ones of the avenue.
const windows = (f, us, high, [a, z], kinds) => us.map((u, k) => [f, u - (z ? 1 : 0.75), u + (z ? 1 : 0.75), high + a, high + a + (z || 1.65), 0.07, ...(kinds[k] === 'lit' ? [z ? 'doorlit' : 'lit', 0.22] : [(z ? 'door' : '') + kinds[k]])]);
const pane = (kind) => (g, w, h) => {
  ground(g, w, h, '#f4f2ea'); const a = w * 0.07, top = h * 0.05, W = w - 2 * a, H = h * 0.92, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#66757c'), f.addColorStop(1, '#2d373d'), (g.fillStyle = f), g.fillRect(a, top, W, H);
  if (kind === 'lit') (g.fillStyle = '#cfc3a2'), g.fillRect(a, top, W * 0.36, H), g.fillRect(a + W * 0.66, top, W * 0.34, H), (g.fillStyle = '#a7905f'), g.fillRect(a + W * 0.36, top, W * 0.3, H);
  if (kind === 'open') (g.fillStyle = 'rgba(214,214,204,.55)'), g.fillRect(a + 3, top, W * 0.3, H);
  (g.fillStyle = '#eceae2'), g.fillRect(w / 2 - 3, top, 6, H), g.fillRect(0, 0, w, h * 0.05);
  const down = { shut: 1, half: 0.45 }[kind] || 0; if (down) { (g.fillStyle = '#dedbd0'), g.fillRect(a, top, W, H * down), (g.fillStyle = '#b2aea2'); for (let y = top + 5; y < top + H * down; y += 6) g.fillRect(a, y, W, 1.6); }
};
const PARK = [[-4.5, 0, -0.9], [0, 4.7, -0.65], [4.7, 9.4, -0.4]];
const flats = {
  name: 'sofias-marasli white', at: AT, seed: 6763, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 9, paint: CREAM,
  ring: [[-18.6, -39, 1], [-12.5, -17.9, 1], [-29.2, -13.1, 0], [-34.3, -30.6, 2], [-32.7, -31.1, 2], [-33.8, -34.7, 0]],
  frames: { M: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[21.96, 'blind']], 1: [[17.38, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, CREAM], ['M', 0, null, -0.8, 4.4, 0, CREAM]],
  panes: [['M', 7.9, 10.3, 0.3, 3.1, 0.07, DOOR]],
  boxes: [
    ['S', 0.4, 16.9, LOW, ROOF, 0, 0.05, CREAM], ['M', 0.5, 21.6, LOW, ROOF, 0, 0.05, CREAM],
    // garages under the lowest balconies
    ['S', 5.3, 8.9, -1.6, 0.9, 0, 0.09, 0xa9aba7], ['S', 9.3, 12.8, -1.6, 0.9, 0, 0.09, 0xa9aba7],
    ...of('boxes'),
    // the uprights, up to the roof at the corner and to the terrace elsewhere
    ['S', 0, 0.4, LOW, ROOF, 0, 0.55, WHITE], ['S', 16.9, 17.38, LOW, ROOF, 0, 0.6, WHITE], ['M', 0, 0.5, LOW, ROOF, 0, 0.6, WHITE],
    ...FINS.S.map((u) => ['S', u, u + 0.28, LOW, floor(4) - 0.24, 0, 1, WHITE]), ...FINS.M.map((u, k) => ['M', u, u + 0.28, LOW, floor(k === 2 ? 5 : 4) - 0.24, 0, k === 2 ? 1.3 : 1, WHITE]), ['M', 21.6, 21.96, LOW, ROOF, 0, 0.6, WHITE],
    ['S', 0.4, 5, LOW, 1.05, 0, 0.12, STONE], ['S', 13.2, 16.9, LOW, 1.05, 0, 0.12, STONE], ['M', 0.5, 7.4, LOW, 0.85, 0, 0.1, STONE], ['M', 10.9, 21.6, LOW, 0.7, 0, 0.1, STONE],
    // the low wall under the fence, and the yellow letter box at the corner
    ['S', 0, 17.4, LOW, -1.45, 6.3, 6.5, 0xd8d3c6], ['S', 15.1, 15.8, LOW, -0.1, 6.7, 7.2, 0xe5c21c],
    // the wall of the little park across Μαρασλή, in steps, for the street climbs
    ...PARK.map(([a, z, y]) => ['M', a, z, -1.9, y, 15.9, 16.3, 0xb9aa97]), ['M', -4.9, -4.5, -1.9, -0.9, 15.9, 18.6, 0xb9aa97],
    // the way in
    ['M', 7.4, 7.75, -0.8, 4.1, 0, 0.35, STONE], ['M', 10.5, 10.85, -0.8, 4.1, 0, 0.35, STONE], ['M', 7.4, 10.85, -0.8, 0.28, 0, 0.9, 0xb9b2a5],
  ],
  rails: [...of('rails'), ['S', 0, 17.38, ROOF + 0.3, 0.85, 0.7, 'bars', 0xdedfdc], ['M', 0, null, ROOF + 0.3, 0.85, 0.7, 'bars', 0xdedfdc], ['S', 0, 17.4, -1.45, 1.35, 6.4, 'bars', 0x7f918c]],
  // the roof comes out over everything
  sweeps: [{ path: [['S', 0], ['S'], ['M', null]], col: WHITE, profile: [[0, ROOF - 0.05], [1.75, ROOF + 0.1], [1.75, ROOF + 0.3], [0, ROOF + 0.3]] }],
  cloths: [['S', 0.6, 9.2, floor(0) + 2.65, 1.5, 0.45, 0xcdb0a4], ['S', 5.2, 9.2, floor(1) + 2.6, 0.25, 1.75, 0xd6b795, 1], ['S', 0.6, 4.6, floor(2) + 2.65, 1.1, 0.5, 0xd9d3c6], ['S', 5.1, 9, floor(2) + 2.65, 1.5, 0.75, 0xd9d3c6], ['S', 9.1, 12.9, floor(2) + 2.65, 1.5, 0.6, 0xdcc3b0], ['S', 13.4, 16.6, floor(2) + 2.65, 1.1, 0.4, 0xdedacf],
    ['M', 5.2, 9, floor(2) + 2.65, 1.5, 0.55, 0xc9c5bb], ['M', 9.1, 12.9, floor(2) + 2.65, 1.5, 0.55, 0xc9c5bb], ['M', 13.5, 17, floor(2) + 2.65, 1, 0.4, 0xc9c5bb]], sun: true,
  street: [['clear', 'S', 4, 4, 5], ['clear', 'S', 12, 4, 5], ['orange', 'S', 16.3, 3.9, 1.5], ...range(8).map((k) => ['bush', 'S', 4.6 + k * 1.5, 5.4, 1.1 + 0.15 * (k % 3)])],
  hedges: PARK.map(([a, z, y]) => ['M', a + 0.3, z - 0.3, 17, y + 0.6]),
  boards: [
    ...windows('S', [2.6, 15], 1.3, [0.3], ['shut', 'half']), ...windows('S', [6.9, 10.9], 1.35, [0, 2.15], ['open', 'half']),
    ...[['shut', 'half', 'open', 'open'], ['lit', 'shut', 'open', 'lit'], ['open', 'lit', 'open', 'open'], ['lit', 'open', 'lit', 'open']].flatMap(([a, b, c, d], k) => [...windows('S', [2.6, 15.1], floor(k), [0.7], [a, d]), ...windows('S', [6.9, 10.9], floor(k), [0, 2.25], [b, c])]),
    ...[['half', 'half', 'open', 'shut', 'lit'], ['shut', 'shut', 'lit', 'open', 'shut'], ['open', 'open', 'open', 'lit', 'half'], ['lit', 'half', 'open', 'shut', 'open']].flatMap(([a, b, c, d, e], k) => [...windows('M', [2.6, 15.1, 19.6], floor(k), [0.7], [a, d, e]), ...windows('M', [6.9, 10.9], floor(k), [0, 2.25], [b, c])]), ...windows('M', [19.6], floor(4), [0.7], ['half']),
    ['S', 0.4, 16.9, floor(4), ROOF - 0.1, 0.07, 'terrace'], ['M', 0.5, 17.2, floor(4), ROOF - 0.1, 0.07, 'garden'], ['M', 1.5, 3.4, 1.45, 3.4, 0.12, 'pale'], ['M', 5.4, 7.2, 1.45, 3.4, 0.12, 'pale'], ['M', 14, 15.6, 1.45, 3.3, 0.12, 'pale'], ['M', 18.6, 20.2, 1.45, 3.3, 0.12, 'pale'], ['M', 0.02, 0.48, 2.9, 3.18, 0.63, 'street']],
  pictures: { ...Object.fromEntries(['shut', 'half', 'open', 'lit'].map((k) => [k, [110, 120, pane(k)]])), ...Object.fromEntries(['half', 'open', 'lit', 'shut'].map((k) => ['door' + k, [130, 146, pane(k)]])), terrace: [660, 116, terrace(7)], garden: [660, 116, terrace(23)], pale: [170, 170, pale], street: [92, 56, plate] },
};

const LIGHT = 0xf0efea, deck = (k) => 3.8 + 3.35 * k;
/** Two leaves of a shutter in their frame. */
const leaves = (paint, line, open) => (g, w, h) => {
  ground(g, w, h, '#e6e4dd'), (g.fillStyle = '#1f2326'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.95);
  for (const x of [0.07, open ? 0.6 : 0.51]) { (g.fillStyle = paint), g.fillRect(w * x, h * 0.06, w * (open ? 0.33 : 0.42), h * 0.93), (g.fillStyle = line); for (let y = h * 0.1; y < h * 0.96; y += 6) g.fillRect(w * (x + 0.03), y, w * (open ? 0.27 : 0.36), 2); }
};
const AXES = [2.4, 6, 9.6, 13.2];
const maroon = {
  name: 'sofias-marasli shutters', at: AT, seed: 6724, levels: 6, gf: 3.8, fh: 3.35, back: 1, first: 9, paint: LIGHT,
  ring: [[-29.2, -13.1, 1], [-44.9, -8.5, 0], [-47.1, -16.1, 2], [-45.2, -16.6, 2], [-48.1, -26.7, 2], [-50, -26.2, 0], [-51.3, -30.7, 2], [-49.7, -31.2, 2], [-50.2, -32.9, 2], [-42.3, -35.2, 2], [-41.5, -32.4, 2], [-37.7, -33.5, 2], [-34.2, -21.3, 2], [-31.8, -22.1, 0]],
  frames: { V: { wall: 0 } },
  storeys: { 0: [[16.36, 'blind']] },
  plain: [['V', 0, null, -0.8, 3.8, 0, LIGHT]],
  panes: [],
  boxes: [['V', 0, 16.36, LOW, 17.2, 0, 0.05, LIGHT], ...range(5).map((k) => ['V', 0.05, 15.4, deck(k) - 0.55, deck(k), 0, 1.25, LIGHT]), ['V', 0, 16.36, LOW, 0.4, 0, 0.1, STONE], ['V', 0, 16.4, LOW, -1.45, 6.3, 6.5, 0xd8d3c6]],
  rails: [...range(5).map((k) => ['V', 0.05, 15.4, deck(k), 0.62, 1.2, 'ornate', 0x3b3d3e]), ['V', 0, 16.3, -1.45, 1.35, 6.4, 'bars', 0x3e5a4f]],
  street: [['clear', 'V', 4, 4, 5], ['clear', 'V', 12, 4, 5], ['mulberry', 'V', 4.2, 3.8, 1], ['mulberry', 'V', 14.2, 4.2, 1.05], ...range(7).map((k) => ['bush', 'V', 1.2 + k * 2.2, 5.3, 1.1 + 0.2 * (k % 3)])],
  boards: [...range(4).flatMap((k) => AXES.map((u) => ['V', u - 0.9, u + 0.9, deck(k), deck(k) + 2.2, 0.07, ['red', 'red', 'red', 'dark'][k]])), ...AXES.map((u) => ['V', u - 0.9, u + 0.9, 0.7, 2.8, 0.07, 'dark'])],
  pictures: { red: [120, 146, leaves('#7a2f2c', '#5b1f1e', false)], dark: [120, 146, leaves('#4b3431', '#33211f', true)] },
};

/** Rough courses of pink and grey stone: the garden walls on both sides of the avenue. */
const stones = (g, w, h) => {
  ground(g, w, h, '#8d8073'); const r = dice(31);
  for (let y = 0, row = 0; y < h; y += h / 5, row++) for (let x = -20 * (row % 2); x < w;) { const a = 18 + 26 * r(); (g.fillStyle = ['#b09a86', '#a4887a', '#b8a793', '#977d70', '#a89c8f'][Math.floor(5 * r())]), g.fillRect(x + 1.5, y + 1.5, a - 3, h / 5 - 3), (x += a); }
  (g.fillStyle = '#c4b5a2'), g.fillRect(0, 0, w, h * 0.09);
};
const arch = (g, x, y, a, h) => { g.beginPath(), g.moveTo(x, y + h), g.lineTo(x, y + a / 2), g.arc(x + a / 2, y + a / 2, a / 2, Math.PI, 0), g.lineTo(x + a, y + h), g.closePath(); };
/** A round-headed opening of the church: a pierced stone screen in the windows, plain dark leaves in the doors. */
const arched = (pierced) => (g, w, h) => {
  ground(g, w, h, '#f0eeea'), arch(g, w * 0.06, h * 0.03, w * 0.88, h), (g.fillStyle = '#d5d0c6'), g.fill(), arch(g, w * 0.17, h * 0.09, w * 0.66, h * 0.89), (g.fillStyle = '#2d3132'), g.fill();
  if (!pierced) return void ((g.fillStyle = '#4a4d4a'), g.fillRect(w * 0.49, h * 0.3, w * 0.02, h * 0.7));
  g.save(), arch(g, w * 0.17, h * 0.09, w * 0.66, h * 0.89), g.clip(), (g.strokeStyle = '#cfcabd'), (g.lineWidth = 3);
  for (let y = 0; y < h; y += 15) for (let x = w * 0.17; x < w; x += 15) g.beginPath(), g.arc(x + ((y / 15) % 2) * 7.5, y, 7, 0, 7), g.stroke();
  g.restore();
};

const CHALK = 0xf0eeea, TILES = 0xb4583c, EAVE = 8.5, NAVE = 11.1;
const gable = (f, a, z, y, high, col, more = 0) => ({ path: [[f, 0], [f]], col, profile: [[a - more, y], [z + more, y], [(a + z) / 2, y + high], [a - more, y]] });
// the garden wall runs on past the church to the way into the park: [from, to]
const GARDEN = [[-14, 9.95], [12.55, 25.3]], KERB = 10.7;
// the pavement lies higher in the game than the floor of the church
const UP = 1.1;
const strips = (f, a, z, y0, y1, o) => { const n = Math.ceil((z - a) / 6); return range(n).map((k) => [f, a + ((z - a) * k) / n, a + ((z - a) * (k + 1)) / n, y0, y1, o, 'stones']); };
const church = {
  name: 'sofias-marasli church', at: AT, seed: 25153, levels: 2, gf: 4.4, fh: 3.1, back: 0, first: 99, style: 5, paint: CHALK,
  ring: [[14.9, 23.4, 1], [23.5, 21.1, 2], [23.2, 20, 1], [28.6, 18.6, 2], [28.9, 19.9, 2], [31.6, 19.2, 2], [34.5, 23.6, 2], [34.8, 28.5, 2], [34.5, 30.4, 2], [31.9, 31.1, 2], [32.2, 32.4, 2], [26.7, 33.8, 2], [26.4, 32.5, 2], [17.9, 34.8, 2]],
  frames: {
    N: { wall: 0 }, T: { wall: 2 }, W: { wall: 13 },
    // from a front into the house, for the roofs that have their gable there
    w: { wall: 13, from: [0, 0.25], to: [0, -14] }, w2: { wall: 13, from: [0, 0.29], to: [0, 0.05] }, t: { wall: 2, from: [0, 0.25], to: [0, -5] }, t2: { wall: 2, from: [0, 0.29], to: [0, 0.05] },
    // the game leaves small mulberries bare, so the two young ones on the pavement are orange trees below; 15 m behind the front, since a tree must stand before the front it is measured from
    B: { wall: 0, from: [0, -15], to: [40, -15] },
  },
  storeys: { 0: [[8.9, 'blind']], 2: [[5.58, 'blind']], 13: [[11.79, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, CHALK], ['T', 0, null, -0.8, 4.4, 0, CHALK], ['W', 0, null, -0.8, 4.4, 0, CHALK]],
  panes: [],
  boxes: [
    ...[['N', 8.9], ['T', 5.58], ['W', 11.79]].flatMap(([f, l]) => [[f, 0, l, -1.5, EAVE, 0, 0.05, CHALK], [f, 0, l, -1.5, 1.1, 0.05, 0.14, 0xd8cdb9], [f, 0, l, 4.5, 4.7, 0.05, 0.16, 0xe3dfd6], [f, 0, l, EAVE - 0.35, EAVE, 0.05, 0.3, 0xe3dfd6]]),
    // the nave stands above its aisles
    ['W', 3, 8.8, EAVE - 0.6, NAVE, -14, 0.06, CHALK], ['W', 2.85, 8.95, NAVE - 0.35, NAVE, -14, 0.22, 0xe3dfd6], ...[0, 2.9, 8.4, 11.3].map((u) => ['W', u, u + 0.48, -1.5, EAVE - 0.35, 0.05, 0.22, CHALK]),
    ['W', 5.83, 5.97, NAVE + 1.1, NAVE + 2, 0.05, 0.19, CHALK], ['W', 5.6, 6.2, NAVE + 1.36, NAVE + 1.5, 0.06, 0.18, CHALK],
    ...GARDEN.flatMap(([a, z]) => [['N', a, z, -1.8, UP + 1.05, KERB - 0.4, KERB, 0xa39382], ['N', a, z, UP + 1.05, UP + 1.15, KERB - 0.46, KERB + 0.06, 0xb9aa97]]),
    // the gate between its marble piers
    ...[9.95, 11.95].flatMap((u) => [['N', u, u + 0.6, -1.8, UP + 3, KERB - 0.6, KERB + 0.06, 0xd9d2c4], ['N', u - 0.07, u + 0.67, UP + 3, UP + 3.2, KERB - 0.67, KERB + 0.13, 0xe2dccf]]), ['N', 10.55, 11.95, -1.8, UP + 2.75, KERB - 0.35, KERB - 0.25, 0x252b29], ['N', 9.99, 10.4, UP + 1.7, UP + 2.1, KERB + 0.06, KERB + 0.09, 0x8a6a35],
  ],
  rails: GARDEN.map(([a, z]) => ['N', a, z, UP + 1.15, 1.1, KERB - 0.2, 'bars', 0x35443d]),
  hedges: [['N', -13.5, 9.5, KERB - 1, UP + 1.5], ['N', 13, 25, KERB - 1.1, UP + 1.3]],
  sweeps: [
    { path: [['N', 0], ['N']], col: TILES, profile: [[0.45, EAVE], [0.45, EAVE + 0.13], [-3, EAVE + 1], [-3, EAVE]] },
    gable('w', 3, 8.8, NAVE, 1.2, TILES, 0.3), gable('w2', 3.2, 8.6, NAVE + 0.02, 1.05, CHALK), gable('t', 0, 5.58, EAVE, 1.2, TILES, 0.3), gable('t2', 0.2, 5.38, EAVE + 0.02, 1.05, CHALK),
  ],
  boards: [...[0.9, 3.7, 6.5].map((u) => ['N', u, u + 1.25, 5, 7.3, 0.07, 'screen']), ['T', 1.7, 3.9, 0, 3.9, 0.17, 'portal'], ['T', 2.2, 3.4, 5.1, 7.3, 0.07, 'screen'], ['W', 4.8, 7, 0, 3.9, 0.17, 'portal'], ['W', 5.3, 6.5, 5.1, 7.3, 0.07, 'screen'], ...GARDEN.flatMap(([a, z]) => strips('N', a, z, UP - 0.4, UP + 1.05, KERB + 0.02))],
  pictures: { screen: [120, 220, arched(true)], portal: [160, 284, arched(false)], stones: [560, 135, stones] },
  street: [
    ...[[10, 7.3, 2], [17, 7.4, 2], [26.8, 3.8, 2], [21.9, -0.2, 2], [22, -6.6, 2], [14.7, -2.7, 2], [16.4, -7.2, 2], [-6.5, 9, 2], [7.1, 14.7, 2], [0.2, -11.9, 2], [-8.7, -8.3, 2]].map(([u, o, r]) => ['clear', 'N', u, o, r, 'tree']),
    ['orange', 'N', 0.5, 12.2, 1.1], ['orange', 'N', -5.7, 12.2, 1.1],
    ['pine', 'N', -1.9, 8.2, 1.6], ['pine', 'N', -9, 7.5, 1.5], ['pine', 'B', 15.8, 15.9, 1.1], ['pine', 'B', 33, 5.8, 1.1], ['mulberry', 'B', 13.4, 10, 0.9],
    ['cypress', 'B', 37, 12.4, 1.1], ['cypress', 'B', 39.5, 11, 1.2], ['cypress', 'B', 40.6, 13.8, 1.2], ['thicket', 'N', 30.5, 5, 0.6], ['thicket', 'N', 33.5, 4, 0.65], ['bush', 'N', 5, 7.5, 1.3], ['bush', 'N', 19, 7.5, 1.3],
  ],
};

const SALMON = 0xdc9a72, BRICK = 0xb5604b;
/** A tall window of the pink house, its leaves shut. */
const slats = (g, w, h) => { ground(g, w, h, '#e6b795'), (g.fillStyle = '#343b40'), g.fillRect(w * 0.12, h * 0.07, w * 0.76, h * 0.88), (g.fillStyle = '#20262a'); for (let y = h * 0.1; y < h * 0.93; y += 6) g.fillRect(w * 0.16, y, w * 0.68, 2); (g.fillStyle = '#4c555a'), g.fillRect(w * 0.485, h * 0.07, w * 0.03, h * 0.88); };
const PINK = [['P', 5.28], ['R', 5.29], ['Q', 5.48], ['G', 11.88], ['I', 11.81]], TOP = 5.4;
const pink = {
  name: 'sofias-marasli pink', at: AT, seed: 450, levels: 2, gf: 2.4, fh: 2, back: 0, first: 99, style: 5, paint: SALMON,
  ring: [[-5.4, 40.9, 1], [-0.1, 39.5, 2], [0.4, 41.3, 1], [5.5, 39.9, 2], [5.1, 38.2, 1], [10.2, 36.8, 2], [13.3, 48.2, 2], [-2.4, 52.4, 2]],
  frames: { Q: { wall: 0 }, R: { wall: 2 }, P: { wall: 4 }, I: { wall: 5 }, H: { wall: 6 }, G: { wall: 7 }, F: { wall: 4, from: [0, 0], to: [16.13, 0] } },
  storeys: { 0: [[5.48, 'blind']], 2: [[5.29, 'blind']], 4: [[5.28, 'blind']], 5: [[11.81, 'blind']], 7: [[11.88, 'blind']] },
  plain: PINK.map(([f]) => [f, 0, null, -0.8, 2.4, 0, SALMON]),
  panes: [],
  boxes: [
    ...PINK.flatMap(([f, l]) => [[f, 0, l, -1.5, TOP, 0, 0.05, SALMON], [f, 0, l, -1.5, 1.5, 0.05, 0.1, BRICK], [f, 0, l, 1.5, 1.65, 0.05, 0.14, 0xe6b795], [f, 0, l, TOP - 0.4, TOP - 0.1, 0.05, 0.15, 0xe6b795]]),
    // the porch between the two wings, under the same roof
    ...[1.75, 3.35].map((u) => ['R', u, u + 0.2, -1.5, TOP - 0.4, 1.4, 1.6, 0xe9e2d4]), ['R', 0, 5.29, TOP - 0.5, TOP, 1.35, 1.7, SALMON], ['R', 0, 5.29, -1.5, 0.9, 0.1, 1.7, BRICK],
  ],
  sweeps: [{ path: [['F', 8], ['F'], ['G'], ['H'], ['I'], ['F', 8]], col: TILES, profile: [[0, TOP - 0.02], [0.5, TOP - 0.02], [0.5, TOP + 0.12], [-5.8, TOP + 2.1]] }],
  boards: [['Q', 2.1, 3.4, 2, 4.4, 0.07, 'slats'], ['P', 1.9, 3.2, 2, 4.4, 0.07, 'slats'], ['R', 2.05, 3.25, 0.9, 4.3, 0.16, 'slats'], ['R', 0.5, 1.5, 2, 4.3, 0.16, 'slats'], ['R', 3.8, 4.8, 2, 4.3, 0.16, 'slats'], ...[2, 5.4, 8.8].map((u) => ['G', u, u + 1.2, 2, 4.4, 0.07, 'slats'])],
  pictures: { slats: [120, 230, slats] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_26': { 6763: flats, 6724: maroon, 25153: church, 450: pink } };

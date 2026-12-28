// Θεόδωρου Δηληγιάννη with Οδυσσέως, by Πλατεία Καραϊσκάκη. Measured on Mapillary 122148056924016, 1287156955144472, 509596753998251, 1805834289748189, 975703889801657, 1036870780520138, 388907953131346 and 515999736773775 (April 2022),
// and on 806724120520694, 501088011507349 and 431573478873677 (August 2022), which have the newer poster of the theatre and the trees in leaf.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1204, -1191];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Small print nobody can read from the street, and names that are not for a game. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w; ) { const b = h * (1.2 + 3 * r()); g.fillRect(a, y, Math.min(b, x + w - a), h), (a += b + h * 0.6); } };
const upright = (text, w, h, back, col, face = 'plain') => [w, h, (g) => { ground(g, w, h, back); [...text].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.55)) / text.length, w * 0.85, face, (h / text.length) * 0.95, col, 800)); }];

function poster(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3fa9bd'), f.addColorStop(1, '#2387a3'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(225,240,240,.35)'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.2), g.quadraticCurveTo(w * 0.24, h * 0.4, w * 0.16, h), g.fill();
  strokes(g, w * 0.36, h * 0.1, w * 0.36, h * 0.05, '#b8323a', 5), strokes(g, w * 0.28, h * 0.19, w * 0.52, h * 0.05, '#b8323a', 8);
  g.lineJoin = 'round';
  for (const [t, y] of [['ΠΡΑΚΤΩΡ', 0.42], ['ΘΟΛΕΦΤΑ', 0.66]]) { says(g, t, w * 0.56, h * y, w * 0.68, 'plain', h * 0.23, '#10242c', 800), (g.strokeStyle = '#10242c'), (g.lineWidth = 12), g.strokeText(t, w * 0.56, h * y, w * 0.68), says(g, t, w * 0.56, h * y, w * 0.68, 'plain', h * 0.23, '#f4f6f2', 800); }
  strokes(g, w * 0.3, h * 0.86, w * 0.5, h * 0.045, '#e6f2f2', 11);
  (g.strokeStyle = '#d8d8d4'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6);
}
function credits(g, w, h) {
  ground(g, w, h, '#8a5638'); for (let k = 0; k < 3; k++) strokes(g, w * (0.08 + 0.05 * k), h * (0.1 + 0.19 * k), w * (0.84 - 0.1 * k), h * 0.09, '#f1e4d2', 20 + k);
  (g.fillStyle = '#241c18'), g.fillRect(0, h * 0.72, w, h * 0.28); for (let k = 0; k < 11; k++) (g.fillStyle = ['#e9e7e0', '#cfd8e2', '#d9c05a'][k % 3]), g.fillRect(w * (0.03 + 0.087 * k), h * 0.78, w * 0.06, h * 0.14);
}
/** A window under a gable; the bars over the light cross in a bow. */
function gable(g, w, h) {
  ground(g, w, h, '#ded8cc'); (g.fillStyle = '#f2efe8'), g.beginPath(), g.moveTo(0, h * 0.2), g.lineTo(w / 2, 2), g.lineTo(w, h * 0.2), g.fill(), g.fillRect(w * 0.08, h * 0.2, w * 0.84, h * 0.8);
  (g.fillStyle = '#d9bfa8'), g.beginPath(), g.moveTo(w * 0.16, h * 0.18), g.lineTo(w / 2, h * 0.05), g.lineTo(w * 0.84, h * 0.18), g.fill();
  (g.fillStyle = '#2f3352'), g.fillRect(w * 0.2, h * 0.28, w * 0.6, h * 0.72); (g.strokeStyle = '#eceae4'), (g.lineWidth = 6), g.strokeRect(w * 0.2, h * 0.28, w * 0.6, h * 0.72);
  g.beginPath(), g.moveTo(w / 2, h * 0.45), g.lineTo(w / 2, h), g.moveTo(w * 0.2, h * 0.45), g.lineTo(w * 0.8, h * 0.45), g.moveTo(w * 0.2, h * 0.3), g.quadraticCurveTo(w / 2, h * 0.5, w * 0.8, h * 0.3), g.stroke();
}
const slats = (back, bar, step, wide) => (g, w, h) => { ground(g, w, h, back); g.fillStyle = bar; for (let x = 1; x < w; x += step) g.fillRect(x, 0, wide, h); };
function wood(g, w, h) {
  ground(g, w, h, '#43230f'); for (let k = 0; k < 4; k++) { const x = w * (0.04 + 0.24 * k); (g.fillStyle = '#1c1a1a'), g.fillRect(x, h * 0.06, w * 0.2, h * 0.2), g.fillRect(x, h * 0.3, w * 0.2, h * 0.42), (g.fillStyle = '#50290f'), g.fillRect(x, h * 0.77, w * 0.2, h * 0.18), (g.fillStyle = '#43230f'), g.fillRect(x + w * 0.09, h * 0.06, w * 0.02, h * 0.66), g.fillRect(x, h * 0.5, w * 0.2, h * 0.02); }
}
function tiles(g, w, h) {
  ground(g, w, h, '#ecebe6'); g.save(), g.translate(w * 0.05, h * 0.92), g.rotate(-0.72), (g.fillStyle = '#c4272e'), g.fillRect(-w * 0.2, -h * 0.17, w * 1.3, h * 0.17), strokes(g, w * 0.04, -h * 0.12, w * 0.56, h * 0.07, '#f2eeea', 31), g.restore();
  strokes(g, w * 0.55, h * 0.78, w * 0.34, h * 0.06, '#33302e', 9); (g.strokeStyle = '#c4272e'), (g.lineWidth = 16), g.strokeRect(8, 8, w - 16, h - 16);
}

const GREEN = 0x0f4c35, CREAM = 0xe3ddd0, DARK = 0x2a2725;
/** A lamp with two milky globes, as they stand all along the pavement of the theatre. */
const globes = (f, u, o) => ({
  rounds: [[f, u, o, 0.06, 0, 2.15, DARK], [f, u, o, 0.13, 0, 0.7, DARK], [f, u - 0.42, o, 0.2, 2.02, 2.38, 0xf1efe8], [f, u + 0.42, o, 0.2, 2.02, 2.38, 0xf1efe8]],
  box: [f, u - 0.44, u + 0.44, 1.95, 2.02, o - 0.03, o + 0.03, DARK],
});
const lampsO = [2.3, 5.6, 10.8].map((u) => globes('O', u, 2)), lampsP = [4.4, 11, 18.4, 24.2].map((u) => globes('P', u, 2.1));
/** ΠΕΡΟΚΕ on the roof, letter by letter, since one sees the sky between the letters: strokes in a field one wide and one high. */
const LETTERS = { Π: [[0, 0.2, 0, 1], [0.6, 0.8, 0, 1], [0.2, 0.6, 0.8, 1]], Ε: [[0, 0.2, 0, 1], [0.2, 0.7, 0, 0.18], [0.2, 0.6, 0.42, 0.6], [0.2, 0.7, 0.82, 1]], Ρ: [[0, 0.2, 0, 1], [0.2, 0.75, 0.82, 1], [0.2, 0.75, 0.38, 0.56], [0.57, 0.75, 0.56, 0.82]], Ο: [[0, 0.2, 0, 1], [0.6, 0.8, 0, 1], [0.2, 0.6, 0, 0.18], [0.2, 0.6, 0.82, 1]], Κ: [[0, 0.2, 0, 1], [0.2, 0.42, 0.4, 0.62], [0.42, 0.6, 0.6, 0.82], [0.58, 0.78, 0.8, 1], [0.42, 0.6, 0.2, 0.42], [0.58, 0.78, 0, 0.22]] };
const roofSign = [...'ΠΕΡΟΚΕ'].flatMap((c, k) => LETTERS[c].map(([a, z, l, t]) => ['O', 4.6 + 1.15 * k + a * 1.1, 4.6 + 1.15 * k + z * 1.1, 17.35 + l * 1.3, 17.35 + t * 1.3, -0.4, -0.25, 0x23262c]));

const theatre = {
  name: 'diligianni-odysseos theatre', at: AT, seed: 16419, levels: 5, gf: 3.7, fh: 3.3, back: 0, first: 9, paint: 0xe6dfd3, slab: [0.2, 0xe9e5da],
  ring: [[-13.4, -9.9, 1], [-7.4, -1.6, 1], [-17.3, 5.7, 0], [-21.6, -2, 0], [-23.5, -10.1, 1]],
  frames: { D: { wall: 0 }, O: { wall: 1 }, N: { wall: 4 } },
  storeys: { 0: [[10.26, 'blind']], 1: [[12.28, 'blind']], 4: [[10.14, 'blind']] },
  plain: [['D', 0, null, -0.8, 3.7, 0, 0xd2ccbf], ['O', 0, null, -0.8, 3.7, 0, 0xcfc8ba], ['N', 0, null, -0.8, 3.7, 0, 0xaaa79f, 0.4]],
  panes: [],
  boxes: [
    ['D', -1.2, 10.8, 3.35, 3.65, 0, 1.2, 0xc9c4b8], ['O', 0, 12.28, 3.36, 3.64, 0, 1.2, 0xc9c4b8], ['N', 0, 10.14, 3.36, 3.64, 0, 0.9, 0xb9b5aa],
    ['D', 0.15, 10.55, 3.72, 10.95, 0.25, 0.9, 0x3a3633], ['O', 1, 12.1, 3.72, 10.95, 0.25, 0.9, 0x3a3633],
    ['D', -1.3, 10.9, 13.2, 13.65, 0, 1.3, CREAM], ['O', 0, 12.28, 13.21, 13.64, 0, 1.3, CREAM], ['N', 0, 10.14, 13.21, 13.64, 0, 1, CREAM],
    ['D', -0.4, 10.5, 16.6, 16.95, 0, 0.4, CREAM], ['O', 0, 12.28, 16.61, 16.94, 0, 0.4, CREAM], ['N', 0, 10.14, 16.61, 16.94, 0, 0.4, CREAM],
    ...[3, 6].flatMap((u) => [['D', u - 0.12, u + 0.12, 11.9, 12.3, 0, 0.22, DARK], ['D', u - 0.12, u + 0.12, 15.1, 15.5, 0, 0.22, DARK]]),
    ...lampsO.map((l) => l.box), ...roofSign,
  ],
  rounds: lampsO.flatMap((l) => l.rounds),
  rails: [['D', -1.25, 10.85, 13.65, 0.6, 1.22, 'bars', 0x3b3f5c], ['O', 0, 12.28, 13.65, 0.6, 1.22, 'bars', 0x3b3f5c], ['N', 0, 10.14, 13.65, 0.6, 0.92, 'bars', 0x3b3f5c], ['D', 1, 7.5, 16.95, 0.6, -0.5, 'bars', 0x3b3f5c]],
  cloths: [['D', 0, 10.2, 3.3, 2.4, 0.8, GREEN], ['O', 0.7, 12.1, 3.3, 2.4, 0.8, GREEN]],
  boards: [
    ['D', 0.2, 10.5, 5.35, 10.35, 0.93, 'poster', 0.25], ['D', 0.2, 10.5, 3.75, 5.3, 0.93, 'credits', 0.2], ['D', 0.15, 10.55, 10.4, 10.95, 0.93, 'names'],
    ['O', 1.05, 12.05, 5.35, 10.35, 0.93, 'poster', 0.25], ['O', 1.05, 12.05, 3.75, 5.3, 0.93, 'credits', 0.2], ['O', 1, 12.1, 10.4, 10.95, 0.93, 'names'],
    ...[0.9, 3.8, 6.7].flatMap((u) => [['D', u, u + 1.7, 11, 13.1, 0.05, 'gable'], ['D', u, u + 1.7, 14, 16.2, 0.05, 'gable']]),
    ...[2, 5.4, 8.8].flatMap((u) => [['O', u, u + 1.7, 11, 13.1, 0.05, 'gable'], ['O', u, u + 1.7, 14, 16.2, 0.05, 'gable']]),
    ['N', 0.1, 10.1, 3.72, 10.9, 0.3, 'slats'], ['N', 0.35, 1.25, 5, 10.4, 0.34, 'sideways'], ['N', 1.6, 8, 3.9, 7, 0.5, 'tiles'],
    ['D', 0.9, 2.8, 0, 2.5, 0.05, 'wood', 0.12], ['D', 3.6, 5.8, 0, 2.5, 0.05, 'wood', 0.12], ['D', 6.7, 8.6, 0, 2.5, 0.05, 'wood', 0.12],
    ['O', 5.2, 7.6, 0, 2.5, 0.05, 'wood', 0.12], ['O', 9, 10.7, 0.6, 2.5, 0.05, 'wood', 0.12], ['O', 3, 3.9, 0, 2.3, 0.05, 'red'], ['N', 3.4, 5.7, 0, 2.9, 0.05, 'wood', 0.12], ['O', 8.05, 8.6, 1.2, 2.1, 0.05, 'bill'],
  ],
  pictures: {
    poster: [600, 290, poster], credits: [500, 74, credits], names: [500, 30, (g, w, h) => { ground(g, w, h, '#d9d6cc'), strokes(g, w * 0.05, h * 0.25, w * 0.9, h * 0.5, '#b5383a', 3); }], gable: [120, 150, gable],
    slats: [250, 100, slats('#45433f', '#d8d5cc', 10, 5)], sideways: upright('ΠΕΡΟΚΕ', 60, 340, '#dedbd2', '#1d1c1c'), tiles: [420, 204, tiles], wood: [170, 180, wood], red: plate(60, 140, '#8a3a24', []), bill: [50, 80, (g, w, h) => { ground(g, w, h, '#cfd59a'), strokes(g, 8, 12, 34, 6, '#5f8a4a', 3), strokes(g, 8, 50, 34, 5, '#a55', 4); }],
  },
  street: [
    ['clear', 'D', -2, 11.6, 3, 'tree'], ['clear', 'D', -7, 10, 4, 'tree'], ['clear', 'D', -10, 13, 4, 'tree'], ['clear', 'D', -12, 9, 4, 'tree'], ['clear', 'D', 2.5, 12, 3, 'tree'], ['clear', 'D', 5.5, 11.8, 2.5, 'tree'], ['clear', 'D', 10.5, 11.7, 2.5, 'tree'],
    ['mulberry', 'O', 3.7, 2, 0.5], ['mulberry', 'O', 8.4, 2, 0.55], ['planter', 'O', 4.4, 1.6], ['planter', 'O', 11.6, 1.2],
  ],
  glows: [['O', 6.4, 1.2, 3.4, 2.6, 1.9, 1], ['D', 4.8, 1.2, 3.4, 2.6, 1.9, 1]],
};

/** The hall behind the theatre: black ribs, here and there a pale one or a loose one. */
function ribs(g, w, h) {
  ground(g, w, h, '#17171a'); for (let x = 0; x < w; x += 6) (g.fillStyle = '#37373c'), g.fillRect(x, 0, 2.5, h);
  for (const x of [0.12, 0.45, 0.8]) (g.fillStyle = '#a7a6a4'), g.fillRect(w * x, h * 0.06, 4, h * 0.86), (g.fillStyle = '#17171a'), g.fillRect(w * x, h * 0.36, 4, h * 0.05);
}
function advert(g, w, h) {
  ground(g, w, h, '#dcdcd4'); (g.fillStyle = '#8dbb3c'), g.fillRect(0, 0, w * 0.2, h), (g.fillStyle = '#e0c62e'), g.fillRect(w * 0.88, 0, w * 0.12, h), (g.fillStyle = '#1f1e22'), g.fillRect(w * 0.05, h * 0.25, w * 0.13, h * 0.75);
  for (let k = 0; k < 6; k++) { g.save(), g.translate(w * (0.34 + 0.18 * (k % 3) + 0.05 * (k > 2)), h * (k > 2 ? 0.72 : 0.3)), g.rotate(-0.3), (g.fillStyle = '#26262b'), g.fillRect(-w * 0.055, -h * 0.13, w * 0.11, h * 0.26), (g.fillStyle = '#b06a4a'), g.fillRect(-w * 0.04, -h * 0.08, w * 0.05, h * 0.16), g.restore(); }
}
const shutter = (g, w, h) => { ground(g, w, h, '#b8aa90'); g.fillStyle = '#968a74'; for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.4); };
function pins(g, w, h) {
  ground(g, w, h, '#d9d3c4'); for (const [x, c] of [[0.2, '#c5342f'], [0.35, '#e9e6dc'], [0.65, '#e9e6dc'], [0.8, '#c5342f'], [0.5, '#e8cf2d']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * 0.36, w * 0.13, h * 0.2, 0, 0, 7), g.fill(), g.fillRect(w * x - w * 0.05, h * 0.06, w * 0.1, h * 0.2);
  (g.fillStyle = '#efeee9'), g.fillRect(w * 0.15, h * 0.66, w * 0.7, h * 0.3), strokes(g, w * 0.22, h * 0.72, w * 0.56, 4, '#777', 6), strokes(g, w * 0.22, h * 0.82, w * 0.5, 4, '#777', 7);
}
function menu(g, w, h) {
  ground(g, w, h, '#2e2824'), says(g, 'Greek', w * 0.3, h * 0.13, w * 0.4, 'brush', h * 0.15, '#eee6d6'), says(g, 'Restaurant', w * 0.42, h * 0.29, w * 0.6, 'brush', h * 0.15, '#eee6d6');
  for (let k = 0; k < 10; k++) { const x = w * (0.12 + 0.19 * (k % 5)), y = h * (k > 4 ? 0.8 : 0.53); (g.fillStyle = '#d8cdb8'), g.beginPath(), g.arc(x, y, h * 0.09, 0, 7), g.fill(), (g.fillStyle = ['#9a5a30', '#7f8f3c', '#b8453a'][k % 3]), g.beginPath(), g.arc(x, y, h * 0.055, 0, 7), g.fill(); }
}
function heart(g, w, h) {
  ground(g, w, h, '#ece5e1'); (g.fillStyle = '#c8222c'), g.beginPath(), g.moveTo(w / 2, h * 0.68), g.bezierCurveTo(-w * 0.2, h * 0.36, w * 0.25, h * 0.16, w / 2, h * 0.32), g.bezierCurveTo(w * 0.75, h * 0.16, w * 1.2, h * 0.36, w / 2, h * 0.68), g.fill();
  strokes(g, w * 0.26, h * 0.38, w * 0.48, h * 0.05, '#fff', 4), strokes(g, w * 0.32, h * 0.46, w * 0.36, h * 0.05, '#fff', 14), strokes(g, w * 0.1, h * 0.78, w * 0.8, h * 0.035, '#b33', 5), strokes(g, w * 0.16, h * 0.87, w * 0.66, h * 0.03, '#555', 6), strokes(g, w * 0.2, h * 0.08, w * 0.6, h * 0.035, '#555', 7);
}
function tickets(g, w, h) {
  ground(g, w, h, '#cdbf9f'); (g.fillStyle = '#8d8069'), g.fillRect(0, 0, w, h * 0.26); (g.fillStyle = '#c23a30'), g.beginPath(), g.arc(w * 0.7, h * 0.13, h * 0.09, 0, 7), g.fill(), (g.fillStyle = '#22262a'), g.fillRect(w * 0.28, h * 0.42, w * 0.44, h * 0.24), (g.fillStyle = '#eceae4'), g.fillRect(w * 0.34, h * 0.45, w * 0.14, h * 0.14);
  (g.fillStyle = '#c33'), g.fillRect(w * 0.08, h * 0.5, w * 0.1, h * 0.07), (g.fillStyle = '#3a78b8'), g.fillRect(w * 0.8, h * 0.52, w * 0.1, h * 0.08), (g.strokeStyle = '#4d8a55'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.1, h * 0.8), g.bezierCurveTo(w * 0.25, h * 0.7, w * 0.3, h * 0.95, w * 0.45, h * 0.78), g.stroke();
}
const RED = 0xb23a4e;
const hall = {
  name: 'diligianni-odysseos hall', at: AT, seed: 16425, levels: 4, gf: 4.3, fh: 2.75, back: 0, first: 9, paint: 0x35343a, slab: [0.1, 0x2a2a2e],
  ring: [[-21.6, -2, 0], [-17.3, 5.7, 1], [-39.2, 20.1, 2], [-40, 6.9, 0], [-40.9, -2.9, 0], [-40.7, -11.1, 1], [-23.5, -10.1, 0]],
  frames: { P: { wall: 1 }, B: { wall: 5 } },
  storeys: { 1: [[26.2, 'blind']], 2: [[13.23, 'blind']], 5: [[17.23, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.3, 0, 0xcabd9f, 0.4], ['B', 0, null, -0.8, 4.3, 0, 0x8f8d88, 0.7]],
  panes: [['P', 9.2, 13.5, 0, 2.9, 0.05, SHOP, CAFE, 3], ['P', 24.6, 26, 0.2, 2.6, 0.05, DOOR], ['B', 3, 5, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['P', 0.4, 26.2, 3.5, 4.3, 0, 1.3, 0xb6b0a3], ['P', 0.1, 26.1, 12.3, 12.6, 0, 0.15, 0x26262a], ['P', 24.4, 26.1, -0.4, 0.18, 0, 0.7, 0xb9b4a8],
    ['P', 22.4, 23.5, 4.4, 5.4, 0.3, 0.8, 0xdcdad2], ['P', 23.9, 25, 4.4, 5.4, 0.3, 0.8, 0xdcdad2], ['B', 0, 17.2, 3.5, 3.85, 0, 0.7, 0x9b9891], ...lampsP.map((l) => l.box),
  ],
  rounds: lampsP.flatMap((l) => l.rounds),
  rails: [['P', 0.4, 26.2, 4.3, 0.85, 1.25, 'bars', 0xdedad0]],
  cloths: [['P', 2.2, 7.5, 3.5, 2.6, 0.7, RED], ['P', 7.6, 13.4, 3.5, 2.6, 0.7, RED]],
  boards: [
    ...[0, 1, 2, 3].map((k) => ['P', 0.05 + 6.52 * k, 6.55 + 6.52 * k, 4.4, 12.3, 0.05, 'ribs']), ...[0, 1, 2].map((k) => ['B', 0.05 + 5.7 * k, 5.7 + 5.7 * k, 4.4, 12.3, 0.05, 'ribs']),
    ['P', 17.3, 22, 4.75, 5.75, 0.3, 'peroke', 0.2], ['P', 17.6, 26, 5.95, 8.4, 0.2, 'advert', 0.1],
    ['P', 0.6, 3.4, 0, 3.4, 0.05, 'tickets'], ['P', 3.7, 6.9, 0, 3, 0.05, 'shutter'], ['P', 7, 7.45, 0.9, 3.1, 0.05, 'down'], ['P', 7.6, 9, 0.6, 3.2, 0.05, 'pins'], ['P', 15.4, 18, 0.4, 2.7, 0.05, 'menu', 0.1],
    ['P', 20, 21.3, 0.4, 2.4, 0.05, 'heart'], ['P', 21.8, 23.5, 2.4, 3.45, 0.05, 'krinos'], ['P', 19.6, 20.9, 3.6, 4.25, 1.33, 'small'], ['P', 7.7, 13.3, 2.48, 2.84, 2.63, 'greek'],
    ['B', 7, 12.5, 0, 2.9, 0.05, 'peeling'], ['B', 12.8, 16.8, 0, 2.9, 0.05, 'shutter'],
  ],
  pictures: {
    ribs: [260, 250, ribs], advert: [440, 130, advert], peroke: plate(430, 92, '#17171a', [['ΠΕΡΟΚΕ', 0.55, 'plain', 88, '#f1f0ec']]), tickets: [200, 230, tickets], shutter: [150, 140, shutter], down: upright('ΠΕΡΟΚΕ', 46, 220, '#c6b999', '#1b1a1a'), pins: [120, 210, pins], menu: [240, 210, menu], heart: [130, 200, heart],
    krinos: plate(180, 112, '#c9ad83', [['ΕΣΤΙΑΤΟΡΙΟ', 0.15, 'plain', 22, '#3b2a20'], ['Κόκκινος Κρίνος', 0.4, 'comic', 25, '#b3202a'], ['RESTAURANT', 0.66, 'plain', 21, '#3b2a20'], ['GRILL HOUSE', 0.87, 'plain', 16, '#3b2a20']]),
    small: plate(150, 74, '#eceae5', [['Κόκκινος Κρίνος', 0.3, 'comic', 20, '#c0202b'], ['RESTAURANT', 0.72, 'plain', 14, '#54504c']]), greek: plate(560, 38, '#a83248', [['TRADITIONAL GREEK RESTAURANT', 0.55, 'slab', 29, '#f3dfe0']]),
    peeling: [280, 146, (g, w, h) => { ground(g, w, h, '#55524e'); const r = dice(12); for (let k = 0; k < 90; k++) (g.fillStyle = ['#a9a6a0', '#8a8782', '#c5c2bb', '#6a6762', '#8f4a44'][Math.floor(r() * 4.3)]), g.fillRect(w * r(), h * r(), 6 + 26 * r(), 5 + 20 * r()); }],
  },
  street: [['clear', 'P', 12.9, 3.5, 1.5, 'tree'], ['mulberry', 'P', 9, 2.1, 0.5], ['mulberry', 'P', 15.4, 2.1, 0.5], ['mulberry', 'P', 21.4, 2.1, 0.5], ['plane', 'B', 9.5, 2.6, 0.85]],
  glows: [['P', 11.2, 1.4, 4, 2.8, 2, 1.2]],
};

const BONE = 0xd9d3c5, GLASS = 0x9fc3cd, H = 3.05;
const floors = [2, 3, 4, 5, 6, 7, 8].map((k) => 4.6 + H * (k - 1));
const hotel = {
  name: 'diligianni-odysseos hotel', at: AT, seed: 28170, levels: 9, gf: 4.6, fh: H, back: 0, first: 9, paint: BONE, slab: [0.1, BONE],
  ring: [[-23.9, 63.2, 2], [-18.9, 45.2, 2], [-22.3, 44.1, 2], [-35.4, 55.8, 2], [-33, 60.1, 2], [-42.9, 67.8, 2], [-45.8, 65.1, 0], [-55.5, 51.6, 1], [-57.1, 49, 1], [-9.9, 15, 1], [2.7, 27.7, 1], [-5.7, 61.3, 0]],
  frames: { S: { wall: 7 }, O: { wall: 8 }, D: { wall: 9 }, K: { wall: 10 }, A: { wall: 9, from: [1.44, -2.5], to: [13.6, -2.5] }, end: { wall: 9, from: [13.6, -2.5], to: [13.6, 0] }, C: { wall: 10, from: [0, -2.5], to: [33.2, -2.5] }, far: { wall: 10, from: [0, 0], to: [0, -2.5] } },
  storeys: { 7: [[3.05, 'blind']], 8: [[58.17, 'blind']], 9: [[17.89, 'blind']], 10: [[34.63, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, 0xc4beb1], ['O', 0, null, -0.8, 4.6, 0, 0xc4beb1], ['D', 13.6, null, -0.8, 4.6, 0, 0xcdc7ba], ['A', 0, null, -0.8, 4.6, 0, 0xa8a297], ['end', 0, null, -0.8, 4.6, 0, 0xb9b3a7], ['C', 0, null, -0.8, 4.6, 0, 0xa8a297], ['far', 0, null, -0.8, 4.6, 0, 0xb9b3a7]],
  panes: [
    ['A', 0.4, 6.3, 0.1, 4, 0.05, BIG, CAFE, 3], ['A', 8.2, 11.8, 0.1, 2.6, 0.05, SHOP, OFFICE, 3], ['A', 8.2, 11.8, 2.75, 4.1, 0.05, BIG, OFFICE, 3], ['C', 1, 32.5, 0.1, 4, 0.05, BIG, OFFICE, 9], ['O', 2, 56, 0.4, 3.6, 0.05, BIG, OFFICE, 14],
    ...[4.6, ...floors].flatMap((y, k) => [['D', 0.5, 13, y + 0.35, y + 2.6, 0.05, BIG, OFFICE, 6, k + 1], ['K', 1, 34, y + 0.35, y + 2.6, 0.05, BIG, OFFICE, 14, k + 1], ['O', 2, 57, y + 0.35, y + 2.6, 0.05, BIG, OFFICE, 20, k + 1]]),
  ],
  boxes: [
    ...[0.2, 4.2, 7.3, 10.5].map((u) => ['D', u, u + 0.8, -0.8, 4.3, -0.6, 0.1, BONE]), ['D', 0, 13.6, 4.2, 4.6, -0.3, 0, BONE], ...[0.2, 5.2, 10.2, 15.2, 20.2, 25.2, 30.2].map((u) => ['K', u, u + 0.8, -0.8, 4.3, -0.6, 0.1, BONE]), ['K', 0, 34.6, 4.21, 4.6, -0.3, 0, BONE],
    ['D', 14.2, 16, -0.8, 29.4, 0, 0.35, 0xd3cdbf],
    ['D', -1.1, 13.6, 4.3, 5.35, 0, 1.9, BONE], ['K', 0, 35.7, 4.31, 5.34, 0, 1.9, BONE], ['O', 1, 57, 4.3, 5.2, 0, 1.1, BONE],
    ...floors.flatMap((y) => [['D', -1, 13.6, y - 0.2, y + 0.45, 0, 1.75, BONE], ['K', 0, 35.6, y - 0.19, y + 0.44, 0, 1.75, BONE], ['O', 1, 57, y - 0.2, y + 0.45, 0, 1.1, BONE]]),
    ['D', 6.1, 6.9, 0, 1.7, 0.5, 1.1, 0xe0b41f], ['D', 6.2, 6.8, 0.7, 1.5, 1.1, 1.13, 0x2c3a4a],
  ],
  floors: [['D', [[0, 0], [13.6, 0], [13.6, -2.55], [1.4, -2.55]], 4.58, false, 0xc9c3b6], ['K', [[0, 0], [34.6, 0], [33.2, -2.55], [0, -2.55]], 4.58, false, 0xc9c3b6]],
  rails: [['D', -1, 13.55, 5.35, 0.25, 1.85, 'bars', 0x5c6470], ...floors.flatMap((y) => [['D', -1, 13.55, y + 0.45, 0.6, 1.7, 'glass', GLASS], ['K', 0, 35.6, y + 0.45, 0.6, 1.7, 'glass', GLASS], ['O', 1, 57, y + 0.45, 0.6, 1.05, 'glass', GLASS]])],
  street: [['clear', 'D', 5.5, 8.4, 2, 'tree'], ['clear', 'D', 12.5, 18.9, 4, 'tree'], ['clear', 'D', 7, 22, 6, 'tree'], ['plane', 'D', 5.6, 4, 0.56], ['plane', 'D', 11, 4, 0.59], ['plane', 'D', 15.5, 4, 0.52], ['palm', 'D', 1, 17.9, 0.75], ['fan', 'D', 2.6, 18, 0.6], ...[2, 4, 6.8, 8.6, 10, 12.4, 14, 16.8].map((u) => ['bollard', 'D', u, 4.8])],
  boards: [], pictures: {},
  glows: [['A', 3, 1, 3.6, 2.4, 2.4, 1]],
};

const BLUE = '#1d3f86', WHITE = 0xe6e4de, YOLK = 0xe8b71c, F = 2.6;
const tag = (text) => [240, 60, (g, w, h) => { ground(g, w, h, '#c9c7c0'), (g.fillStyle = BLUE), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w * 0.93, h), g.lineTo(0, h), g.fill(), says(g, text, w * 0.47, h * 0.45, w * 0.8, 'plain', 31, '#f3f5f8'), (g.fillStyle = '#d8b13a'), g.fillRect(w * 0.12, h * 0.8, w * 0.68, 3); }];
/** The station's flower: petals in a ring. */
const flower = (g, x, y, r) => { (g.fillStyle = '#eef2f7'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = BLUE); for (let k = 0; k < 8; k++) g.beginPath(), g.ellipse(x + Math.cos(k * 0.785) * r * 0.58, y + Math.sin(k * 0.785) * r * 0.58, r * 0.3, r * 0.17, k * 0.785, 0, 7), g.fill(); };
function station(g, w, h) {
  ground(g, w, h, BLUE), says(g, 'AEGEAN', w / 2, h * 0.09, w * 0.86, 'plain', h * 0.1, '#f4f6fa'), flower(g, w * 0.58, h * 0.29, w * 0.27), says(g, '24 h', w / 2, h * 0.53, w * 0.8, 'plain', h * 0.15, '#f4f6fa'), says(g, 'Parking', w / 2, h * 0.68, w * 0.86, 'plain', h * 0.1, '#f4f6fa');
  (g.fillStyle = '#f4f6fa'), g.fillRect(w * 0.1, h * 0.78, w * 0.8, h * 0.18), (g.fillStyle = BLUE), g.beginPath(), g.moveTo(w * 0.2, h * 0.87), g.lineTo(w * 0.45, h * 0.8), g.lineTo(w * 0.45, h * 0.94), g.fill(), g.fillRect(w * 0.44, h * 0.85, w * 0.34, h * 0.04);
}
function prices(g, w, h) {
  ground(g, w, h, '#2a5aa8'); [['Unleaded 95', '2.299'], ['S.Unleaded 100', '2.449'], ['Diesel', '2.149']].forEach(([a, b], k) => { const y = h * (0.02 + 0.325 * k); says(g, a, w / 2, y + h * 0.07, w * 0.86, 'plain', h * 0.085, '#f1f4f8'), (g.fillStyle = '#1a1214'), g.fillRect(w * 0.12, y + h * 0.13, w * 0.76, h * 0.17), says(g, b, w / 2, y + h * 0.22, w * 0.7, 'plain', h * 0.15, '#f0462c'); });
}
function hanging(g, w, h) { ground(g, w, h, BLUE), (g.fillStyle = '#c8323a'), g.fillRect(0, h * 0.92, w, h * 0.08), says(g, 'AEGEAN', w / 2, h * 0.12, w * 0.86, 'plain', h * 0.11, '#f4f6fa'), flower(g, w / 2, h * 0.44, w * 0.34), says(g, 'Parking', w / 2, h * 0.8, w * 0.84, 'plain', h * 0.11, '#f4f6fa'); }
const deck = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 4.4 + F * k);
const plinth = (f, u, a = 0.95) => [[f, u, u + a, -0.8, 1.2, -0.95, 0.02, YOLK], [f, u, u + a, 1.2, 4.4, -0.95, 0, WHITE]];
const pillars = [1.4, 6.4, 11.5, 16.6, 21.7];
const parking = {
  name: 'diligianni-odysseos parking', at: AT, seed: 31574, levels: 8, gf: 4.4, fh: F, back: 0, first: 9, paint: 0xd6d3cb, slab: [0.1, 0xb4b0a6],
  ring: [[15.3, -13.9, 1], [13.3, -20, 1], [16.7, -42.5, 1], [29.6, -39.7, 0], [32.2, -26.3, 2], [28.1, -26.2, 2], [29.1, -16, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 }, A: { wall: 1, from: [0, -5], to: [21.56, -5] }, B: { wall: 1, from: [21.56, -5], to: [26.25, -7.35] }, end: { wall: 1, from: [26.25, -7.35], to: [28.5, -2.9] }, far: { wall: 1, from: [0, 0], to: [0, -5] }, L: { wall: 0, from: [0.9, 1.1], to: [0.9, 2.7] }, R: { wall: 0, from: [1.15, 2.7], to: [1.15, 1.1] } },
  storeys: { 0: [[6.42, 'blind']], 1: [[22.76, 'blind']], 2: [[13.2, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, WHITE], ['A', 0, null, -0.8, 4.4, 0, 0xcfccc4], ['B', 0, null, -0.8, 4.4, 0, 0xcfccc4], ['end', 0, null, -0.8, 4.4, 0, 0xc4c1b9], ['far', 0, null, -0.8, 4.4, 0, 0xc4c1b9]],
  panes: [['A', 1, 20.8, 2.5, 3.6, 0.05, BIG, OFFICE, 14], ['A', 9.5, 13, 0.1, 2, 0.05, SHOP, SMALL, 2], ['B', 0.6, 4.4, 2.5, 3.6, 0.05, BIG, OFFICE, 3]],
  boxes: [
    ['A', 0.3, 9, 0, 2, 0.02, 0.04, 0x232427], ['A', 13.5, 21, 0, 2, 0.02, 0.04, 0x232427],
    ...pillars.flatMap((u) => plinth('W', u)), ...plinth('S', 5.4), ['W', 0, 22.7, 3.75, 4.4, -0.35, -0.02, 0xc9c7c0], ['S', 0.1, 6.4, 3.75, 4.4, -0.35, -0.02, 0xc9c7c0],
    // The decks are open: a dark skin on the wall stands for the depth behind the parapets.
    ['W', 0, 22.76, 4.6, 22.5, 0, 0.04, 0x2b2b2c], ['S', 0, 6.42, 4.6, 22.5, 0, 0.04, 0x2b2b2c], ['N', 0, 13.2, 4.6, 22.5, 0, 0.04, 0x2b2b2c],
    ...deck.flatMap((y) => [['W', 0, 22.98, y, y + 1.25, 0, 1, 0xb5b0a5], ['S', -0.22, 6.42, y + 0.01, y + 1.24, 0, 1, WHITE], ['N', 0, 14.2, y + 0.01, y + 1.24, 0, 1, 0xb5b0a5]]),
    ...[[4.6, 4], [10, 3], [10.3, 1], [15.6, 3], [21, 3], [11, 7], [20.4, 6], [4.9, 1]].map(([u, k]) => ['W', u, u + 0.55, deck[k] - 0.7, deck[k] + 1.1, 1, 1.12, 0x68793f]),
    ['W', 13.2, 14, 0.15, 1.75, -2.6, -2, 0x24427c], ['W', 14.6, 15.4, 0.15, 1.75, -2.6, -2, 0x24427c], ['W', 13.3, 13.9, 1, 1.5, -2, -1.98, 0xd9dde2], ['W', 14.7, 15.3, 1, 1.5, -2, -1.98, 0xd9dde2], ['W', 12.5, 16.5, -0.3, 0.15, -3, -1.5, 0xc9c5ba],
    ['S', 0.92, 1.13, 4.9, 8.1, 1.1, 2.7, 0x1d3f86],
  ],
  floors: [['W', [[0, 0], [22.78, 0], [28.5, -2.9], [26.25, -7.4], [21.56, -5.05], [0, -5.05]], 4.38, false, 0xb9b6ae]],
  boards: [
    ...[...'GNIKRAP'].map((c, k) => ['S', 4.3, 5.7, deck[k + 1] + 0.08, deck[k + 1] + 1.18, 1.03, `big${c}`]),
    ['W', 2.5, 4.9, 3.78, 4.38, 0.05, 'wash', 0.1], ['W', 7.5, 9.9, 3.78, 4.38, 0.05, 'lube', 0.1], ['W', 12.6, 15, 3.78, 4.38, 0.05, 'parts', 0.1], ['W', 17.7, 20.1, 3.78, 4.38, 0.05, 'park', 0.1], ['S', 1.8, 4.2, 3.78, 4.38, 0.05, 'park', 0.1],
    ['W', 1.55, 2.2, 1.3, 3.7, 0.03, 'down'], ['W', 6.55, 7.2, 1.3, 3.7, 0.03, 'fuel'], ['S', 0.1, 1.25, 1.5, 3.7, 0.12, 'station', 0.3], ['W', 21.2, 22.7, 2, 3.7, 0.2, 'prices', 0.4], ['L', 0.02, 1.58, 4.95, 8.05, 0.03, 'hanging', 0.35], ['R', 0.02, 1.58, 4.95, 8.05, 0.03, 'hanging', 0.35],
  ],
  pictures: {
    ...Object.fromEntries([...'PARKING'].map((c) => [`big${c}`, plate(80, 80, '#e6e4de', [[c, 0.54, 'plain', 98, '#a3141f']])])),
    wash: tag('Πλυντήριο'), lube: tag('Λιπαντήριο'), parts: tag('Αξεσουάρ'), park: tag('24h Parking'), down: upright('PARKING', 60, 230, '#e6e4de', '#b8323c'), fuel: upright('ΚΑΥΣΙΜΑ', 60, 230, '#e6e4de', '#b8323c'), station: [130, 248, station], prices: [170, 190, prices], hanging: [160, 318, hanging],
  },
  street: [['clear', 'S', -1.2, 12.2, 2.5, 'tree'], ['clear', 'S', 2.5, 12.2, 2.5, 'tree'], ['clear', 'S', 9, 11.4, 2.5, 'tree'], ['clear', 'W', 26.7, 11.6, 2, 'tree']],
  glows: [['W', 14, -1.5, 3.8, 6, 3, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_22': { 16419: theatre, 16425: hall, 28170: hotel, 31574: parking } };

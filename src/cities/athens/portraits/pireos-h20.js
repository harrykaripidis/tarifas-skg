// The derelict factory on Πειραιώς. Measured on Mapillary 635996808572575 and 1028218021491493 (January 2023), 604206025074507 beside them.
// The map draws the whole plot as one house. Two photographs crossed put the front 6.15 m behind that line and the fence 2 m behind it, so the ring is only the front block
// and the yard, the gate and the hall at the back hang on its front: map's o = o here less 6.15, u is the same.
import { ground } from './draw.js';

const AT = [-3987, 1598];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const GF = 4.4, FH = 3.65, TOP = GF + 2 * FH, LONG = 20.9, FENCE = 4.15;

/** One bay between two fins, 10.9 m high: boarded below, two rows of broken steel windows above. */
const bay = (seed) => (g, w, h) => {
  const r = dice(seed), Y = (y) => h - (y / 10.9) * h, m = h / 10.9; ground(g, w, h, '#e8e5de');
  for (let k = 0; k < 16; k++) (g.fillStyle = `rgba(105,98,84,${0.05 + 0.09 * r()})`), g.fillRect(w * r(), Y([4.7, 8.2, 10.9][k % 3]), 2 + 7 * r(), m * (0.3 + 0.9 * r()));
  (g.fillStyle = '#9b9c99'), g.fillRect(w * 0.05, Y(3.9), w * 0.9, m * 3.5), (g.fillStyle = '#85878599'), g.fillRect(w * 0.05, Y(2.1), w * 0.9, 3), g.fillRect(w * 0.5, Y(3.9), 2, m * 3.5);
  if (seed % 2) (g.fillStyle = '#34383a'), g.fillRect(w * 0.42, Y(3.8), w * 0.4, m * 0.75);
  for (const [low, high] of [[4.85, 7.2], [8.3, 10.8]]) {
    (g.fillStyle = '#3b4041'), g.fillRect(w * 0.04, Y(high), w * 0.92, m * (high - low));
    for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) {
      (g.fillStyle = ['#33393a', '#59615f', '#7b827d', '#a3a59c', '#454b4b'][Math.floor(5 * r())]);
      g.fillRect(w * (0.05 + 0.227 * k), Y(high - (j ? 0.95 : 0.05)), w * 0.21, m * (j ? high - low - 1 : 0.82));
    }
    (g.fillStyle = '#c9c6ba'); for (let k = 0; k <= 8; k++) g.fillRect(w * (0.04 + 0.115 * k) - 1.5, Y(high), k % 2 ? 2 : 4, m * (high - low)); g.fillRect(w * 0.04, Y(high - 0.9), w * 0.92, 4), g.fillRect(w * 0.02, Y(low), w * 0.96, 7);
  }
};
/** The staircase: one sheet of small panes from the ground to the eaves. */
function stairs(g, w, h) {
  const r = dice(23), n = 6, rows = 17; ground(g, w, h, '#a39c86');
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) (g.fillStyle = ['#aaa68f', '#a29f8a', '#9a9884', '#b2ad96', '#7d8073'][Math.floor(4.15 * r())]), g.fillRect((w * x) / n + 2, (h * y) / rows + 2, w / n - 4, h / rows - 3);
  (g.fillStyle = '#d2ccb8'); for (const x of [0, 2, 4, 6]) g.fillRect((w * x) / n - 3, 0, 6, h);
}
function stones(g, w, h) {
  const r = dice(5); ground(g, w, h, '#8d8678');
  for (let y = 0; y < 5; y++) for (let x = -1; x < 17; x++) (g.fillStyle = ['#b9b09c', '#a89e89', '#c6beac', '#978f7f'][Math.floor(4 * r())]), g.beginPath(), g.ellipse((x + 0.5 + 0.5 * (y % 2) + 0.25 * r()) * (w / 16), (y + 0.55) * (h / 5), w / 34, h / 11.5, 0.5 * r(), 0, 7), g.fill();
  (g.fillStyle = '#bdb6a5'), g.fillRect(0, 0, w, h * 0.09);
}
/** Painted sheets tied to the fence: the letters on them cannot be read. */
const sheet = (back, ink, seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back), (g.strokeStyle = ink), (g.lineWidth = w * 0.09), (g.lineJoin = 'round');
  for (let k = 0; k < 4; k++) { g.beginPath(); for (let j = 0; j < 6; j++) g.lineTo(w * (0.15 + 0.7 * r()), h * (0.06 + 0.23 * k + 0.18 * r())); g.stroke(); }
};
function gate(g, w, h) {
  const r = dice(9); ground(g, w, h, '#c9c7ac'), (g.strokeStyle = '#6d6c66'), (g.lineWidth = 3), g.beginPath();
  for (let k = 0; k < 26; k++) g.lineTo(w * (0.12 + 0.029 * k), h * (0.25 + 0.5 * r())); g.stroke(), (g.fillStyle = '#8b8a74'), g.fillRect(w / 2 - 2, 0, 4, h);
}
/** The hall across the yard: two storeys, with a long gallery before the upper one. */
function hall(g, w, h) {
  ground(g, w, h, '#cfc3a2'); (g.fillStyle = '#8f8265'), g.fillRect(0, h * 0.08, w, h * 0.3), g.fillRect(0, h * 0.62, w, h * 0.38);
  (g.fillStyle = '#4d4a41'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.02 + 0.11 * k), h * 0.13, w * 0.08, h * 0.22), g.fillRect(w * (0.02 + 0.11 * k), h * 0.68, w * 0.08, h * 0.25);
  (g.fillStyle = '#ded4b6'), g.fillRect(0, h * 0.38, w, h * 0.17);
}

const WHITE = 0xe6e3dc, FIN = 0xcfccc2, OLIVE = 0xb7b78c, IRON = 0xc2bda9, STONE = 0xa79f8d;
const fins = [0.2, 3.05, 5.95, 8.8, 11.65, 14.5, 17.35];
const factory = {
  name: 'pireos-h20 factory', at: AT, seed: 2052, levels: 3, gf: GF, fh: FH, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xb9b5aa], worn: 0.35,
  ring: [[19.93, 4.05, 1], [7.96, 21.18, 0], [2.1, 17.08, 2], [14.07, -0.05, 2]],
  frames: { N: { wall: 0 }, E: { wall: 3 } },
  storeys: { 0: [[LONG, 'blind']], 2: [[LONG, 'blind']], 3: [[7.15, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, WHITE, 0.45], ['E', 0, null, -0.8, GF, 0, WHITE, 0.45]],
  boxes: [
    ...fins.map((u) => ['N', u - 0.16, u + 0.16, -0.8, TOP - 0.05, 0, 0.6, FIN]), ['N', LONG - 0.3, LONG, -0.8, TOP - 0.05, 0, 0.6, FIN],
    ['N', 0, LONG + 1.1, TOP, TOP + 0.22, -7.1, 1.5, 0x8d8679],
    ['N', 0, 26.15, -0.8, 1, FENCE - 0.2, FENCE + 0.15, STONE], ['N', 32.1, 35.2, -0.8, 1, FENCE - 0.2, FENCE + 0.15, STONE],
    ['N', 26.15, 27.05, -0.8, 4.65, FENCE - 0.35, FENCE + 0.4, OLIVE], ['N', 31.2, 32.1, -0.8, 4.65, FENCE - 0.35, FENCE + 0.4, OLIVE],
    ['N', 23.9, 35.2, 4.65, 4.95, 2.85, 5.45, 0xc3c29b], ['N', 27.05, 31.2, 0.05, 1, FENCE - 0.05, FENCE + 0.03, 0xc9c7ac],
    ['N', 13, 34, -0.8, 7.4, -19.2, -13, 0xcfc3a2], ['N', 13, 34.4, 7.4, 7.6, -19.4, -12, 0x9a8f78],
  ],
  rails: [['N', 0, 26.15, 1, 2, FENCE, 'bars', IRON], ['N', 32.1, 35.2, 1, 2, FENCE, 'bars', IRON], ['N', 27.05, 31.2, 1, 3.1, FENCE, 'bars', IRON]],
  boards: [
    ...fins.slice(0, 6).map((u, k) => ['N', u + 0.18, fins[k + 1] - 0.18, 0.1, 11, 0.05, ['bayA', 'bayB', 'bayC'][k % 3]]), ['N', 17.55, 20.55, 0.2, 11.4, 0.05, 'stairs'],
    ...[0, 1, 2, 3, 4, 5].map((k) => ['N', 0.02 + 4.35 * k, 4.35 + 4.35 * k, 0, 1, FENCE + 0.18, 'stones']), ['N', 32.12, 35.18, 0, 1, FENCE + 0.18, 'stones'],
    ['N', 12.4, 12.8, 0.95, 2.6, FENCE + 0.12, 'yellow'], ['N', 15.5, 15.95, 0.95, 2.6, FENCE + 0.12, 'teal'], ['N', 19, 19.6, 0.95, 2.6, FENCE + 0.12, 'yellow'], ['N', 22.4, 23.05, 0.95, 2.6, FENCE + 0.12, 'teal'], ['N', 32.6, 33.8, 1.05, 2.5, FENCE + 0.12, 'yellow'],
    ['N', 27.07, 31.18, 0.07, 0.98, FENCE + 0.06, 'gate'], ['N', 20, 33.9, 0, 7.3, -12.95, 'hall'],
  ],
  pictures: { bayA: [150, 640, bay(7)], bayB: [150, 640, bay(12)], bayC: [150, 640, bay(31)], stairs: [170, 634, stairs], stones: [420, 96, stones], yellow: [70, 190, sheet('#d9c52c', '#3f4a3a', 3)], teal: [70, 190, sheet('#35b9c4', '#1f3f52', 8)], gate: [380, 84, gate], hall: [430, 226, hall] },
  street: [['clear', 'N', 5.9, 15, 2.5, 'tree'], ['clear', 'N', 22.9, 14.5, 2.5, 'tree'], ['clear', 'N', 31.4, 14.3, 2.5, 'tree'], ...[3, 10, 17, 24, 31].map((u) => ['clear', 'N', u, 12.5, 4, 'stuff']), ['bush', 'N', 23.4, 4.9, 0.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '2_33': { 2052: factory } };

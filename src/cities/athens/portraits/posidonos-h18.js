// The blue mirror-glass office block on Ποσειδώνος at Λεωφόρος Αλίμου. Measured on Mapillary 738051877749891 (December 2023), the only photo there is.
// The map's 16.5 m is storeys times a guess: against its own 36.9 m of front the photo makes the house about 18.5 m high.
// Only the front towards Αλίμου is seen; the other sides repeat its glass.
import { ground } from './draw.js';

const AT = [-1501, 7669];
const GF = 5.2, FH = 3.3, OUT = 0.6, L = 36.86;
const WHITE = 0xd6d2c8, NIGHT = 0x142433, BLUE = 0x24425c;
const up = (k) => GF + FH * (k - 1);

/** Mirror glass, one storey to each of rows: a tall pane over a low one. The sky in it fades towards the street. */
const mirror = (cols, rows, hi, lo) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.25, h); f.addColorStop(0, hi), f.addColorStop(1, lo), ground(g, w, h, f);
  const a = w / cols, b = h / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) (g.fillStyle = (c * 7 + r * 5) % 4 < 2 ? 'rgba(150,190,220,.07)' : 'rgba(5,12,22,.10)'), g.fillRect(c * a, r * b, a, b * (c % 3 ? 0.72 : 1));
  g.fillStyle = '#0f1c28';
  for (let c = 0; c <= cols; c++) g.fillRect(c * a - 1.5, 0, 3, h);
  for (let r = 0; r <= rows; r++) g.fillRect(0, r * b - 2, w, 4), g.fillRect(0, (r + 0.72) * b - 1, w, 2.5);
};

/** The showroom: dark clear glass in thin white frames, pale things and lamps far inside. */
const showroom = (cols) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1a2830'), f.addColorStop(0.6, '#33444a'), f.addColorStop(1, '#1d2624'), ground(g, w, h, f);
  for (let c = 0; c < cols; c++) {
    const x = (w * c) / cols, b = w / cols;
    (g.fillStyle = c % 3 === 1 ? '#8fa79f' : '#56696a'), g.fillRect(x + b * 0.2, h * (c % 2 ? 0.42 : 0.55), b * 0.55, h * (c % 2 ? 0.5 : 0.37));
    (g.fillStyle = '#e6e2cf'), g.fillRect(x + b * 0.3, h * 0.14, b * 0.3, 3);
  }
  g.fillStyle = '#d2d3ce';
  for (let c = 0; c <= cols; c++) g.fillRect((w * c) / cols - 2, 0, 4, h);
  g.fillRect(0, 0, w, 4), g.fillRect(0, h * 0.28, w, 3), g.fillRect(0, h - 5, w, 5);
};

// The glass that stands forward steps back by one bay in each storey on the way down, on both sides of the round bay.
const forward = [[4, 7, 11.8, 'g4'], [3, 0.6, 9.5, 'l3'], [2, 0.6, 7.2, 'l2'], [1, 0.6, 5, 'l1'], [4, 20.3, 25, 'g4'], [3, 22.5, 36.2, 'r3'], [2, 24.6, 36.2, 'r2'], [1, 26.8, 36.2, 'r1']];
const high = (k) => (k === 4 ? 18 : up(k + 1));
const eyes = [1.5, 4.3, 25.8, 28.5, 31.2, 33.9];

const long = { S: 5.38, S1: 8.5, S2: 5.42, S3: 4.84, S4: 4.57, B: 5.21 };
const sides = Object.entries(long).flatMap(([f, l]) => [1, 2, 3, 4].map((k) => [f, 0.5, l - 0.5, up(k) + 0.02, up(k + 1) - (k === 4 ? 0.5 : 0), 0.05, k > 2 ? 'g4' : 'l1']));

const block = {
  name: 'posidonos-h18 mirror', at: AT, seed: 27632, levels: 5, gf: GF, fh: FH, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring: [[5.8, 10.4, 1], [0.7, 8.9, 2], [3.1, 0.7, 1], [-2.1, -0.8, 2], [-0.7, -5.4, 1], [-5.1, -6.7, 2], [-3.7, -11.6, 2], [2, -9.9, 2], [3.4, -14.5, 2], [7.5, -13.3, 2], [11.4, -26.4, 2], [16.4, -24.9, 1]],
  frames: { S: { wall: 0 }, S1: { wall: 1 }, S2: { wall: 2 }, S3: { wall: 3 }, S4: { wall: 4 }, B: { wall: 10 }, N: { wall: 11 } },
  storeys: Object.fromEntries([5.38, 8.5, 5.42, 4.84, 4.57, 5.03, 5.95, 4.88, 4.21, 13.61, 5.21, L].map((l, k) => [k, [[l, 'blind']]])),
  plain: ['N', 'S', 'S1', 'S2', 'S3', 'S4', 'B'].map((f) => [f, 0, null, -0.8, GF, 0, WHITE]),
  panes: [],
  rounds: [
    // Plain colour, since the game's own round windows have beige frames.
    ['N', 16.4, 0, 2.1, -0.4, GF, NIGHT, -90, 90],
    ...[1, 2, 3, 4].map((k) => ['N', 16.4, 0, 2.1, up(k), high(k), [0, 0x203c54, 0x2a4c68, 0x345b79, 0x3e6988][k], -90, 90]),
    ...[1, 2, 3, 4].flatMap((k) => [0, 0.72].map((s) => ['N', 16.4, 0, 2.13, up(k) + FH * s, up(k) + FH * s + 0.08, 0x0f1c28, -90, 90])),
    ...[-75, -45, -15, 15, 45, 75].map((d) => ['N', 16.4 + 2.1 * Math.sin((d * Math.PI) / 180), 2.1 * Math.cos((d * Math.PI) / 180), 0.045, 0, 18, 0x0f1c28]),
    ['N', 16.4, 0, 2.4, 18, 18.95, WHITE, -90, 90],
  ],
  boxes: [
    ['N', 0, 0.6, -0.8, 15.1, 0, OUT, WHITE], ['N', L - 0.66, L, -0.8, 15.1, 0, OUT, WHITE],
    ['N', 0, 7, 15.1, 18.7, 0, OUT, WHITE], ['N', 25, L, 15.1, 18.7, 0, OUT, WHITE], ['N', 7, 25, 18, 18.7, 0, OUT + 0.02, WHITE],
    ...forward.map(([k, a, z]) => ['N', a, z, up(k), high(k), 0, OUT - 0.02, NIGHT]),
    ['N', 11.5, 12.4, -0.8, 15.08, 0, OUT - 0.04, WHITE], ['N', 19.9, 20.8, -0.8, 15.08, 0, OUT - 0.04, WHITE], ['N', 25.2, 25.9, -0.8, 4.7, 0, OUT - 0.04, WHITE], ['N', 30.8, 31.4, -0.8, 4.1, 0, 0.9, WHITE],
    ['N', 11.4, 14.4, 4.7, 5.25, 0, 0.95, WHITE], ['N', 18.4, 20.9, 4.7, 5.25, 0, 0.95, WHITE], ['N', 25, 27.4, 4.7, 5.18, 0, 0.95, WHITE],
    ...eyes.flatMap((u) => [['N', u - 0.3, u + 1.6, 15.78, 15.9, OUT, OUT + 0.12, WHITE], ['N', u + 0.42, u + 0.88, 15.36, 15.76, OUT, OUT + 0.03, BLUE]]),
    ['N', 9, 13.9, 18.7, 19.1, -0.5, -0.3, BLUE], ['N', 19, 24, 18.7, 19.1, -0.5, -0.3, BLUE],
    ['N', -4.8, -4.1, -0.8, 4.6, -0.7, 0, WHITE], ['N', -4.8, 0, 4.2, 4.6, -0.7, 0, WHITE], ['N', -4.8, 0, 4.6, 5.5, -0.6, -0.1, BLUE],
  ],
  boards: [
    ['N', 0.7, 11.4, 0, 4.6, 0.05, 'show', 0.25], ['N', 20.9, 25.1, 0, 4.6, 0.05, 'room', 0.25], ['N', 26, 30.7, 0, 4.6, 0.05, 'room', 0.25],
    ['N', 12.5, 14.25, 0, 4.6, 0.05, 'entry', 0.1], ['N', 18.55, 19.85, 0, 4.6, 0.05, 'entry', 0.1],
    ['S', 0.5, 4.9, 0, 4.6, 0.05, 'room', 0.25], ['S2', 0.5, 4.9, 0, 4.6, 0.05, 'room', 0.25], ['S4', 0.5, 4.1, 0, 4.6, 0.05, 'room', 0.25],
    ['N', 0.6, 18.4, GF, 18, 0.04, 'behind'], ['N', 18.4, 36.2, GF, 18, 0.04, 'behind'], ['N', 31.5, 36.2, 0, GF, 0.05, 'low'],
    ...forward.map(([k, a, z, name]) => ['N', a, z, up(k), high(k), OUT, name]),
    ...eyes.map((u) => ['N', u, u + 1.3, 15.9, 17.9, OUT + 0.02, 'eye']), ...sides,
  ],
  pictures: {
    show: [540, 230, showroom(8)], room: [220, 230, showroom(3)], entry: [90, 230, mirror(2, 1, '#22333d', '#10191d')],
    behind: [640, 460, mirror(16, 4, '#2c4f6b', '#14283a')], low: [188, 208, mirror(4, 2, '#15222d', '#0c141b')], eye: [60, 90, mirror(1, 1, '#4c7694', '#28475f')],
    g4: [192, 120, mirror(4, 1, '#4d7b9c', '#305672')], l3: [356, 132, mirror(8, 1, '#45708f', '#2b4e69')], l2: [264, 132, mirror(6, 1, '#365d7b', '#23425a')], l1: [176, 132, mirror(4, 1, '#2b4d68', '#1b3448')],
    r3: [548, 132, mirror(12, 1, '#3a617e', '#24435b')], r2: [464, 132, mirror(10, 1, '#294860', '#182d3e')], r1: [376, 132, mirror(8, 1, '#1b3142', '#101d29')],
  },
  glows: [['N', 6, 1.6, 4, 3, 2.4, 1]],
  street: [
    ['mulberry', 'N', 9.3, 5, 0.8], ['mulberry', 'N', 22.3, 5, 0.6], ['bush', 'N', 1.8, 2, 0.8], ['bush', 'N', 28.4, 2, 0.9],
    ...[1.2, 2.4, 3.6, 4.8].map((o) => ['bollard', 'N', 37.6, o]),
  ],
};

export const PORTRAITS = { '12_57': { 27632: block } };

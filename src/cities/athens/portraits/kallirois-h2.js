// Καλλιρρόης with the side street by the Suzuki showroom, two houses. Measured on Mapillary 1712259012450128 and 102856545711166 (March 2022), 629730538387542, 734370314680551, 2371462849686086, 421247956734955, 383919843857259, 1594504207613608 and 2169560156541744 (July 2022).
// The office block is wider in the straightened photographs than on the map, because its upper storeys overhang the shops; the map's ring is kept, and the overhang is made of boxes.
import { ground, says } from './draw.js';

const AT = [-476, 1164];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const curtain = (cols, rows, seed, open = []) => (g, w, h) => {
  ground(g, w, h, '#1d2229'); const r = dice(seed), a = w / cols, b = h / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const f = g.createLinearGradient(0, j * b, a * 0.6, (j + 1) * b), k = r() * 18;
    f.addColorStop(0, `rgb(${150 + k - 12 * j},${167 + k - 12 * j},${190 + k - 11 * j})`), f.addColorStop(1, `rgb(${116 + k - 12 * j},${135 + k - 12 * j},${163 + k - 11 * j})`);
    (g.fillStyle = open.includes(i * 10 + j) ? '#1a1e25' : f), g.fillRect(i * a + 2.5, j * b + 2.5, a - 5, b - 5);
  }
};
/** One motorcycle in a dark showroom, x and y at the ground between its wheels. */
const bike = (g, x, y, s, col) => {
  (g.strokeStyle = '#08090a'), (g.lineWidth = s * 0.09); for (const d of [-0.62, 0.62]) g.beginPath(), g.arc(x + d * s, y - 0.3 * s, 0.27 * s, 0, 7), g.stroke();
  (g.strokeStyle = '#8b8f94'), (g.lineWidth = s * 0.025); for (const d of [-0.62, 0.62]) g.beginPath(), g.arc(x + d * s, y - 0.3 * s, 0.2 * s, 0, 7), g.stroke();
  (g.fillStyle = '#4a4d52'), g.fillRect(x - 0.28 * s, y - 0.5 * s, 0.55 * s, 0.3 * s);
  (g.fillStyle = col), g.beginPath(), g.moveTo(x - 0.75 * s, y - 0.8 * s), g.lineTo(x - 0.1 * s, y - 0.68 * s), g.lineTo(x + 0.15 * s, y - 0.9 * s), g.lineTo(x + 0.5 * s, y - 0.82 * s), g.lineTo(x + 0.6 * s, y - 0.55 * s), g.lineTo(x - 0.25 * s, y - 0.48 * s), g.fill();
  (g.strokeStyle = '#9da2a8'), (g.lineWidth = s * 0.04), g.beginPath(), g.moveTo(x + 0.62 * s, y - 0.3 * s), g.lineTo(x + 0.42 * s, y - 1.02 * s), g.lineTo(x + 0.28 * s, y - 1.04 * s), g.stroke();
};
const showroom = (cols, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed); f.addColorStop(0, '#191b1e'), f.addColorStop(0.6, '#202326'), f.addColorStop(1, '#303335'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#3d382f'), g.fillRect(w * 0.08, h * 0.3, w * 0.34, h * 0.24), (g.fillStyle = '#4a1f20'), g.fillRect(w * 0.6, h * 0.28, w * 0.16, h * 0.22);
  (g.fillStyle = '#fff3d2'); for (let k = 0; k < 7; k++) g.beginPath(), g.arc(w * (0.08 + 0.14 * k), h * (0.1 + 0.05 * (k % 2)), 3.2, 0, 7), g.fill();
  const c = ['#28436e', '#6e2426', '#8f9294', '#8a7d2c', '#3a3d42']; for (let k = 0; k < 4; k++) bike(g, w * (0.15 + 0.23 * k), h * (0.9 + 0.03 * (k % 2)), h * 0.23, c[Math.floor(r() * 5)]);
  (g.fillStyle = 'rgba(190,205,215,.12)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.36, 0), g.lineTo(w * 0.5, 0), g.lineTo(w * 0.24, h), g.fill();
  (g.fillStyle = '#0c0d0f'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 7, w, 7);
};
const BLACK = '#1b1c1f', SILVER = '#d4d6d8';
function suzuki(g, w, h) {
  ground(g, w, h, BLACK); const s = h * 0.4, x = w * 0.1, y = h / 2, half = [[0, -1], [-1, -0.28], [0.12, 0.42], [-0.32, 0.72], [-0.62, 0.5], [-0.95, 0.5], [0, 1.05], [0.98, 0.32], [-0.14, -0.4], [0.3, -0.7], [0.62, -0.48], [0.95, -0.48]];
  (g.fillStyle = SILVER), g.beginPath(); half.forEach(([a, b], k) => g[k ? 'lineTo' : 'moveTo'](x + a * s, y + b * s)), g.closePath(), g.fill();
  (g.save(), g.translate(w * 0.6, h * 0.54), g.scale(1.3, 1), says(g, 'SUZUKI', 0, 0, w * 0.58, 'plain', h * 0.86, SILVER, 800), g.restore());
}
const word = (text, size, back, col) => (g, w, h) => { ground(g, w, h, back), says(g, text, w / 2, h * 0.52, w * 0.94, 'plain', h * size, col); };
/** The disc hangs half before the concrete and half before the glass, and a board has no holes: so both are painted behind it. */
function nn(g, w, h) {
  curtain(4, 2, 7)(g, w, h), (g.fillStyle = '#c6c1b5'), g.fillRect(0, 0, w, h * 0.36);
  const r = h * 0.48, f = g.createLinearGradient(0, 0, h, h); f.addColorStop(0, '#f2b52c'), f.addColorStop(1, '#df5f22');
  (g.fillStyle = '#e9e6df'), g.beginPath(), g.arc(h / 2, h / 2, r, 0, 7), g.fill(), (g.fillStyle = f), g.beginPath(), g.arc(h / 2, h / 2, r * 0.92, 0, 7), g.fill();
  says(g, 'N', h / 2, h * 0.54, h, 'plain', h * 0.6, '#ffffff', 800), says(g, 'NN', w * 0.79, h * 0.5, w * 0.36, 'plain', h * 0.42, '#f1efea', 800);
}
const southstar = (g, w, h) => { ground(g, w, h, '#cfdad8'), (g.fillStyle = '#3f9a86'), g.fillRect(w * 0.05, h * 0.2, w * 0.1, h * 0.55), says(g, 'southstar', w * 0.58, h * 0.48, w * 0.72, 'plain', h * 0.46, '#38424e', 500); };
function stairs(g, w, h) {
  ground(g, w, h, '#17191c'), (g.fillStyle = '#8d9290'); const n = 11;
  for (let k = 0; k < n; k++) g.fillRect(w * (0.12 + 0.075 * k), h * (0.12 + 0.062 * k), w * 0.08, h * 0.13);
  (g.strokeStyle = '#4c5054'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), g.strokeRect(w * 0.04, h * 0.38, w * 0.24, h * 0.62), g.beginPath(), g.moveTo(0, h * 0.38), g.lineTo(w, h * 0.38), g.stroke();
}
const grate = (g, w, h) => { ground(g, w, h, '#2a2623'), (g.fillStyle = '#5a4a40'); for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 4, h); g.fillRect(0, h * 0.1, w, 5), g.fillRect(0, h * 0.85, w, 5); };
const fan = (g, w, h) => { ground(g, w, h, '#d5d0c4'), (g.fillStyle = '#6e6c68'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.4, 0, 7), g.fill(), (g.strokeStyle = '#c3beb3'), (g.lineWidth = 2); for (let k = 1; k < 5; k++) g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.08 * k, 0, 7), g.stroke(); };

const BAND = 0xc6c1b5, GLASS = 0x46566b, JET = 0x1b1c1f, PANEL = 0x222327, RED = 0xb3202c;
const G = 4.35, F = 3.05, top = (k) => G + F * k;
/** The real terraces climb from the third storey on, but nothing may be drawn more than 5 m above the height of the house: so storeys 3 to 5 are one body here, and only the last step is real. stepped.mjs has them all. */
const STEPS = [[6, 7.7, -5.4, 13]], UPPER = [3, 4, 5], IN = -1.2;
const FORE = -2, REAR = -15, END = 18.7;
const across = (frame, a, z, y0, y1, o) => { const n = Math.max(1, Math.round((z - a) / 6.23)); return Array.from({ length: n }, (_, k) => [frame, a + ((z - a) * k) / n, a + ((z - a) * (k + 1)) / n, y0, y1, o, k % 2 ? 'glassB' : 'glassA']); };
const office = {
  name: 'kallirois-h2 office', at: AT, seed: 21668, levels: 6, gf: G, fh: F, back: 3, first: 9, paint: BAND, slab: [0.2, BAND],
  ring: [[-26.2, 1.3, 1], [-5.2, -5.9, 1], [0.8, 10.4, 1], [-17.4, 16.9, 0], [-19.8, 10.3, 0], [-22.7, 11.3, 2]],
  frames: { N: { wall: 0 }, S: { wall: 1 }, B: { wall: 2 }, R: { wall: 5 }, U: { wall: 0, from: [-IN, REAR], to: [-IN, IN] }, ...Object.fromEntries(STEPS.map(([k, u, o]) => [`E${k}`, { wall: 0, from: [u, REAR], to: [u, o] }])) },
  storeys: { 0: [[22.17, 'blind']], 1: [[17.37, 'blind']], 2: [[19.27, 'blind']], 5: [[10.58, 'blind']] },
  plain: [['N', 0, null, -0.8, G, 0, PANEL], ['S', 0, null, -0.8, G, 0, PANEL], ['B', 0, null, -0.8, G, 0, 0xcfc4ad], ['R', 0, null, -0.8, G, 0, BAND]],
  boxes: [
    ['N', -0.5, 18.85, G, 10.4, 0, 0.5, GLASS], ['S', 0, 17.37, G, 10.4, 0, 0.5, GLASS],
    ...[[3.8, G], [6.9, 7.4], [9.95, 10.5]].flatMap(([a, z]) => [['N', -0.8, 19.1, a, z, 0, 0.8, BAND], ['S', -0.1, 17.37, a, z, 0, 0.8, BAND]]), ['N', 19.1, 22.17, 3.8, G, 0, 0.6, BAND],
    ...UPPER.flatMap((k) => [['N', -IN, END, top(k - 1), top(k) - 0.5, REAR, IN, GLASS], ['N', -IN - 0.3, END, top(k) - 0.5, top(k) + 0.03, REAR - 0.3, IN + 0.3, BAND]]),
    ...STEPS.flatMap(([k, u, o, fore]) => [
      ['N', u, END, top(k - 1), top(k) - 0.5, REAR, o, GLASS], ['N', u - 0.3, END, top(k) - 0.5, top(k) + 0.04, REAR - 0.3, o + 0.3, BAND],
      ...(fore ? [['N', fore, END, top(k - 1), top(k) - 0.5, o - 0.1, FORE, GLASS], ['N', fore - 0.3, END, top(k) - 0.51, top(k) + 0.05, o, FORE + 0.3, BAND]] : [])]),
    ['N', END, 22.17, 10.4, 25.7, -10.5, 0, BAND],
    ['N', -0.3, 19, 2.95, 3.8, 0, 0.3, JET], ['S', 0, 17.37, 2.95, 3.8, 0, 0.3, JET],
    ['N', -0.35, 0.85, -0.8, 2.95, 0, 0.35, RED], ['S', 16.95, 17.37, -0.8, 2.95, 0, 0.35, RED],
    ['N', 4.7, 6.3, -0.8, 2.95, 0, 0.25, JET], ['N', 14.35, 15.2, -0.8, 2.95, 0, 0.25, 0xc77a1e], ['N', 18.9, 19.4, -0.8, 3.8, 0, 0.25, JET], ['N', 15.6, 18.7, 2.7, 3.75, 0.3, 0.55, 0x202124],
    ...[[0, 1.2], [6.3, 7.3], [11.7, 12.6], [15.7, 16.95]].map(([a, z]) => ['S', a, z, -0.8, 2.95, 0, 0.3, JET]),
    ['B', 18.3, 19.27, -0.8, 3.8, 0, 0.3, 0xd8cdb6], ['B', 12, 19.27, 3.8, G, 0, 0.7, 0xd8cdb6], ...[13, 14.3, 15.6, 16.9].map((u) => ['B', u, u + 1.05, G + 0.05, G + 0.85, 0.1, 0.55, 0xd5d0c4]),
  ],
  rails: [
    ['N', -0.7, 19, 10.5, 0.85, 0.7, 'glass', 0x9fb0c4], ['S', 0, 18.05, 10.5, 0.85, 0.7, 'glass', 0x9fb0c4],
    ['N', 1, 12.7, top(5) + 0.03, 0.85, IN + 0.15, 'glass', 0x9fb0c4], ['U', 0, IN - REAR + 0.1, top(5) + 0.03, 0.85, 0.15, 'glass', 0x9fb0c4],
    ['N', 7.5, 12.7, top(6) + 0.04, 0.85, -5.2, 'glass', 0x9fb0c4], ['N', 12.8, END, top(6) + 0.05, 0.85, -1.8, 'glass', 0x9fb0c4],
    ...STEPS.map(([k, , o]) => [`E${k}`, 0, o - REAR + 0.2, top(k) + 0.04, 0.85, 0.2, 'glass', 0x9fb0c4]),
    ...[4, 8, 12, 15.4].map((u) => ['S', u, u + 1.5, 0, 0.75, 1.9, 'bars', 0xb4b8ba]),
  ],
  boards: [
    ...[[G, 6.9], [7.4, 9.95]].flatMap(([a, z]) => [...across('N', -0.5, 18.85, a, z, 0.53), ...across('S', 0, 17.87, a, z, 0.53)]),
    ...UPPER.flatMap((k) => [...across('N', -IN, END, top(k - 1) + 0.05, top(k) - 0.5, IN + 0.03), ...across('U', 0, IN - REAR, top(k - 1) + 0.05, top(k) - 0.5, 0.03)]),
    ...STEPS.flatMap(([k, u, o, fore]) => [...across('N', u, fore ?? END, top(k - 1) + 0.05, top(k) - 0.5, o + 0.03), ...(fore ? across('N', fore, END, top(k - 1) + 0.05, top(k) - 0.5, FORE + 0.03) : []), ...across(`E${k}`, 0, o - REAR, top(k - 1) + 0.05, top(k) - 0.5, 0.03)]),
    ...[1, 2, 3, 4, 5, 6, 7].map((k) => ['N', 19.15, 21.8, top(k - 1) + 0.4, Math.min(24.5, top(k - 1) + 2.5), 0.03, 'tower']),
    ['N', 7.9, 10.6, 9, 10.5, 0.84, 'nn', 0.4], ['S', 14.9, 17.6, 9, 10.5, 0.84, 'nn', 0.4], ['N', -0.6, 2.2, 10.55, 11.3, 0.76, 'southstar', 0.1], ['S', 15.4, 18, 10.55, 11.3, 0.76, 'southstar', 0.1], ['N', 7.4, 11.8, 5.9, 6.7, 0.57, 'approach', 0.05],
    ['N', 0.95, 4.6, 0, 2.9, 0.05, 'bikesA', 0.35], ['N', 6.4, 10.6, 0, 2.9, 0.05, 'bikesB', 0.35], ['N', 10.8, 14.25, 0, 2.9, 0.05, 'bikesA', 0.2], ['N', 15.3, 18.8, 0, 2.65, 0.05, 'shut'], ['N', 19.45, 22.1, 0, 3.75, 0.05, 'stairs', 0.05],
    ['S', 3.6, 6.25, 0, 2.9, 0.05, 'bikesB', 0.25], ['S', 7.35, 11.65, 0, 2.9, 0.05, 'bikesA', 0.35], ['S', 12.65, 15.65, 0, 2.9, 0.05, 'bikesB', 0.35],
    ['N', 0.95, 4.65, 3.03, 3.72, 0.33, 'suzuki', 0.6], ['S', 7.8, 11.5, 3.03, 3.72, 0.33, 'suzuki', 0.6], ['N', 12.4, 15, 3.1, 3.65, 0.33, 'dealer', 0.5], ['S', 13.6, 16.4, 3.1, 3.65, 0.33, 'dealer', 0.5], ['N', 6.5, 8.7, 2.4, 2.8, 0.08, 'motorcycles', 0.4],
    ['B', 12.2, 18.2, 0, 3, 0.05, 'grate'], ...[13, 14.3, 15.6, 16.9].map((u) => ['B', u, u + 1.05, G + 0.05, G + 0.85, 0.57, 'fan']),
  ],
  pictures: {
    glassA: [420, 170, curtain(7, 3, 11, [31])], glassB: [420, 170, curtain(7, 3, 29)], tower: [180, 140, curtain(5, 2, 5)], nn: [270, 150, nn], southstar: [220, 60, southstar], approach: [330, 60, word('προσέγγιση', 0.72, '#a9b7c8', '#4c4a78')],
    bikesA: [420, 290, showroom(3, 3)], bikesB: [420, 290, showroom(2, 8)], stairs: [240, 330, stairs], shut: [60, 50, (g, w, h) => { ground(g, w, h, '#141518'), (g.fillStyle = '#303236'); for (const x of [0, 0.33, 0.66, 0.98]) g.fillRect(w * x, 0, 1.5, h); }],
    suzuki: [440, 82, suzuki], dealer: [300, 60, word('Σφακιανάκης', 0.74, BLACK, SILVER)], motorcycles: [240, 44, word('motorcycles', 0.78, '#191b1e', SILVER)], grate: [360, 180, grate], fan: [100, 76, fan],
  },
  glows: [['N', 2.8, 1.2, 3, 2.8, 1.8, 1.2], ['N', 8.5, 1.2, 3, 2.8, 1.8, 1.2], ['S', 9.5, 1.2, 3, 2.6, 1.8, 1.2]],
  street: [['scooter', 'N', 7.4, 1.3], ['scooter', 'N', 9, 1.3], ['scooter', 'N', 11, 1.4], ['scooter', 'N', 16.2, 1.3], ['scooter', 'S', 2.6, 0.8]],
};

const CREAM = '#ead9a2', BRICK = '#a52f34';
const lattice = (g, x, y, w, h, n) => { g.beginPath(); for (let k = 0; k < n; k++) { const a = y + (h * k) / n, b = a + h / n; g.moveTo(x, a), g.lineTo(x + w, b), g.moveTo(x + w, a), g.lineTo(x, b), g.moveTo(x, b), g.lineTo(x + w, b); } g.stroke(); };
function arch(g, w, h) {
  ground(g, w, h, CREAM); const m = h / 2.9, c = w / 2, hood = (a, foot) => { g.beginPath(), g.moveTo(c - a, foot), g.lineTo(c - a, h - 1.65 * m), g.arc(c, h - 1.65 * m, a, Math.PI, 0), g.lineTo(c + a, foot), g.closePath(); };
  hood(1.23 * m, h), (g.fillStyle = BRICK), g.fill(); const r = dice(23); for (let k = 0; k < 500; k++) { (g.fillStyle = k % 2 ? 'rgba(60,8,12,.18)' : 'rgba(225,120,110,.16)'); const x = w * r(), y = h * r(); if (g.isPointInPath(x, y)) g.fillRect(x, y, 3, 3); }
  hood(0.84 * m, h - 4), (g.fillStyle = '#6d1f25'), g.fill(), g.save(), g.translate(0.05 * m, 0.04 * m), hood(0.78 * m, h - 4), (g.fillStyle = '#6f7473'), g.fill(), g.clip();
  (g.strokeStyle = '#c3c6c3'), (g.lineWidth = 2.5), lattice(g, c - 0.78 * m, h - 1.55 * m, 0.76 * m, 1.55 * m, 4), lattice(g, c + 0.02 * m, h - 1.55 * m, 0.76 * m, 1.55 * m, 4);
  g.beginPath(); for (let k = 0; k <= 8; k++) g.moveTo(c, h - 1.6 * m), g.lineTo(c + Math.cos((Math.PI * k) / 8) * m, h - 1.6 * m - Math.sin((Math.PI * k) / 8) * m); g.stroke(), g.beginPath(), g.arc(c, h - 1.6 * m, 0.16 * m, Math.PI, 0), g.stroke();
  (g.fillStyle = '#d3d5d1'), g.fillRect(c - 3, h - 1.6 * m, 6, 1.6 * m), g.fillRect(0, h - 1.62 * m, w, 5), g.restore();
}
function small(g, w, h) {
  ground(g, w, h, '#e1cd93'); const p = () => { g.beginPath(), g.moveTo(3, h - 3), g.lineTo(3, h * 0.2), g.quadraticCurveTo(w / 2, -h * 0.1, w - 3, h * 0.2), g.lineTo(w - 3, h - 3), g.closePath(); };
  p(), (g.fillStyle = '#b8a573'), g.fill(), g.save(), g.clip(), (g.fillStyle = '#3c3f3e'), g.fillRect(w * 0.13, h * 0.09, w, h), (g.strokeStyle = '#a7aaa6'), (g.lineWidth = 2.5), lattice(g, w * 0.13, h * 0.12, w * 0.43, h * 0.85, 2), lattice(g, w * 0.56, h * 0.12, w * 0.43, h * 0.85, 2), g.restore();
}
const blocks = (g, w, h) => { ground(g, w, h, '#d9c68e'), (g.fillStyle = '#5d5540'); const a = w / 9; for (let x = 0; x < 9; x++) for (let y = 0; y < h / a; y++) g.beginPath(), g.arc((x + 0.5) * a, (y + 0.5) * a, a * 0.33, 0, 7), g.fill(); };
function led(g, w, h) {
  ground(g, w, h, '#1a0d10'), says(g, 'PARKING', w * 0.36, h * 0.36, w * 0.62, 'plain', h * 0.52, '#f0283a', 800);
  const r = dice(9); (g.fillStyle = '#c32234'); for (let x = 8; x < w - 8; x += 9) if (r() > 0.2) g.fillRect(x, h * (0.7 + 0.04 * r()), 6, h * 0.12);
  (g.fillStyle = 'rgba(20,8,10,.55)'); for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h); for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
}
const street = (g, w, h) => { ground(g, w, h, '#1f5f9f'), (g.strokeStyle = '#dfe8ef'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6); for (const [t, y] of [['ΟΔΟΣ', 0.24], ['ΚΑΛΛΙΡΡΟΗΣ', 0.52], ['KALLIROIS', 0.79]]) says(g, t, w / 2, h * y, w * 0.86, 'plain', h * 0.24, '#f2f6f8'); };

const WALL = 0xead9a2, LOW = 0xe1cd93, HIGH = 7.9, DADO = 2.6;
const arches = (frame, at) => at.map((u) => [frame, u - 1.35, u + 1.35, 3.4, 6.3, 0.05, 'arch']);
const smalls = (frame, at) => at.map((u) => [frame, u - 0.56, u + 0.56, 0.7, 1.95, 0.05, 'small']);
const N3 = [3.4, 6.8, 10.2], W5 = [2.3, 6.5, 10.6, 14.5, 18.5], E2 = [15, 19];
const hall = {
  name: 'kallirois-h2 hall', at: AT, seed: 21667, levels: 2, gf: DADO, fh: HIGH - DADO, back: 0, first: 9, paint: WALL, slab: [0.12, 0xd8c78f],
  ring: [[4.2, -8.1, 1], [16.7, -12.3, 2], [24.3, 9.7, 1], [18.1, 11.8, 2], [18.6, 13.3, 1], [12.3, 15.4, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, B: { wall: 2 }, C: { wall: 3 }, D: { wall: 4 }, W: { wall: 5 } },
  storeys: { 0: [[13.2, 'blind']], 1: [[23.32, 'blind']], 2: [[6.48, 'blind']], 3: [[1.54, 'blind']], 4: [[6.74, 'blind']], 5: [[24.88, 'blind']] },
  plain: ['N', 'E', 'B', 'C', 'D', 'W'].map((f) => [f, 0, null, -0.8, DADO, 0, LOW]),
  boxes: [
    ['N', -0.1, 13.3, 7.78, 7.98, 0, 0.12, 0xd8c78f], ['W', 0, 24.88, 7.78, 7.98, 0, 0.12, 0xd8c78f], ['E', 0, 23.2, 7.78, 7.98, 0, 0.12, 0xd8c78f],
    ...N3.map((u) => ['N', u - 1.32, u + 1.32, 3.3, 3.4, 0, 0.12, 0xd8c78f]), ...W5.map((u) => ['W', u - 1.32, u + 1.32, 3.3, 3.4, 0, 0.12, 0xd8c78f]),
    ...[4.4, 12.6, 20.5].map((u) => ['W', u - 0.12, u + 0.12, 0, 7, 0, 0.12, 0xdfcc90]), ['W', 16.25, 16.35, 0, 7.78, 0, 0.1, 0x8d8468], ['N', 4.95, 5.05, 0, 7.78, 0, 0.1, 0xdfcc90],
    ['N', 10.3, 13.45, 6.42, 7.15, 0, 0.25, 0x1a1416], ['W', 0, 2, 6.42, 7.15, 0, 0.25, 0x1a1416],
  ],
  rails: [['W', 0.5, 20.5, 0, 1, 1.2, 'bars', 0x2c4a3a]],
  boards: [
    ...arches('N', N3), ...arches('W', W5), ...arches('E', E2), ...smalls('N', [2.5, 4.4, 5.9, 7.8, 9.4, 11.2]), ...smalls('W', [1.3, 3.2, 5.5, 7.4, 9.6, 11.5, 13.6, 15.4, 17.5, 19.3, 22, 23.8]), ...smalls('E', [14, 16, 18, 20]),
    ['N', 0.45, 1.6, 3.7, 5.05, 0.05, 'blocks'], ['W', 22.1, 24.2, 3.8, 4.85, 0.05, 'blocks'],
    ['N', 10.35, 13.4, 6.45, 7.12, 0.27, 'led', 0.9], ['W', 0.02, 1.95, 6.45, 7.12, 0.27, 'led', 0.9], ['N', 12.1, 12.85, 3.95, 4.4, 0.04, 'street', 0.05],
  ],
  pictures: { arch: [270, 290, arch], small: [112, 125, small], blocks: [150, 130, blocks], led: [330, 72, led], street: [100, 60, street] },
  street: [['clear', 'W', 21, 1.2, 5, 'stuff'], ['lamp', 'W', 3.6, 0.8], ['mulberry', 'E', 6.5, 3.5, 1], ['mulberry', 'E', 16.5, 4.5, 1]],
};

export const PORTRAITS = { '16_31': { 21668: office, 21667: hall } };

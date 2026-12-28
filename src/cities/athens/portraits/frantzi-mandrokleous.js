// Αμβροσίου Φραντζή with Μανδροκλέους in Νέος Κόσμος. Measured on Mapillary 717945452693695, 491051145997450, 811856296364581, 158862049879003, 127413539880857 and 477965930786946 (February 2022), and on 5708259865853477,
// 2918848591755700, 131348386271795, 147364354573171, 597326165107409 and 1484244825345037 (July 2022). See src/world/portrait.js for what the numbers are.
// The photographs of the shoe shop put their camera too near: its front is as long as the map has it, and the heights are corrected by the same measure.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-636, 1659];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const scrawl = (g, col, x, y, w, h, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.6)) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const lines = (g, col, x, y, w, h, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) box(g, col, x, y + (h * k) / n, w * (0.55 + 0.45 * r()), Math.max(1.5, (h / n) * 0.4)); };
const grille = (back, wire) => (g, w, h) => { ground(g, w, h, back), (g.strokeStyle = wire), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); box(g, wire, 0, h * 0.5, w, 4); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, dark, 0, y, w, 2); };
const louvre = (g, w, h) => { ground(g, w, h, '#7c7d7a'); for (let y = 3; y < h; y += 9) box(g, '#454644', 4, y, w - 8, 4); };

function shoes(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1f2122'), f.addColorStop(1, '#3a3b39'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(23); for (let k = 0; k < 6; k++) (g.fillStyle = '#fff3d2'), g.beginPath(), g.arc(w * (0.08 + 0.17 * k), h * 0.08, 2.5, 0, 7), g.fill();
  const shoe = (x, y, s) => { (g.fillStyle = ['#1c1614', '#4a2c1e', '#17181b', '#6a5038'][Math.floor(4 * r())]), g.beginPath(), g.ellipse(x, y, s, s * 0.32, 0, 0, 7), g.fill(), g.fillRect(x + s * 0.3, y - s * 0.7, s * 0.6, s * 0.7); };
  for (let k = 0; k < 7; k++) { const x = w * (0.02 + 0.14 * k), top = h * (0.44 + 0.08 * r()); box(g, '#a9aaa2', x, top, w * 0.12, h * 0.2), box(g, '#7f817b', x, top + h * 0.17, w * 0.12, h * 0.03); for (let j = 0; j < 2; j++) shoe(x + w * (0.03 + 0.06 * j), top - 1, 6); }
  box(g, '#8b8e86', 0, h * 0.72, w, h * 0.28); for (let y = 0.78; y < 1; y += 0.09) for (let x = 0.03; x < 1; x += 0.055) if (r() > 0.2) shoe(w * x, h * y, 6);
  box(g, 'rgba(210,225,230,.13)', w * 0.3, 0, w * 0.12, h), box(g, 'rgba(210,225,230,.08)', w * 0.7, 0, w * 0.06, h);
}
const giem = (g, w, h) => { ground(g, w, h, '#6b2523'), says(g, 'Gi-EM', w * 0.52, h * 0.53, w * 0.45, 'plain', h * 0.8, '#d9bfae', 800), says(g, 'SA', w * 0.705, h * 0.76, w * 0.05, 'plain', h * 0.22, '#d9bfae'); };
const giemSide = (g, w, h) => { ground(g, w, h, '#6b2523'), says(g, 'Gi-EM', w * 0.4, h * 0.53, w * 0.6, 'plain', h * 0.8, '#d9bfae', 800); };
const faded = (g, w, h) => { ground(g, w, h, '#87606a'), says(g, 'GI-EM', w / 2, h * 0.54, w * 0.94, 'plain', h * 0.95, '#f3ecec', 800); };
const hair = (g, w, h) => { ground(g, w, h, '#5cc321'), says(g, 'κομμώσεις', w / 2, h * 0.27, w * 0.9, 'comic', h * 0.36, '#a5281f'), says(g, "men's style", w / 2, h * 0.56, w * 0.6, 'comic', h * 0.22, '#23468f'), says(g, 'ανδρικές - παιδικές', w / 2, h * 0.82, w * 0.88, 'comic', h * 0.22, '#e8e04a'); };

const PEACH = 0xd8cab0, TILE = 0x8a5540, RED = 0x6b2523, SLABS = 0xd6d0c4;
const shoe = {
  name: 'frantzi-mandrokleous giem', at: AT, seed: 32610, levels: 2, gf: 4.6, fh: 3.4, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.25, SLABS],
  flats: { rail: 'bars', iron: 0x3a3532, cloth: false },
  ring: [[12.5, -5.2, 0], [15.7, -1.5, 0], [17.4, -2.9, 0], [23, 3.3, 0], [16.7, 9.4, 1], [7.2, -0.1, 1]],
  frames: { F: { wall: 4 }, G: { wall: 5 } },
  storeys: { 4: [[9.3, 'flats'], [13.44, 'blind']], 5: [[7.35, 'flats']] },
  plain: [['F', 0, 9.3, -0.8, 4.6, 0, TILE], ['F', 9.3, null, -0.8, 4.6, 0, 0x8f8a80], ['G', 0, null, -0.8, 4.6, 0, TILE]],
  panes: [['F', 9.9, 12.9, 0, 2.7, 0.05, SHOP, SMALL], ['F', 10.3, 12, 5.4, 7.2, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['F', 0, 9.3, 3.15, 4.25, 0, 0.1, RED], ['G', 0, 7.35, 3.15, 4.25, 0, 0.1, RED], ['F', -0.9, 13.35, 7.95, 8.2, 0, 1.15, SLABS], ['G', 0, 7.35, 7.96, 8.19, 0, 1.15, SLABS], ['F', 12.95, 13.35, -0.8, 4.6, 0, 0.12, 0x77736b]],
  cloths: [['G', 0.2, 6.9, 4.15, 1.4, 1.9, 0x87606a], ['F', 9.7, 13, 2.95, 0.9, 0.35, 0xcfc8b8], ['F', 0.3, 9, 7.85, 1.7, 0.6, 0x34424c], ['G', 0.4, 6.9, 7.85, 1.6, 0.9, 0x2f7a5e], ['F', 9.9, 12.8, 7.7, 1.1, 0.4, 0x2d8a66]],
  boards: [['F', 0.3, 9.1, 3.2, 4.2, 0.13, 'fmgiem', 0.25], ['F', 0.75, 5.5, 0.45, 3.1, 0.06, 'fmshoes', 0.3], ['F', 6.1, 8.8, 0.45, 3.1, 0.06, 'fmshoes', 0.3], ['G', 0.3, 6.5, 0.45, 3.1, 0.06, 'fmshoes', 0.3],
    ['G', 0.3, 6.5, 3.2, 4.2, 0.13, 'fmside', 0.25], ['G', 2.2, 4.9, 2.55, 3.05, 0, 'fmfaded', 0, 'cloth'], ['F', 9.7, 12.9, 3.1, 4.4, 0.1, 'fmhair', 0.3]],
  pictures: { fmside: [400, 64, giemSide], fmgiem: [560, 64, giem], fmshoes: [315, 165, shoes], fmfaded: [216, 45, faded], fmhair: [256, 104, hair] },
  glows: [['F', 4.5, 1.2, 3, 3.5, 2, 1.2], ['G', 3.5, 1.2, 2.6, 2.6, 1.8, 1]],
  street: [['clear', 'F', 3.1, 5, 1.2, 'tree'], ['clear', 'F', 11.6, 4.9, 1.2, 'tree'], ['mulberry', 'F', 12.6, 1.4, 0.8], ...Array.from({ length: 11 }, (_, k) => ['thicket', 'F', 3 + k, 5, 0.17])],
};

const STONE = 0x8d7b68;
const terrace = {
  name: 'frantzi-mandrokleous terrace', at: AT, seed: 32605, levels: 1, gf: 4.4, fh: 3.1, back: 0, first: 1, paint: 0xd5cfc2, slab: [0.2, SLABS],
  ring: [[12.5, -5.2, 1], [19.2, -11.1, 0], [25.7, -3.6, 2], [20.6, 0.8, 0], [17.4, -2.9, 0], [15.7, -1.5, 0]],
  frames: { L: { wall: 0 } }, storeys: {},
  panes: [],
  plain: [['L', 0, 4, -0.8, 4.4, 0, STONE], ['L', 4, 6.3, -0.8, 4.4, 0, 0xc9c5ba], ['L', 6.3, null, -0.8, 4.4, 0, TILE]],
  boxes: [['L', 0, 3.6, 2.8, 4.05, 0, 0.12, 0xd8d4ca], ['L', 0, 8.9, 4.1, 4.38, 0, 1.15, SLABS], ['L', 4.05, 4.3, -0.8, 2.75, 0, 0.1, 0x6d6f70], ['L', 5.95, 6.2, -0.8, 2.75, 0, 0.1, 0x6d6f70], ['L', 4.05, 6.2, 2.75, 2.95, 0, 0.1, 0x6d6f70], ['L', 6.35, 8.93, 3.15, 4.08, 0, 0.1, RED]],
  rails: [['L', 0, 8.9, 4.38, 0.95, 1.1, 'bars', 0xcfc6ac]],
  boards: [['L', 0.05, 0.6, 0, 2.75, 0.05, 'fmgrille'], ['L', 1.1, 3.5, 0, 2.75, 0.05, 'fmgrille'], ['L', 4.35, 5.9, 0, 2.7, 0.05, 'fmgate'], ['L', 4.4, 5.9, 3.1, 3.85, 0.05, 'fmlattice'], ['L', 6.7, 8.8, 0.45, 3.1, 0.06, 'fmshoes', 0.3]],
  pictures: { fmgrille: [140, 161, grille('#57554f', '#b9b6ad')], fmlattice: [120, 60, grille('#5f625f', '#d5d2c8')], fmshoes: [315, 165, shoes], fmgate: [98, 168, (g, w, h) => { ground(g, w, h, '#cfccc0'), box(g, '#2f3532', w * 0.36, h * 0.04, w * 0.6, h * 0.96); for (let k = 0; k < 7; k++) box(g, '#e4e2d8', w * (0.38 + 0.083 * k), h * 0.04, 4, h * 0.74); box(g, '#1f6b4a', w * 0.36, h * 0.78, w * 0.6, h * 0.22); }] },
};

const CONCRETE = 0xa7a9a7, GREY = 0x8b8e8f;
const columnar = (g, w, h) => { ground(g, w, h, '#e4e4e0'); for (let k = 0; k < 13; k++) lines(g, '#4a4c50', w * 0.14, h * (0.03 + 0.074 * k), w * 0.7, h * 0.05, 2, k + 5); };
const frames = (g, w, h) => { // the shop shows the window frames it sells
  ground(g, w, h, '#33383b'); box(g, '#5e676a', w * 0.04, h * 0.05, w * 0.4, h * 0.92), box(g, '#2c3134', w * 0.07, h * 0.08, w * 0.34, h * 0.89), box(g, '#d8dad8', w * 0.2, h * 0.2, w * 0.19, h * 0.77), box(g, '#6f787a', w * 0.225, h * 0.24, w * 0.14, h * 0.7);
  box(g, '#a3a6a5', w * 0.47, 0, w * 0.05, h), box(g, '#a01f2a', w * 0.55, h * 0.28, w * 0.17, h * 0.72), box(g, '#e9e6e0', w * 0.61, h * 0.5, w * 0.06, h * 0.05), box(g, '#d8dad8', w * 0.77, h * 0.2, w * 0.19, h * 0.77), box(g, '#737c7e', w * 0.795, h * 0.24, w * 0.14, h * 0.7);
};
const multi = (g, w, h) => { ground(g, w, h, '#33363a'), box(g, '#e8e8e6', w * 0.06, h * 0.3, w * 0.13, h * 0.09), box(g, '#e8e8e6', w * 0.1, h * 0.12, w * 0.025, h * 0.46), says(g, 'MULTIFRAME', w * 0.59, h * 0.42, w * 0.74, 'plain', h * 0.34, '#ecebe8', 800), says(g, 'ΕΝΕΡΓΕΙΑΚΑ ΚΟΥΦΩΜΑΤΑ', w * 0.59, h * 0.72, w * 0.72, 'plain', h * 0.17, '#d4d4d2'); };
const rites = (g, w, h) => { ground(g, w, h, '#e9e9e4'); for (const x of [0.25, 0.75]) says(g, 'ΓΡΑΦΕΙΟ ΤΕΛΕΤΩΝ', w * x, h * 0.34, w * 0.44, 'slab', h * 0.4, '#5a6066'), lines(g, '#8b9196', w * (x - 0.19), h * 0.64, w * 0.4, h * 0.24, 2, 9); };
// The scrawl is made of thin boxes: a picture does not take the shadow of the eaves and would stand out as a pale panel.
const tags = [[5, 5.08, 1.2, 1.8], [5.08, 5.4, 1.74, 1.8], [5.35, 5.42, 1.3, 1.74], [5.6, 5.66, 1.25, 1.75], [5.66, 5.95, 1.45, 1.51], [5.95, 6.01, 1.2, 1.7], [6.7, 6.76, 1.4, 2], [6.76, 7, 1.4, 1.46], [7.2, 7.26, 1.4, 2], [7.26, 7.5, 1.7, 1.76], [7.7, 7.76, 1.35, 1.95], [7.1, 7.5, 1.05, 1.11]].map(([a, z, y, t], k) => ['M', a, z, y, t, 0, 0.02, k < 6 ? 0x9c4a55 : 0x44587f]);
const low = {
  name: 'frantzi-mandrokleous multiframe', at: AT, seed: 32239, levels: 1, gf: 4.1, fh: 3.1, back: 0, first: 1, paint: CONCRETE, slab: [0.2, 0xc4c4be], worn: 0.25,
  ring: [[2.7, -26, 0], [12.1, -16, 1], [1.1, -5.1, 1], [-8.5, -14.7, 0]],
  frames: { M: { wall: 1 }, S: { wall: 2 } }, storeys: {},
  plain: [['M', 0, 9.4, -0.8, 4.1, 0, CONCRETE, 0.2], ['M', 9.4, null, -0.8, 4.1, 0, 0x98938a, 0.5], ['S', 0, 7, -0.8, 4.1, 0, 0xc3c5c1], ['S', 7, null, -0.8, 4.1, 0, CONCRETE]],
  panes: [['S', 1.5, 3.9, 0.3, 2.5, 0.05, BIG, OFFICE], ['S', 4.4, 6.8, 0.3, 2.5, 0.05, BIG, OFFICE]],
  boxes: [['S', -0.05, 13.55, 3.85, 4.12, 0, 0.8, 0xc4c4be], ['M', 0, 9.4, 3.86, 4.11, 0, 0.55, 0xc4c4be], ['S', 1, 1.35, -0.8, 3.85, 0, 0.1, 0xdadbd7], ['S', 4, 4.3, -0.8, 2.6, 0, 0.1, 0xdadbd7], ['S', 6.9, 7.2, -0.8, 3.85, 0, 0.1, GREY], ...tags],
  cloths: [['S', 0.8, 6.9, 3.8, 0.8, 0.25, 0xd9d6cc]],
  boards: [['S', 1.1, 6.85, 2.65, 3.4, 0.16, 'fmrites'], ['S', 7.4, 12.3, 0, 2.7, 0.06, 'fmframes', 0.12], ['S', 8.1, 11.6, 2.8, 3.75, 0.1, 'fmmulti'], ['M', 0.4, 1.15, 0.9, 3.4, 0.05, 'fmlist'], ['M', 1.5, 3.6, 3, 3.75, 0.08, 'fmmulti'], ['M', 1.6, 3.5, 0.9, 2.8, 0.05, 'fmbars'], ['M', 9.9, 12.4, 0, 3, 0.05, 'fmgarage']],
  pictures: { fmrites: [480, 62, rites], fmframes: [294, 162, frames], fmmulti: [280, 76, multi], fmlist: [64, 200, columnar], fmbars: [133, 133, grille('#23272a', '#6d7274')], fmgarage: [200, 240, roller('#4d453f', '#352e2a')] },
  street: [['mulberry', 'S', 8, 1.4, 1.2], ...Array.from({ length: 11 }, (_, k) => ['thicket', 'S', k, 4.7, 0.17])],
};

const WALL = 0x9b9c99, DARK = 0x35383a, BAND = 0xb3a596;
const optics = (g, w, h) => { ground(g, w, h, '#3b435c'), (g.strokeStyle = '#d0744a'), (g.lineWidth = 4), g.strokeRect(w * 0.07, h * 0.36, w * 0.13, h * 0.28), g.beginPath(), g.ellipse(w * 0.23, h * 0.5, w * 0.06, h * 0.13, 0, 0, 7), g.stroke(), says(g, 'ΟΠΤΙΚΑ', w * 0.64, h * 0.22, w * 0.5, 'plain', h * 0.24, '#e9e8e4'), scrawl(g, '#d0744a', w * 0.38, h * 0.4, w * 0.54, h * 0.2, 31, 5), says(g, 'ΦΑΚΟΙ ΕΠΑΦΗΣ', w * 0.64, h * 0.8, w * 0.58, 'plain', h * 0.18, '#e9e8e4'); };
const chemist = (word, at) => (g, w, h) => { ground(g, w, h, '#33373a'), box(g, '#2f9a5a', 0, h * 0.9, w, h * 0.1), says(g, word, w * at, h * 0.46, w * 0.4, 'plain', h * 0.72, '#f1f1ee', 800), (g.fillStyle = '#58c07c'); const x = w * (at > 0.5 ? 0.06 : 0.93); g.beginPath(), g.ellipse(x, h * 0.45, h * 0.3, h * 0.2, 0, 0, Math.PI), g.fill(), g.fillRect(x, h * 0.14, h * 0.12, h * 0.3); };
const heart = (g, w, h) => { ground(g, w, h, '#c4545c'), (g.strokeStyle = '#a02a38'), (g.lineWidth = h * 0.1), g.beginPath(), g.moveTo(w * 0.24, h * 0.85), g.bezierCurveTo(-w * 0.04, h * 0.4, w * 0.14, h * 0.02, w * 0.24, h * 0.3), g.bezierCurveTo(w * 0.34, h * 0.02, w * 0.52, h * 0.4, w * 0.24, h * 0.85), g.stroke(); for (const x of [0.17, 0.24, 0.3]) box(g, '#eccfcd', w * x, h * 0.45, w * 0.05, h * 0.35); lines(g, '#f3dedb', w * 0.62, h * 0.42, w * 0.26, h * 0.24, 2, 4), box(g, '#3a3638', w * 0.4, 0, 4, h); };
const posters = (g, w, h) => { ground(g, w, h, '#4c4038'); [['#6b7a4a', '#2c2a22'], ['#a98a4a', '#33302a'], ['#8f8878', '#403a35'], ['#c9bfae', '#2b2624']].forEach(([a, b], k) => { const x = w * (0.01 + 0.25 * k); box(g, a, x, h * 0.05, w * 0.225, h * 0.9), (g.fillStyle = b), g.beginPath(), g.ellipse(x + w * 0.11, h * 0.62, w * 0.075, h * 0.36, 0.3, 0, 7), g.fill(), box(g, '#e6dfca', x + w * 0.03, h * 0.82, w * 0.16, h * 0.06); }); };
const care = (g, w, h) => { ground(g, w, h, '#54585a'); ['#b9a79b', '#6c7378', '#e8ebec'].forEach((c, k) => { const x = w * (0.01 + 0.333 * k); box(g, c, x, h * 0.04, w * 0.31, h * 0.92); if (k === 2) lines(g, '#7da3c4', x + w * 0.03, h * 0.15, w * 0.25, h * 0.7, 6, 3); else (g.fillStyle = k ? '#3a3f45' : '#8d7466'), g.beginPath(), g.ellipse(x + w * 0.15, h * 0.65, w * 0.09, h * 0.4, 0.2, 0, 7), g.fill(); }); };
const blue = (n) => (g, w, h) => { ground(g, w, h, '#2c3c92'); const m = h * 0.11; box(g, '#3a4042', m, m, w - 2 * m, h - 2 * m); const r = dice(8); for (let x = m; x < w - m - 12; x += 13) for (const y of [0.24, 0.42, 0.6]) box(g, ['#8a9a92', '#b7b2a2', '#6f8790', '#59605c'][Math.floor(4 * r())], x, h * y, 9, h * 0.1); for (let k = 1; k < n; k++) box(g, '#26292b', (w * k) / n - 2, m, 4, h - 2 * m); for (let k = 0; k < n; k++) (g.fillStyle = '#f0eeea'), (g.strokeStyle = '#b8323a'), (g.lineWidth = 3), g.beginPath(), g.arc((w * (k + 0.55)) / n, h * 0.5, h * 0.15, 0, 7), g.fill(), g.stroke(); };
const entry = (g, w, h) => { ground(g, w, h, '#7d7f7e'); [['#26386a', 0.01, 0.2], ['#30383a', 0.22, 0.24], ['#a8623c', 0.48, 0.25], ['#26386a', 0.75, 0.24]].forEach(([c, x, a]) => (box(g, '#d2d3d0', w * x, h * 0.03, w * a, h * 0.97), box(g, c, w * (x + 0.015), h * 0.07, w * (a - 0.03), h * 0.93))); box(g, '#e8e8e4', w * 0.3, h * 0.35, w * 0.07, h * 0.2), box(g, '#4f8f6a', w * 0.53, h * 0.3, w * 0.12, h * 0.5), box(g, '#e8e8e4', w * 0.05, h * 0.3, w * 0.1, h * 0.12); };
const glasses = (g, w, h) => { ground(g, w, h, '#2b2c2d'); const r = dice(5); for (let k = 0; k < 30; k++) box(g, ['#8c8f8c', '#a7553c', '#5a7d86', '#cbc6b8'][k % 4], w * 0.94 * r(), h * (0.45 + 0.45 * r()), 14, 7); for (const [c, x] of [['#8fc23c', 0.12], ['#c8385e', 0.27], ['#c23030', 0.41], ['#c83244', 0.72]]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.2, h * 0.09, 0, 7), g.fill(); for (const x of [0, 0.235, 0.46, 0.54, 0.985]) box(g, '#b9bbb8', w * x, 0, x === 0.46 ? w * 0.08 : 5, h); };
const speckle = (g, w, h) => { ground(g, w, h, '#a8957e'); const r = dice(41); for (let k = 0; k < 260; k++) (g.fillStyle = r() > 0.4 ? '#d3c7b2' : '#7f6c58'), g.beginPath(), g.ellipse(w * r(), h * r(), 4 + 5 * r(), 3 + 3 * r(), 3 * r(), 0, 7), g.fill(); scrawl(g, '#3b3634', w * 0.04, h * 0.47, w * 0.5, h * 0.12, 77, 4); };
const mostra = (g, w, h) => { ground(g, w, h, '#6d5140'), (g.strokeStyle = '#a07a52'), (g.lineWidth = 2), g.strokeRect(w * 0.08, h * 0.14, w * 0.16, h * 0.6), says(g, 'mostra', w * 0.78, h * 0.36, w * 0.38, 'plain', h * 0.32, '#cf9a5c'), lines(g, '#a07a52', w * 0.3, h * 0.72, w * 0.6, h * 0.1, 1, 6); };
const cross = (g, w, h) => { ground(g, w, h, '#26302c'), box(g, '#2fb56b', w * 0.34, h * 0.04, w * 0.32, h * 0.92), box(g, '#2fb56b', w * 0.04, h * 0.34, w * 0.92, h * 0.32), box(g, '#b8f5cf', w * 0.44, h * 0.14, w * 0.12, h * 0.72), box(g, '#b8f5cf', w * 0.14, h * 0.44, w * 0.72, h * 0.12); };
const pharmacy = {
  name: 'frantzi-mandrokleous pharmacy', at: AT, seed: 20921, levels: 4, gf: 5.9, fh: 3.15, back: 0, first: 1, sun: true, paint: BAND, slab: [0.28, 0xb9ac9d],
  flats: { rail: 'wall', iron: BAND, cloth: 0xd5cdbd },
  ring: [[-17.5, 23, 1], [-4.8, 11.1, 1], [5.7, 21, 0], [-1.6, 28.9, 2], [-5.3, 25.2, 2], [-10.4, 29.7, 0]],
  frames: { K: { wall: 0 }, P: { wall: 1 } },
  storeys: { 0: [[16.4, 'flats'], [17.4, 'blind']], 1: [[14.43, 'flats']] },
  panes: [],
  plain: [['K', 0, 11.3, -0.8, 5.9, 0, WALL], ['K', 11.3, null, -0.8, 5.9, 0, 0xa8957e], ['P', 0, 5.4, -0.8, 5.9, 0, 0x8a7d70], ['P', 5.4, null, -0.8, 5.9, 0, WALL]],
  boxes: [['P', 0.2, 5.4, 2.3, 4.15, 0, 0.3, 0xbfc0bc], ['P', 5.5, 14.45, 2.65, 3.4, 0, 0.35, DARK], ['K', -0.35, 10.1, 2.65, 3.4, 0, 0.34, DARK], ['P', 5.7, 7.2, 3.7, 5.2, 0, 0.6, 0x7c7d7a], ['K', 10, 11.7, 2, 3.6, 0, 0.7, 0x7c7d7a], ['K', 11.8, 12.8, 4.7, 5.3, 0, 0.35, 0xcfcfc8], ['P', 0.1, 0.4, -0.8, 2.3, 0, 0.3, 0xbfc0bc], ['P', 5.1, 5.4, -0.8, 2.3, 0, 0.3, 0xbfc0bc]],
  boards: [['P', 1.3, 4.3, 2.65, 3.9, 0.34, 'fmoptics', 0.2], ['P', 0.45, 5.05, 0, 2.25, 0.05, 'fmglasses', 0.3], ['P', 0.5, 5.3, 4.35, 5.4, 0.05, 'fmposters'], ['P', 5.55, 14.4, 2.67, 3.38, 0.38, 'fmgreek', 0.7], ['K', 0, 10.05, 2.67, 3.38, 0.37, 'fmlatin', 0.7],
    ['P', 5.75, 7.15, 3.75, 5.15, 0.63, 'fmlouvre'], ['P', 7.4, 12, 3.65, 5.5, 0.06, 'fmheart', 0.15], ['P', 6, 6.8, 0.8, 2.2, 0.05, 'fmcase', 0.2], ['P', 7.3, 12.3, 0, 2.45, 0.05, 'fmentry', 0.35], ['P', 12.8, 13.9, 3.7, 4.8, 0.5, 'fmcross', 1],
    ['K', 1.2, 6, 1.1, 2.6, 0.05, 'fmblue3', 0.4], ['K', 6.7, 9.6, 1.1, 2.6, 0.05, 'fmblue2', 0.4], ['K', 1, 5.9, 3.7, 5.2, 0.05, 'fmcare', 0.1], ['K', 10.05, 11.65, 2.05, 3.55, 0.73, 'fmlouvre'],
    ['K', 11.35, 17.35, 0, 5.85, 0.03, 'fmspeckle'], ['K', 12.1, 15, 3.4, 4.5, 0.12, 'fmmostra'], ['K', 12.4, 14.4, 0, 2.3, 0.06, 'fmshut']],
  pictures: { fmoptics: [264, 110, optics], fmglasses: [345, 169, glasses], fmposters: [308, 67, posters], fmgreek: [560, 46, chemist('φαρμακείο', 0.52)], fmlatin: [560, 42, chemist('pharmacy', 0.35)], fmlouvre: [96, 96, louvre], fmheart: [294, 119, heart], fmcase: [64, 112, (g, w, h) => (ground(g, w, h, '#d5d6d2'), box(g, '#3a3f42', 7, 7, w - 14, h - 14), lines(g, '#b04a50', 16, h * 0.25, w - 32, h * 0.5, 4, 2))], fmentry: [375, 184, entry], fmcross: [88, 88, cross],
    fmblue3: [352, 110, blue(3)], fmblue2: [224, 116, blue(2)], fmcare: [273, 84, care], fmspeckle: [210, 205, speckle], fmmostra: [203, 77, mostra], fmshut: [102, 117, (g, w, h) => { ground(g, w, h, '#a79c8c'); for (let k = 0; k < 3; k++) box(g, '#6f7674', w * (0.04 + 0.32 * k), h * 0.05, w * 0.28, h * 0.92); scrawl(g, '#b0453e', w * 0.38, h * 0.2, w * 0.25, h * 0.3, 15); }] },
  glows: [['P', 9.5, 1.2, 3.2, 3, 2, 1.2], ['P', 2.8, 1.2, 2.6, 2.2, 1.6, 1], ['K', 4, 1.2, 2.8, 2.6, 1.8, 1]],
  street: [['clear', 'P', 2.2, 1.8, 1, 'tree'], ['clear', 'P', 2, 11.1, 1.2, 'tree'], ['clear', 'P', 10.5, 11.3, 1.2, 'tree'], ['mulberry', 'P', -0.8, 1.8, 0.9]],
};

const ASH = 0xa4a8ac;
const mark = (g, x, y, s) => { [['#e6b93a', -0.3, -0.5], ['#58b05a', 0.3, -0.5], ['#e07a30', -0.5, 0.45], ['#cf3a3a', 0.5, 0.45], ['#d8483a', 0, -0.05]].forEach(([c, a, b]) => ((g.fillStyle = c), g.beginPath(), g.arc(x + s * a, y + s * b, s * 0.17, 0, 7), g.fill())), (g.strokeStyle = '#d8483a'), (g.lineWidth = s * 0.17), g.beginPath(), g.moveTo(x - s * 0.45, y + s * 0.4), g.lineTo(x, y - s * 0.05), g.lineTo(x + s * 0.45, y + s * 0.4), g.stroke(); };
const bits = (g, x, y, w, h, n) => { const r = dice(n); for (let k = 0; k < n; k++) box(g, ['#5fb3d6', '#a9d8ea', '#2f86ba'][k % 3], x + w * r(), y + h * r(), 7, 7); };
const lottery = (g, w, h) => { ground(g, w, h, '#1f6fae'), bits(g, 4, 2, w * 0.12, h - 12, 40), bits(g, w * 0.84, 2, w * 0.14, h - 12, 44), mark(g, w * 0.45, h * 0.5, h * 0.52), says(g, 'οπαπ', w * 0.54, h * 0.5, w * 0.13, 'plain', h * 0.52, '#f2f4f5', 800); };
const poster = (g, w, h) => { ground(g, w, h, '#154a86'), bits(g, 2, 2, w - 10, h * 0.14, 12), bits(g, 2, h * 0.84, w - 10, h * 0.13, 11), mark(g, w / 2, h * 0.47, w * 0.4), says(g, 'οπαπ', w / 2, h * 0.67, w * 0.7, 'plain', w * 0.26, '#f2f4f5', 800); };
const pattern = (g, w, h) => { ground(g, w, h, '#23282c'), box(g, 'rgba(190,205,212,.16)', w * 0.1, h * 0.06, w * 0.28, h * 0.5); const r = dice(19); for (let y = 0.55; y < 1; y += 0.075) for (let x = 0; x < 1; x += 0.05) if (r() > 0.35) (g.fillStyle = '#4b5358'), g.beginPath(), g.arc(w * (x + 0.02), h * (y + 0.03), h * 0.035, 3 * r(), 4 + 2 * r()), g.fill(); box(g, '#7d8286', w * 0.5, 0, 3, h); };
const portal = (g, w, h) => { ground(g, w, h, '#83888c'), box(g, '#1f2427', w * 0.14, h * 0.16, w * 0.62, h * 0.84), box(g, '#33393d', w * 0.14, 0, w * 0.62, h * 0.12), box(g, '#7d8286', w * 0.44, h * 0.16, 4, h), box(g, '#2d3438', w * 0.82, 0, w * 0.13, h), box(g, '#3f8fc0', w * 0.02, h * 0.3, w * 0.08, h * 0.17), box(g, '#cfe3ec', w * 0.5, h * 0.34, w * 0.09, h * 0.12), box(g, '#cfe3ec', w * 0.22, h * 0.3, w * 0.07, h * 0.16); };
const lotto = {
  name: 'frantzi-mandrokleous opap', at: AT, seed: 19666, levels: 1, gf: 5, fh: 3.1, back: 0, first: 1, paint: ASH, slab: [0.15, 0xaeb1b3],
  ring: [[-22, -4, 1], [-12.1, 6.2, 1], [-22.8, 16.5, 0], [-32.7, 6.4, 0]],
  frames: { O: { wall: 0 }, Q: { wall: 1 } }, storeys: {},
  plain: [['O', 0, null, -0.8, 5, 0, ASH], ['Q', 0, null, -0.8, 5, 0, 0xb4b7b8]],
  boxes: [
    // the gable: a slope is only to be had in steps, and these are too low to be seen as steps from the road
    ...Array.from({ length: 20 }, (_, k) => ['O', k * 0.5, k === 19 ? 14.2 : k * 0.5 + 0.5, 4.95, 5.08 + 0.075 * k, -0.3, 0.03, ASH]),
    ['O', 0, 5, 4.35, 4.47, 0, 0.1, 0xb2b5b7], ['O', 5, 10.2, 4.45, 4.57, 0, 0.35, 0x8f9396], ['O', 0, 14.2, 2.92, 3.02, 0, 0.08, 0xb2b5b7], ['Q', 5.8, 14.84, 3.75, 3.87, 0, 0.1, 0xc2c4c4], ['Q', 0, 14.84, 4.9, 5.08, 0, 0.18, 0xc2c4c4], ['Q', 7, 8.6, 2.75, 3.4, 0, 0.4, 0xd4d4ce], ['Q', 12.15, 12.25, 0, 4.9, 0.02, 0.12, 0xb9bcbc], ['O', 1.3, 4.3, 2.55, 2.63, 0, 0.7, 0x7d8286],
  ],
  panes: [['O', 10.2, 12.6, 1.1, 2.6, 0.05, SHOP, SMALL], ['Q', 5.3, 6.1, 3.95, 4.75, 0.04, WINDOW, 0, 1, 1]],
  boards: [['O', 1.5, 9.3, 3.08, 3.8, 0.12, 'fmopap', 0.6], ['O', 1.45, 4.1, 0, 2.9, 0.05, 'fmportal', 0.15], ['O', 5.2, 9, 0.1, 2.75, 0.05, 'fmpattern', 0.15], ['Q', 10.8, 11.9, 0.7, 3.4, 0.05, 'fmposter', 0.1], ['Q', 13.3, 14.6, 0.7, 3.4, 0.05, 'fmposter', 0.1], ['Q', 7.2, 8.5, 0, 2.4, 0.05, 'fmblack'], ['Q', 3.2, 6.2, 0.7, 2.3, 0.03, 'fmscrawl']],
  pictures: { fmopap: [560, 53, lottery], fmportal: [148, 162, portal], fmpattern: [209, 146, pattern], fmposter: [104, 240, poster], fmblack: [80, 144, roller('#34322f', '#24221f')], fmscrawl: [180, 96, (g, w, h) => { ground(g, w, h, '#b4b7b8'), scrawl(g, '#c03a48', 6, 6, w * 0.5, h * 0.3, 3, 7), scrawl(g, '#3a3d40', w * 0.48, h * 0.25, w * 0.48, h * 0.35, 21, 4), scrawl(g, '#b5a83a', w * 0.1, h * 0.5, w * 0.25, h * 0.45, 6, 5); }] },
  glows: [['O', 5, 1.2, 3, 3.4, 1.9, 1]],
  street: [['clear', 'O', 9.6, 2.7, 1, 'tree'], ['mulberry', 'O', 12.6, 2, 1.2], ['mulberry', 'Q', 5.8, 1.2, 0.6], ['mulberry', 'Q', 9.4, 1.2, 0.55]],
};

const PINK = 0xcdb8aa, SOOT = '#1b1918';
const aroma = (g, w, h) => { ground(g, w, h, '#b9ab98'), says(g, 'Άρωμα', w * 0.45, h * 0.45, w * 0.6, 'brush', h * 0.62, '#4a3a34'), (g.fillStyle = '#a8322c'), g.beginPath(), g.ellipse(w * 0.84, h * 0.5, w * 0.07, h * 0.16, 0, 0, Math.PI), g.fill(); };
const masters = (g, w, h) => { ground(g, w, h, '#26282a'), box(g, '#a92832', 0, 0, w, h * 0.38), (g.fillStyle = '#f0e8e6'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * (0.34 + 0.064 * k), h * (0.2 - 0.02 * Math.sin((k * Math.PI) / 5)), 5, 15, -0.9 + 0.36 * k, 0, 7), g.fill(); box(g, '#ecedec', 0, h * 0.4, w, h * 0.13), says(g, 'THE MASTERS', w / 2, h * 0.468, w * 0.9, 'plain', h * 0.085, '#26282a', 800), box(g, '#59605f', w * 0.05, h * 0.55, w * 0.42, h * 0.45), box(g, '#59605f', w * 0.52, h * 0.55, w * 0.43, h * 0.45); };
const redgrey = (g, w, h) => { ground(g, w, h, '#a9a6a4'), (g.strokeStyle = '#b32a35'), (g.lineWidth = h * 0.12), g.beginPath(), g.arc(w * 0.35, h * 0.42, h * 0.38, -1.5, 0.5), g.stroke(), says(g, 'THE MASTERS', w * 0.5, h * 0.66, w * 0.8, 'plain', h * 0.07, '#54585a'); for (const x of [0.05, 0.37, 0.69]) box(g, '#deded8', w * x, h * 0.45, w * 0.26, h * 0.12), box(g, '#8d8f8c', w * (x + 0.05), h * 0.465, w * 0.13, h * 0.09); };
const block = {
  name: 'frantzi-mandrokleous orient', at: AT, seed: 32601, levels: 5, gf: 5.2, fh: 3.1, back: 0, first: 1, sun: true, paint: PINK, slab: [0.3, 0xdcd8d0],
  flats: { rail: 'glass', iron: 0x8c908e, cloth: 0x2d7a5c },
  ring: [[39.2, 2.1, 1], [38.2, 21.8, 1], [31.7, 22.3, 1], [16.7, 9.4, 0], [23, 3.3, 2], [28, 0.7, 0]],
  frames: { X: { wall: 0 }, Y: { wall: 1 }, B: { wall: 2 } },
  storeys: { 0: [[9.8, 'flats'], [19.7, 'flats']], 1: [[6.5, 'flats']], 2: [[1, 'blind'], [10, 'flats'], [18.8, 'flats'], [19.78, 'blind']] },
  boxes: [],
  plain: [['X', 0, null, -0.8, 5.2, 0, 0xa9a196], ['Y', 0, null, -0.8, 5.2, 0, 0xa9a196], ['B', 0, null, -0.8, 5.2, 0, 0x8f8b84]],
  panes: [['B', 2.2, 6.2, 0, 2.6, 0.05, SHOP, CAFE], ['B', 12.9, 15.4, 0, 4.3, 0.05, BIG, SMALL], ['B', 15.8, 19.4, 0, 4.3, 0.05, BIG, SMALL, 2], ['Y', 1, 5.4, 0, 3, 0.05, BIG, SMALL, 2], ['X', 2, 4, 0, 2.6, 0.05, DOOR], ['X', 6, 9.5, 0, 3, 0.05, BIG, OFFICE], ['X', 12, 16, 0, 3, 0.05, BIG, OFFICE]],
  cloths: [['B', 2, 6.4, 3.9, 1.3, 1.3, 0xb9ab98]],
  boards: [['B', 0.35, 1.8, 0, 2.5, 0.05, 'fmdoor'], ['B', 0.3, 1.9, 2.75, 3.15, 0.08, 'fmorient', 0.2], ['B', 2.7, 5.7, 2.85, 3.6, 0, 'fmaroma', 0, 'cloth'], ['B', 6.7, 9.2, 0, 4.2, 0.06, 'fmmasters', 0.2], ['B', 9.5, 12.4, 0, 4.2, 0.06, 'fmred']],
  pictures: { fmdoor: [104, 180, (g, w, h) => { ground(g, w, h, '#2a2c2c'); for (let x = 4; x < w; x += 12) box(g, '#7c7a72', x, 0, 4, h); box(g, '#7c7a72', 0, h * 0.4, w, 6); }], fmorient: plate(180, 45, '#d9dde0', [['ORIENT', 0.54, 'plain', 34, '#26396b']]), fmaroma: [264, 66, aroma], fmmasters: [148, 248, masters], fmred: [130, 189, redgrey] },
  glows: [['B', 4.2, 1.2, 2.6, 2.4, 1.8, 1]],
  street: [['mulberry', 'B', 6.8, 1.4, 1], ['mulberry', 'B', 13.8, 1.4, 1]],
};

const BRICK = 0xb9b3aa;
const gutted = (seed) => (g, w, h) => { ground(g, w, h, SOOT); const r = dice(seed); for (let k = 0; k < 14; k++) box(g, ['#3a322d', '#4a4039', '#2b2725'][k % 3], w * r(), h * (0.65 + 0.3 * r()), w * 0.13, h * 0.1); for (const x of [0, 0.485, 0.975]) box(g, '#7d452e', w * x, 0, w * 0.025, h); box(g, '#7d452e', 0, h * 0.95, w, h * 0.05); };
const wreck = (g, w, h) => { ground(g, w, h, '#8f8a84'), box(g, '#8b9290', 0, h * 0.02, w * 0.4, h), scrawl(g, '#2e2c2c', w * 0.04, h * 0.05, w * 0.32, h * 0.18, 13, 5), scrawl(g, '#5d8a7d', w * 0.02, h * 0.72, w * 0.36, h * 0.2, 27, 5), box(g, SOOT, w * 0.43, 0, w * 0.2, h), box(g, '#34495e', w * 0.45, h * 0.1, w * 0.03, h * 0.8), box(g, '#a39c92', w * 0.55, 0, w * 0.06, h), scrawl(g, '#8a5560', w * 0.67, h * 0.2, w * 0.05, h * 0.6, 5), box(g, '#b5aa9c', w * 0.74, h * 0.05, w * 0.25, h * 0.95), box(g, SOOT, w * 0.86, h * 0.08, w * 0.06, h * 0.5); for (const x of [0.41, 0.63, 0.73, 0.85, 0.985]) box(g, '#7d452e', w * x, 0, w * 0.013, h); };
const flat = [5.3, 8.4, 11.5];
const burnt = {
  name: 'frantzi-mandrokleous burnt', at: AT, seed: 32241, levels: 4, gf: 5.3, fh: 3.1, back: 0, first: 1, paint: 0xd8d0ba, slab: [0.25, BRICK], worn: { R: 0.45, C: 0.7 },
  ring: [[-5.5, -29.3, 2], [0.1, -23.3, 0], [-8.5, -14.7, 1], [-14.6, -21, 2]],
  frames: { R: { wall: 2 }, C: { wall: 3 } },
  storeys: { 0: [[8.2, 'blind']], 2: [[8.77, 'blind', { tint: BRICK }]], 3: [[12.32, 'blind']] },
  panes: [],
  plain: [['R', 0, null, -0.8, 5.3, 0, BRICK, 0.5], ['C', 0, null, -0.8, 5.3, 0, 0xcdbf9f, 0.95]],
  boxes: flat.slice(0, 2).flatMap((y) => [['R', 0, 8.7, y - 0.05, y + 0.2, 0, 1.4, 0x4a443f], ...[0.05, 2.5, 5, 7.4].map((u) => ['R', u, u + 1.25, y + 0.2, y + 1.1, 1, 1.4, BRICK])]),
  boards: [['R', 0.5, 8.2, 0, 2.8, 0.05, 'fmwreck'], ['R', 0.5, 4.1, 3.2, 4.95, 0.05, 'fmgutted'], ['R', 4.6, 8.2, 3.2, 4.95, 0.05, 'fmgutted'], ...flat.flatMap((y) => [['R', 0.7, 4, y + 0.4, y + 2.7, 0.05, 'fmgutted'], ['R', 4.7, 8, y + 0.4, y + 2.7, 0.05, 'fmgutted']])],
  pictures: { fmwreck: [360, 132, wreck], fmgutted: [130, 75, gutted(33)] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_33': { 32610: shoe, 32605: terrace, 32239: low, 20921: pharmacy, 19666: lotto, 32601: block, 32241: burnt } };

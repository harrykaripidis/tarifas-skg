// The car body shop on the corner of Σπινθάρου and Τιμοξένους, off Βουλιαγμένης. Measured on Mapillary 240881444878832, 159263986508059 and 1200385497398341 (February 2022).
// The white perforated balconies that the list gives to this house belong to another one, diagonally across the crossing: the photographs show a grey block with green awnings here.
// The map cuts the corner off, the photographs show it sharp: the two street walls are drawn on until they meet.
import { DOOR, ground, says } from './draw.js';

const AT = [-96, 1727];
const PALE = 0xc4beb1, GREY = 0x7f8188, DADO = 0x70747f, SLAB = 0xb9b5ac, TEAL = 0x23705f, IRON = 0x34373a, MILK = 0xc3cccd, FRAME = 0x2b2d30;

/** Steel folding doors with dusty glass, two papers stuck on them. */
const doors = (papers) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#5b626b'), f.addColorStop(1, '#383d45'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,200,205,.12)'), g.fillRect(w * 0.1, h * 0.1, w * 0.3, h * 0.55), g.fillRect(w * 0.62, h * 0.1, w * 0.2, h * 0.55);
  (g.fillStyle = '#4a4f57'), g.fillRect(0, h * 0.76, w, h * 0.24);
  (g.fillStyle = '#24272b'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, 0, 6, h); g.fillRect(0, h * 0.75, w, 5), g.fillRect(0, 0, w, 6);
  if (papers) (g.fillStyle = '#e4e4de'), g.fillRect(w * 0.29, h * 0.3, w * 0.09, h * 0.1), g.fillRect(w * 0.68, h * 0.34, w * 0.09, h * 0.1);
};
// The name on the board is a surname: only its strokes are drawn, the trade is written out.
function sign(g, w, h) {
  ground(g, w, h, '#dfe5dc');
  (g.fillStyle = '#4a5a55'); for (let k = 0; k < 11; k++) g.fillRect(w * (0.13 + 0.066 * k), h * (k % 4 ? 0.14 : 0.09), w * 0.048, h * (k % 4 ? 0.13 : 0.18)); (g.fillStyle = '#dfe5dc'); for (let k = 0; k < 11; k++) g.fillRect(w * (0.143 + 0.066 * k), h * 0.18, w * 0.022, h * 0.045);
  says(g, 'ΦΑΝΟΠΟΙΙΑ - ΒΑΦΕΣ ΦΟΥΡΝΟΥ - ΤΟΠΙΚΕΣ ΒΑΦΕΣ', w / 2, h * 0.45, w * 0.95, 'plain', h * 0.15, '#2c7a5c');
  says(g, 'SERVICE - ΔΙΑΓΝΩΣΤΙΚΟΣ ΕΛΕΓΧΟΣ - ΦΡΕΟΝ A/C', w / 2, h * 0.65, w * 0.95, 'plain', h * 0.15, '#2c7a5c');
  (g.fillStyle = '#3d8f6d'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#d5e2d8'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.05 + 0.057 * k), h * 0.86, w * 0.04, h * 0.07);
}
/** A dark workshop window behind upright bars. */
const barred = (g, w, h) => { ground(g, w, h, '#3a3d44'); (g.fillStyle = '#4d525b'), g.fillRect(w * 0.05, h * 0.08, w * 0.42, h * 0.84), g.fillRect(w * 0.53, h * 0.08, w * 0.42, h * 0.84); (g.fillStyle = '#1d1f22'); for (let k = 0; k <= 16; k++) g.fillRect((w * k) / 16 - 2, 0, 4, h); g.fillRect(0, h * 0.12, w, 5), g.fillRect(0, h * 0.86, w, 5); };
const upper = (g, w, h) => { ground(g, w, h, '#565b62'); (g.fillStyle = '#6d6a69'), g.fillRect(w * 0.03, h * 0.1, w * 0.94, h * 0.4); (g.fillStyle = '#2a2c2f'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); };
const shutter = (g, w, h) => { ground(g, w, h, '#d2d0cb'), (g.fillStyle = '#6d6068'), g.fillRect(w * 0.08, h * 0.07, w * 0.84, h * 0.86), (g.fillStyle = '#564b53'); for (let y = h * 0.09; y < h * 0.92; y += 7) g.fillRect(w * 0.08, y, w * 0.84, 2.5); };
const plates = (g, w, h) => { ground(g, w, h, '#33558f'), (g.fillStyle = '#26406f'), g.fillRect(0, h * 0.6, w, h * 0.05), (g.fillStyle = '#b9c6dc'); for (const y of [0.16, 0.38, 0.78]) for (let k = 0; k < 6; k++) g.fillRect(w * (0.12 + 0.13 * k), h * y, w * 0.09, h * 0.09); };

const GF = 4.4, FH = 3, up = [0, 1, 2].map((k) => GF + FH * k), TOP = GF + 3 * FH;
const block = {
  name: 'vouliagmenis-h1 body shop', at: AT, seed: 12795, levels: 4, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: PALE, slab: [0.24, SLAB],
  flats: { rail: 'none', cloth: false },
  ring: [[-15.7, 4.1, 2], [-8.6, 2.3, 2], [-9.9, -0.3, 0], [-1.1, -2.7, 1], [2.48, 8.82, 1], [-12.4, 13.2, 0]],
  frames: { E: { wall: 3 }, N: { wall: 4 } },
  storeys: { 3: [[0.3, 'blind'], [8, 'flats', { deep: 1.3 }], [12.06, 'blind']], 4: [[0.6, 'blind'], [11, 'flats', { deep: 1.3 }], [15.51, 'blind', { tint: GREY }]] },
  worn: { N: 0.45, E: 0.3 },
  plain: [['E', 0, null, -0.8, GF, 0, PALE], ['N', 0, null, 1.15, GF, 0, 0xaaa69d], ['N', 0, null, -0.8, 1.15, 0, DADO]],
  panes: [['N', 5.1, 6.2, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['E', 0.3, 0.42, -0.4, 3.85, 0, 0.1, FRAME], ['E', 3.1, 3.25, -0.4, 3.85, 0, 0.1, FRAME], ['E', 3.65, 3.77, -0.4, 3.85, 0, 0.1, FRAME], ['E', 6.6, 6.85, -0.4, 3.85, 0, 0.1, FRAME],
    ['E', 0.42, 3.1, 2.62, 2.82, 0, 0.12, 0xc9c8c2],
    ...[6.6, 9.45, 12.4].map((u) => ['N', u, u + 0.18, -0.8, GF, 0, 0.09, 0xb3aea4]),
    ['N', 4.6, 6.6, 2.75, 3.5, 0, 0.45, 0xcfcfca],
    ...up.flatMap((y) => [['N', 12.35, 13.2, y + 0.25, y + 0.85, 0, 0.35, 0xd3d1ca], ['N', 11.1, 15.5, y - 0.03, y + 0.03, 0, 0.03, 0x6c6e75], ['E', 8.7, 9.5, y + 0.35, y + 0.95, 0, 0.35, 0xd3d1ca]]),
    ...up.flatMap((y) => [['E', 0.4, 7.9], ['N', 0.7, 10.9]].flatMap(([f, a, z]) => [[f, a, z, y + 0.97, y + 1.03, 1.19, 1.25, IRON], [f, a, a + 0.05, y + 0.12, y + 0.97, 0, 1.19, 0x8d9597], [f, z - 0.05, z, y + 0.12, y + 0.97, 0, 1.19, 0x8d9597], ...[0, 1, 2, 3, 4, 5, 6].map((k) => [f, a + ((z - a - 0.05) * k) / 6, a + ((z - a - 0.05) * k) / 6 + 0.05, y + 0.12, y + 0.97, 1.2, 1.26, IRON])])),
    ['N', 0, 15.55, TOP - 0.05, TOP + 0.2, 0, 0.3, SLAB], ['E', 0, 12.06, TOP - 0.04, TOP + 0.19, 0, 0.3, SLAB],
  ],
  cloths: [
    ...up.flatMap((y) => [['E', 0.5, 4.1, y + 2.7, 1.6, 1.5, TEAL], ['E', 4.2, 7.8, y + 2.7, 1.6, 1.5, TEAL]]),
    ['N', 6.9, 10.7, up[0] + 2.7, 1.6, 1.3, TEAL], ['N', 0.9, 6.7, up[0] + 2.7, 1.7, 0.5, TEAL], ['N', 0.9, 10.8, up[2] + 2.7, 1.8, 0.6, TEAL],
  ],
  // The glass of the game is dark and clear, the real one milky between dark posts.
  rails: up.flatMap((y) => [['E', 0.4, 7.9, y + 0.12, 0.85, 1.22, 'glass', MILK], ['N', 0.7, 10.9, y + 0.12, 0.85, 1.22, 'glass', MILK]]),
  boards: [
    ['E', 0.42, 3.1, 0, 2.62, 0.06, 'doors'], ['E', 0.42, 3.1, 2.82, 3.8, 0.06, 'upper'], ['E', 3.77, 6.6, 0, 2.75, 0.06, 'papers'], ['E', 3.77, 6.6, 2.75, 3.8, 0.1, 'sign'],
    ...[[6.95, 9.35], [9.8, 12.25], [12.75, 14.8]].flatMap(([a, z]) => [['N', a, z, 1.2, 2.75, 0.08, 'barred'], ['N', a, z, 3, 3.75, 0.06, 'upper']]),
    ['N', 14.92, 15.42, 2.75, 3.25, 0.06, 'plates'],
    ...up.flatMap((y) => [['N', 12.7, 13.9, y + 0.9, y + 2.3, 0.05, 'shutter'], ['E', 9.7, 10.9, y + 0.9, y + 2.3, 0.05, 'shutter']]),
  ],
  pictures: { doors: [260, 254, doors(false)], papers: [280, 272, doors(true)], sign: [368, 136, sign], barred: [250, 160, barred], upper: [240, 76, upper], plates: [60, 60, plates], shutter: [96, 112, shutter] },
  street: [['mulberry', 'N', 7.9, 1.5, 0.6], ['bush', 'E', 8, 0.8, 1.1], ['bush', 'E', 9, 0.7, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_33': { 12795: block } };

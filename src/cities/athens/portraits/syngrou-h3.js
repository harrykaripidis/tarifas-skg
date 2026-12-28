// Συγγρού with Λαγουμιτζή, the iCars house. Measured on Mapillary 112828404916761 (from Συγγρού) and 1758543184484418 (from the underpass), both August 2022.
// The map draws the house wider than the photographs show it: its side to the underpass is set back about 3 m here.
import { DOOR, WINDOW, film, ground, says } from './draw.js';

const AT = [-1277, 1726];
const DARK = 0x4b4a50, PILLAR = 0x3f3e45, BLACK = 0x26262a, PALE = 0xb5b0a8, AC = 0xd6d5cf;

/** The car drawn in one stroke over the name. */
const swoosh = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = h * 0.13), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y), g.bezierCurveTo(x + w * 0.2, y - h * 0.3, x + w * 0.25, y - h, x + w * 0.5, y - h), g.bezierCurveTo(x + w * 0.75, y - h, x + w * 0.75, y - h * 0.35, x + w, y - h * 0.1), g.stroke(); };
const broad = (g, text, x, y, by, size, col) => { g.save(), g.translate(x, y), g.scale(by, 1), says(g, text, 0, 0, 1e3, 'plain', size, col, 900), g.restore(); };
/** The reflecting office glass between white bars. */
const ribbon = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#8fa6b0'), f.addColorStop(0.5, '#b4c6cb'), f.addColorStop(1, '#7c929b'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(235,240,240,.28)'), g.fillRect(0, 0, w * 0.25, h * 0.45), g.fillRect(w * 0.5, 0, w * 0.25, h * 0.3), g.fillRect(w * 0.75, 0, w * 0.25, h * 0.6);
  (g.fillStyle = '#dcdcd8'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - (k === 4 ? 7 : k ? 4 : 0), 0, 7, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 7, w, 7);
};
function cars(g, w, h) {
  ground(g, w, h, '#37373c');
  swoosh(g, w * 0.3, h * 0.36, w * 0.42, h * 0.27, '#d9d9d6');
  says(g, 'i', w * 0.36, h * 0.42, w * 0.05, 'plain', h * 0.31, '#c3202b', 900), broad(g, 'CARS', w * 0.525, h * 0.42, 1.35, h * 0.29, '#e4e4e1');
  broad(g, 'D. MALIATSOS', w * 0.5, h * 0.78, 1.4, h * 0.25, '#ececea');
  (g.fillStyle = '#b81f2a'), g.fillRect(w * 0.1, h * 0.93, w * 0.8, h * 0.03);
}
const clinic = (logo) => (g, w, h) => {
  ground(g, w, h, '#47464d'); const m = logo ? 0.43 : 0.5;
  says(g, 'GOURAS', w * (m - 0.31), h * 0.38, w * 0.18, 'plain', h * 0.42, '#e9e6e2'), says(g, 'HairGenesis', w * (m - 0.01), h * 0.36, w * 0.39, 'plain', h * 0.7, '#e9c3a4', 800), says(g, 'CLINIC+', w * (m + 0.29), h * 0.38, w * 0.18, 'plain', h * 0.42, '#e9e6e2');
  says(g, 'ΚΛΙΝΙΚΗ ΜΕΤΑΜΟΣΧΕΥΣΗΣ ΜΑΛΛΙΩΝ', w * m, h * 0.79, w * 0.7, 'plain', h * 0.25, '#d5d3d0', 500);
  if (logo) (g.fillStyle = '#8b8986'), g.fillRect(w * 0.86, h * 0.1, 2, h * 0.8), says(g, 'G', w * 0.93, h * 0.47, w * 0.1, 'plain', h * 0.72, '#e9c3a4', 800);
};
function union(g, w, h) {
  ground(g, w, h, '#2272b0'), says(g, 'ΟΜΟΣΠΟΝΔΙΑ', w * 0.68, h * 0.29, w * 0.52, 'plain', h * 0.4, '#e8f1f6'), says(g, 'ΕΛΛΑΔΟΣ', w * 0.81, h * 0.73, w * 0.28, 'plain', h * 0.34, '#e8f1f6');
  // the flags hide the rest of it in every photograph, so there are only strokes
  (g.fillStyle = 'rgba(232,241,246,.75)'); for (let k = 0; k < 13; k++) g.fillRect(w * (0.2 + 0.034 * k), h * 0.6, w * (k % 3 ? 0.022 : 0.012), h * 0.26);
}
function flag(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b3202f'), f.addColorStop(0.45, '#cf3344'), f.addColorStop(0.7, '#a81d2b'), f.addColorStop(1, '#c42c3b'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.save(), g.translate(w * 0.56, h * 0.52), g.rotate(-Math.PI / 2), says(g, 'iCARS', 0, 0, h * 0.66, 'plain', w * 0.52, '#f3e9e8', 900), swoosh(g, -h * 0.36, -w * 0.24, h * 0.7, w * 0.2, '#f3e9e8'), g.restore();
  (g.fillStyle = '#e9d9d8'), g.fillRect(w * 0.2, h * 0.95, w * 0.6, h * 0.012);
}

const rows = [0, 1, 2, 3].map((k) => [k, 6.5 + 3.1 * k, 8.3 + 3.1 * k]);
const glass = (f, a, z, lit) => rows.map(([k, y0, y1]) => [f, a, z, y0, y1, 0.05, 'syngrou-h3 ribbon', k === lit ? 0.3 : 0]);
const cooler = (f, u, y) => [f, u, u + 0.8, y, y + 0.6, 0, 0.35, AC];
const flags = [9.9, 7.8, 5.6];

const icars = {
  name: 'syngrou-h3 icars', at: AT, seed: 10329, levels: 6, gf: 6.2, fh: 3.1, back: 1, first: 1, paint: DARK, slab: [0.2, DARK],
  flats: { rail: 'none', cloth: false },
  ring: [[4.1, -4.2, 1], [-3.07, 3.05, 1], [-13.2, -6.76, 2], [-6, -14.1, 2]],
  frames: { N: { wall: 0 }, M: { wall: 1 }, E: { wall: 2 }, R: { wall: 3 } },
  storeys: { 0: [[10.2, 'blind']], 1: [[14.1, 'blind']], 2: [[10.28, 'blind', { tint: PALE }]], 3: [[6.2, 'blind'], [14.14, 'blind', { tint: PALE }]] },
  plain: [['N', 0, null, -0.8, 6.2, 0, BLACK], ['M', 0, null, -0.8, 6.2, 0, BLACK], ['E', 0, null, -0.8, 6.2, 0, PALE], ['R', 0, 6.2, -0.8, 6.2, 0, BLACK], ['R', 6.2, null, -0.8, 6.2, 0, PALE]],
  panes: [
    ...rows.map(([k, y0, y1]) => ['R', 7.6, 9, y0 + 0.2, y1, 0.04, WINDOW, 0, 1, k + 1]),
    ['N', 5.6, 7.1, 0, 2.8, 0.05, DOOR],
  ],
  boxes: [
    ...[[0, 0.5], [4.98, 5.48], [9.95, 10.2]].map(([a, z]) => ['N', a, z, 6.2, 19.2, 0, 0.18, PILLAR]), ...[[0, 0.7], [6.9, 7.4], [13.6, 14.1]].map(([a, z]) => ['M', a, z, 6.2, 19.2, 0, 0.18, PILLAR]), ...[[0, 0.6], [5.7, 6.2]].map(([a, z]) => ['R', a, z, 6.2, 19.2, 0, 0.18, PILLAR]),
    ['N', 0.5, 4.98, 17.75, 19.1, 0, 0.75, DARK], ['N', 5.48, 9.95, 17.75, 19.1, 0, 0.75, DARK], ['M', 0.7, 6.9, 17.75, 19.1, 0, 0.75, DARK], ['M', 7.4, 13.6, 17.75, 19.1, 0, 0.75, DARK], ['R', 0.6, 5.7, 17.75, 19.1, 0, 0.75, DARK],
    ['N', 0, 10.2, 2.88, 3, 0, 0.6, BLACK], ['M', 0, 14.1, 2.88, 3, 0, 0.6, BLACK], ['N', 0, 0.5, -0.8, 6.2, 0, 0.2, BLACK], ['N', 9.75, 10.2, -0.8, 6.2, 0, 0.2, BLACK], ['M', 0, 0.7, -0.8, 6.2, 0, 0.2, BLACK], ['M', 13.6, 14.1, -0.8, 6.2, 0, 0.2, BLACK],
    ['N', 0.12, 9.6, 11.36, 12.54, 0, 0.3, 0x47464d], ['N', 0.3, 9.5, 8.36, 9.54, 0, 0.26, 0x2272b0], ['M', 1.7, 14, 11.36, 12.54, 0, 0.3, 0x47464d],
    cooler('M', 0.9, 15.2), cooler('M', 5.4, 15.2), cooler('M', 0.5, 12.6), cooler('M', 4.2, 6.25), cooler('M', 6, 6.25), cooler('M', 9.6, 6.25),
    cooler('R', 1.2, 15.1), cooler('R', 3.8, 15.1), cooler('R', 1.6, 12), cooler('R', 2.4, 8.9), cooler('R', 4.4, 8.9), cooler('R', 5, 8.2), cooler('R', 1.4, 5.7), cooler('R', 3, 5.7), cooler('R', 4.4, 4.3),
    ...flags.flatMap((o) => [['N', 10.02, 10.1, -0.4, 6.5, o - 0.04, o + 0.04, 0xd9d9d6], ['N', 9.05, 10.02, 3.4, 6.3, o - 0.03, o, 0xb3202f]]),
    ['N', 10.5, 10.9, -0.5, 0.7, 0.8, 4, 0x94765a], ['N', 9.75, 10.15, -0.4, 1.15, 12.6, 13, 0xd8b41f], ['N', 10.75, 11.15, -0.4, 1.15, 12.6, 13, 0xd8b41f], ['N', 10.37, 10.53, -0.4, 9, 12.72, 12.88, 0x43383c],
  ],
  boards: [
    ...glass('N', 0.55, 4.93, 2), ...glass('N', 5.53, 9.9, 0), ...glass('M', 0.8, 6.85, 1), ...glass('M', 7.45, 13.55, 3), ...glass('R', 0.7, 5.6, 1),
    ['N', 0.6, 5.4, 0, 2.85, 0.05, 'syngrou-h3 front', 0.12], ['N', 7.2, 9.7, 0, 2.85, 0.05, 'syngrou-h3 front', 0.12], ['M', 0.8, 6.9, 0, 2.85, 0.05, 'syngrou-h3 front', 0.12], ['M', 7.2, 13.5, 0, 2.85, 0.05, 'syngrou-h3 front', 0.12],
    ['N', 0.5, 9.75, 3, 6.2, 0.6, 'syngrou-h3 cars', 0.25, 0.5], ['M', 0.7, 13.6, 3, 6.2, 0.6, 'syngrou-h3 cars', 0.25, 0.5],
    ['N', 0.14, 9.58, 11.38, 12.52, 0.32, 'syngrou-h3 clinic', 0.25], ['M', 1.72, 13.98, 11.38, 12.52, 0.32, 'syngrou-h3 clinic G', 0.25], ['N', 0.32, 9.48, 8.38, 9.52, 0.28, 'syngrou-h3 union', 0.15],
    ...flags.map((o) => ['N', 9.06, 10.01, 3.42, 6.28, o + 0.03, 'syngrou-h3 flag']),
  ],
  pictures: { 'syngrou-h3 ribbon': [400, 160, ribbon], 'syngrou-h3 front': [400, 230, film(4, '#26343a')], 'syngrou-h3 cars': [700, 240, cars], 'syngrou-h3 clinic': [700, 84, clinic(false)], 'syngrou-h3 clinic G': [700, 65, clinic(true)], 'syngrou-h3 union': [640, 80, union], 'syngrou-h3 flag': [110, 330, flag] },
  glows: [['N', 5, 1.4, 4, 3, 2.4, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_33': { 10329: icars } };

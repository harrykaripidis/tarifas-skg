// The Ippokrateio hospital off Βασιλίσσης Σοφίας. Measured on Mapillary 676017563541454, 370513234527822 and 152994773756949 (December 2021), 426393469248348 and 475155637538702 (January 2022).
// The two street fronts lie at a flat angle; seen along the street the far half of each photo is stretched, so the name panel is placed from the photo taken beside it.
import { BIG, OFFICE, film, ground, plate, says } from './draw.js';

const AT = [2205, -915];
const PINK = 0xd3a08c, CLAY = 0xb27868, MARBLE = 0xd8d6cf, METAL = 0x363b3f, DARK = 0x24282b, WHITE = 0xe2e2de, HOOP = 0x8d7040;
const GF = 3.9, FH = 3, base = (k) => GF + FH * (k - 1);

const louvre = (n) => (g, w, h) => {
  ground(g, w, h, '#15181a'); (g.fillStyle = '#23272a'); for (let y = 6; y < h - 4; y += 6) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#434a4e'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5);
};
function name(g, w, h) {
  ground(g, w, h, '#d5d4d0'); const x = w / 2, m = w / 3.6;
  (g.fillStyle = '#77777a'), g.beginPath(), g.arc(x + 4, m * 0.8, m * 0.62, 0, 7), g.fill(), (g.fillStyle = '#4e4e54'), g.beginPath(), g.arc(x, m * 0.78, m * 0.58, 0, 7), g.fill();
  // The relief is a bearded head in profile; from a cab it is no more than light on bronze.
  (g.fillStyle = '#8a8a8d'), g.beginPath(), g.ellipse(x + m * 0.04, m * 0.68, m * 0.24, m * 0.3, 0.2, 0, 7), g.fill(), (g.fillStyle = '#6b6b70'), g.beginPath(), g.ellipse(x + m * 0.1, m * 0.98, m * 0.2, m * 0.24, 0.3, 0, 7), g.fill(), (g.fillStyle = '#5c5c61'), g.beginPath(), g.ellipse(x - m * 0.2, m * 0.66, m * 0.16, m * 0.32, 0, 0, 7), g.fill();
  says(g, 'Εθνικό Σύστημα Υγείας', x, m * 1.68, w * 0.84, 'slab', m * 0.27, '#5b5a5e'), says(g, 'Γ.Ν.Α. ΙΠΠΟΚΡΑΤΕΙΟ', x, m * 2.1, w * 0.92, 'slab', m * 0.36, '#4b4a4f');
  (g.fillStyle = '#77767a'); for (let k = 0; k < 8; k++) g.fillRect(x - m * 0.5 + k * m * 0.13, m * 2.42, m * 0.09, m * 0.14);
  says(g, 'GENERAL HOSPITAL OF ATHENS', x, m * 2.78, w * 0.9, 'slab', m * 0.17, '#5b5a5e');
}
const sash = (g, w, h) => {
  ground(g, w, h, '#d9d7d0'); (g.fillStyle = '#bdbab2'); for (let y = h * 0.06; y < h * 0.36; y += 6) g.fillRect(w * 0.05, y, w * 0.9, 2);
  (g.fillStyle = '#25292c'), g.fillRect(w * 0.1, h * 0.42, w * 0.37, h * 0.48), g.fillRect(w * 0.53, h * 0.42, w * 0.37, h * 0.48);
};
/** The way in is open by day: a dim hall, with a grey counter far back. */
const hall = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2a2723'), f.addColorStop(1, '#5a554d'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#3a3d3e'), g.fillRect(w * 0.2, h * 0.34, w * 0.6, h * 0.46), (g.fillStyle = '#c9a05a'), g.fillRect(w * 0.3, h * 0.08, w * 0.4, h * 0.03); };
const screen = (g, w, h) => { film(3, '#8fa39f')(g, w, h); (g.fillStyle = '#d2d2cc'), g.fillRect(0, h * 0.28, w, 5); };
function led(g, w, h) {
  ground(g, w, h, '#17181a'), (g.fillStyle = '#e8e8e4'), g.fillRect(0, 0, w, h * 0.48);
  says(g, 'ΙΠΠΟΚΡΑΤΕΙΟ', w / 2, h * 0.27, w * 0.9, 'plain', h * 0.3, '#26282c'), says(g, 'ΙΠΠΟΚΡΑΤΕΙΟ', w / 2, h * 0.75, w * 0.92, 'plain', h * 0.34, '#ff9a1c');
}
function greek(g, w, h) {
  ground(g, w, h, '#f1f2f4'); const s = h / 9; (g.fillStyle = '#1f4fa3'); for (let k = 0; k < 9; k += 2) g.fillRect(0, k * s, w, s);
  g.fillRect(0, 0, s * 5, s * 5), (g.fillStyle = '#f1f2f4'), g.fillRect(s * 2, 0, s, s * 5), g.fillRect(0, s * 2, s * 5, s);
}
function cross(g, w, h) { ground(g, w, h, '#eeeeec'); (g.fillStyle = '#c8202a'), g.fillRect(w * 0.42, h * 0.2, w * 0.16, h * 0.6), g.fillRect(w * 0.28, h * 0.38, w * 0.44, h * 0.24); }

/** A balcony behind a parapet of metal louvres. */
const balcony = (F, a, z, y) => [[F, a, z, y - 0.22, y, 0, 1.2, METAL], [F, a, z, y, y + 1, 1.02, 1.2, DARK], [F, a, a + 0.08, y, y + 1, 0, 1.02, METAL], [F, z - 0.08, z, y, y + 1, 0, 1.02, METAL]];
const UP = [1, 2, 3, 4, 5, 6];
const LONG = [['S', 0.6, 12.6, 'long'], ['S', 12.6, 24.9, 'long'], ['S', 29.4, 35.7, 'short'], ['E', 0.3, 14.6, 'long']];
/** What hangs across the wall has two faces, and each needs a frame of its own. */
const across = (id, s, near, far, t) => ({ [id + 'a']: { wall: 6, from: [s + t, far], to: [s + t, near] }, [id + 'b']: { wall: 6, from: [s - t, near], to: [s - t, far] } });

const hospital = {
  name: 'vas-sofias-h3 hospital', at: AT, seed: 30765, levels: 8, gf: GF, fh: FH, back: 0, first: 1, paint: PINK, slab: [0.2, 0xb98a78], flats: { rail: 'none', cloth: false },
  ring: [[13.6, 15.8, 2], [1.3, 4.3, 2], [2.7, 2.8, 2], [-5.7, -4.8, 2], [-5.1, -5.7, 2], [-18.1, -17.8, 0], [-5.7, -31.4, 1], [20.7, -6.1, 1], [28, 7.7, 0]],
  frames: { S: { wall: 6 }, E: { wall: 7 }, ...across('led', 20.5, 0.15, 1.75, 0.09), ...across('gr', 25.6, 0.3, 1.3, 0.03), ...across('rc', 29.6, 0.3, 1.3, 0.03) },
  storeys: { 6: [[36.6, 'blind']], 7: [[15.62, 'blind']] },
  plain: [['S', 0, 5.4, -0.8, GF, 0, CLAY], ['S', 5.4, null, -0.8, GF, 0, MARBLE, 0.12], ['E', 0, 6.7, -0.8, GF, 0, MARBLE, 0.12], ['E', 6.7, null, -0.8, GF, 0, CLAY]],
  panes: [
    ['E', 1.1, 4.9, 2.4, 3.5, 0.04, BIG, OFFICE, 3], ['S', 8.7, 9.8, 2.1, 2.8, 0.04, BIG, OFFICE, 2],
    ...[1, 2].flatMap((k) => [['S', 0.7, 18.5, base(k) + 0.7, base(k) + 2.3, 0.04, BIG, OFFICE, 14, k], ['S', 30, 35.7, base(k) + 0.7, base(k) + 2.3, 0.04, BIG, OFFICE, 6, k], ['E', 0.2, 5.6, base(k) + 0.7, base(k) + 2.3, 0.04, BIG, OFFICE, 5, k], ['E', 10.7, 15.4, base(k) + 0.7, base(k) + 2.3, 0.04, BIG, OFFICE, 4, k]]),
    ...[3, 4, 5, 6].flatMap((k) => [['S', 1, 9, base(k) + 0.6, base(k) + 2.3, 0.04, BIG, OFFICE, 6, k], ['S', 10.4, 18.6, base(k) + 0.6, base(k) + 2.3, 0.04, BIG, OFFICE, 6, k], ['S', 30.2, 35.4, base(k) + 0.6, base(k) + 2.3, 0.04, BIG, OFFICE, 4, k], ['E', 0.8, 3.4, base(k) + 0.6, base(k) + 2.3, 0.04, BIG, OFFICE, 2, k], ['E', 4.3, 8.4, base(k) + 0.6, base(k) + 2.3, 0.04, BIG, OFFICE, 3, k], ['E', 9.5, 13.9, base(k) + 0.6, base(k) + 2.3, 0.04, BIG, OFFICE, 4, k]]),
  ],
  boxes: [
    ...LONG.flatMap(([F, a, z]) => UP.flatMap((k) => balcony(F, a, z, base(k)))),
    ['S', 25.1, 29.1, 3.7, 25.5, 0, 0.45, 0xd5d4d0],
    ['S', 25.1, 26.4, -0.8, 3.7, 0, 0.3, MARBLE], ['S', 29, 30.5, -0.8, 3.7, 0, 0.3, MARBLE], ['S', 32.8, 33.5, -0.8, 3.7, 0, 0.3, MARBLE], ['S', 35.95, 36.55, -0.8, 9.9, 0, 0.3, MARBLE],
    ['S', 26.4, 35.9, -0.8, 0.12, 0.3, 0.75, 0xbab8b1],
    ['S', 12.9, 13.3, -0.8, 3.65, 0, 0.12, MARBLE], ['S', 16, 16.4, -0.8, 3.65, 0, 0.12, MARBLE],
    ['S', 21.3, 21.45, GF, 21.9, 0, 0.14, 0xb58876], ['S', 21.65, 21.8, GF, 21.9, 0, 0.14, 0xb58876],
    ['E', 6.62, 6.76, -0.8, 3.6, 0, 0.14, 0xb9b9b5], ['E', 0, 6.76, 3.5, 3.62, 0, 0.12, 0xb9b9b5],
    ['E', 7.4, 14.8, 1.35, 2.15, 0.1, 0.5, DARK], ['S', 0.6, 4.5, 1.35, 2.15, 0.1, 0.5, DARK], ['E', 6.8, 15.61, -0.8, 0.9, 0, 0.06, WHITE], ['S', 0, 5.4, -0.8, 0.9, 0, 0.06, WHITE],
    ['S', 1, 1.8, 2.3, 2.85, 0, 0.35, WHITE], ['S', 12, 12.8, 3, 3.6, 0, 0.35, WHITE],
    ...[[24.6, 25.8], [27.4, 28.7], [30.4, 31.7], [33.4, 34.7]].flatMap(([a, z]) => [['S', a, z, 0.8, 0.86, 1.36, 1.42, HOOP], ['S', a, a + 0.06, -0.2, 0.8, 1.36, 1.42, HOOP], ['S', z - 0.06, z, -0.2, 0.8, 1.36, 1.42, HOOP]]),
    ['S', 20.42, 20.58, 2.55, 3.45, 0, 1.75, 0x2a2c2f], ['S', 25.58, 25.62, 3.05, 3.1, 0.3, 1.35, 0x9a9a96], ['S', 29.58, 29.62, 3.05, 3.1, 0.3, 1.35, 0x9a9a96],
  ],
  boards: [
    ...LONG.flatMap(([F, a, z, pic]) => UP.map((k) => [F, a, z, base(k), base(k) + 1, 1.22, pic])),
    ['E', 7.4, 14.8, 1.35, 2.15, 0.52, 'short'], ['S', 0.6, 4.5, 1.35, 2.15, 0.52, 'short'],
    ...[['E', 7.4, 8.6], ['E', 8.6, 9.8], ['E', 10.9, 12], ['E', 13.4, 14.6], ['S', 2, 3.2]].map(([F, a, z]) => [F, a, z, 2.35, 3.5, 0.05, 'sash']),
    ['S', 26.45, 28.95, 0.12, 3.2, 0.05, 'hall', 0.12], ['S', 30.55, 32.75, 0.12, 3.2, 0.05, 'hall', 0.12], ['S', 33.55, 35.9, 1.3, 3.5, 0.05, 'screen'], ['S', 13.4, 15.9, 1.5, 3.4, 0.05, 'screen'],
    ['S', 25.3, 28.9, 3.95, 7.05, 0.47, 'name', 0.03], ['S', 21.9, 23.9, 2.3, 2.75, 0.05, 'plaque'], ['S', 22.6, 23.4, 7.9, 8.5, 0.04, 'vent'],
    ['leda', 0, 1.6, 2.55, 3.45, 0.02, 'led', 0.6], ['ledb', 0, 1.6, 2.55, 3.45, 0.02, 'led', 0.6],
    ...['a', 'b'].flatMap((s) => [['gr' + s, 0, 1, 2.35, 3.05, 0, 'greek'], ['rc' + s, 0, 1, 2.35, 3.05, 0, 'cross']]),
  ],
  pictures: { long: [700, 60, louvre(9)], short: [360, 60, louvre(5)], name: [500, 430, name], led: [200, 112, led], sash: [130, 125, sash], hall: [220, 270, hall], screen: [240, 210, screen], greek: [108, 76, greek], cross: [108, 76, cross], plaque: plate(200, 45, '#6d2226', [['ΝΟΣΟΚΟΜΕΙΟ', 0.54, 'plain', 22, '#e3d9cf']]), vent: [40, 30, (g, w, h) => ground(g, w, h, '#3b3538')] },
  glows: [['S', 27.7, 1.2, 3, 2.8, 2.2, 1.2], ['S', 31.7, 1.2, 2.6, 2.4, 2.2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_23': { 30765: hospital } };

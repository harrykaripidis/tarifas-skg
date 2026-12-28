// Those who stand, sit and ride on the pedestals of marks.js.
import { BRONZE, DARK, GREEN, KHAKI, MARBLE, PALE, pedestal, STONE } from './marks-frame.js';
import { horse, rear, SEATED } from './statues.js';

const ARMS = { down: [[-0.02, 0.32, 1.18], [0.06, 0.33, 0.9]], hip: [[-0.1, 0.47, 1.2], [0.07, 0.25, 1.0]], out: [[0.2, 0.4, 1.32], [0.5, 0.62, 1.42]], fold: [[0.1, 0.32, 1.2], [0.24, -0.04, 1.27]], fore: [[0, 0.31, 1.18], [0.3, 0.26, 1.2]] };
/** Somebody of 1.85 m. coat: how far down it reaches; step: how far apart the feet are. */
export const man = (left, right, coat, step = 0.14) => [
  ...[[-1, step], [1, -step]].flatMap(([s, u]) => [[[u, s * 0.13, 0], [u * 0.45, s * 0.11, 0.5], 0.08, 0.1], [[u * 0.45, s * 0.11, 0.5], [0, s * 0.09, 0.95], 0.1, 0.14]]),
  ...(coat ? [[[-0.03, 0, coat], [0, 0, 1.12], 0.29, 0.21]] : []), [[0, 0, 0.9], [0, 0, 1.2], 0.19, 0.2], [[0, 0, 1.2], [0, 0, 1.48], 0.2, 0.25], [[0, 0, 1.48], [0, 0, 1.58], 0.23, 0.08], [[0.03, 0, 1.58], [0.04, 0, 1.85], 0.1, 0.1],
  ...[[-1, left], [1, right]].flatMap(([s, arm]) => { const [e, h] = ARMS[arm].map(([u, v, w]) => [u, v * s, w]); return [[[0, s * 0.24, 1.45], e, 0.085, 0.07], [e, h, 0.07, 0.05]]; }),
];
/** Who sits on a horse of statues.js, holding the reins; hat: half as wide. */
const rider = (hat) => [
  [[-0.05, 0, 1.98], [0.02, 0, 2.55], 0.22, 0.26], [[0.02, 0, 2.55], [0.05, 0, 2.72], 0.22, 0.08], [[0.08, 0, 2.74], [0.1, 0, 3.0], 0.12, 0.12], [[0.1, 0, 2.95], [0.1, 0, 3.08], hat, hat * 0.8],
  ...[-1, 1].flatMap((s) => [[[0, s * 0.29, 2.6], [0.1, s * 0.36, 2.25], 0.09, 0.07], [[0.1, s * 0.36, 2.25], [0.5, s * 0.14, 2.15], 0.07, 0.05], [[0, s * 0.18, 2.05], [0.42, s * 0.44, 1.72], 0.17, 0.12], [[0.42, s * 0.44, 1.72], [0.12, s * 0.46, 1.18], 0.11, 0.07]]),
];
/** Limbs on a pedestal, as a sort of mark. */
export const figure = (steps, limbs, col, size = 1) => (F, fine) => F.body(limbs, [0, 0, pedestal(F, steps)], size, fine ? 8 : 5, col);

const CLOAK = [[[-0.12, -0.05, 0.1], [-0.1, 0, 1], 0.3, 0.26], [[-0.1, 0, 1], [-0.03, 0, 1.5], 0.26, 0.24]];
export const truman = figure([[1.15, 1.15, 0.2, 0x4d5450], [0.62, 0.72, 2.2, 0x8c9b90], [0.7, 0.8, 0.22, DARK]], [...man('hip', 'hip', 0.72, 0.1), [[-0.12, -0.3, 0.45], [-0.08, -0.32, 1.05], 0.1, 0.14]], BRONZE, 1.45);
export const canning = figure([[1.05, 1.05, 0.55, MARBLE], [0.88, 0.88, 1.85, MARBLE, 0.7, 0.7], [0.66, 0.66, 0.18, MARBLE]], [...man('fold', 'fold', 0), ...CLOAK], 0xefece3, 1.55);
export const pericles = figure([[0.85, 0.85, 1.6, MARBLE], [0.6, 0.6, 0.4, MARBLE]], [...man('down', 'down', 0.75, 0.2), [[0.04, 0, 1.78], [0.02, 0, 1.98], 0.14, 0.07], [[-0.3, 0.05, 0], [-0.26, 0.05, 0.75], 0.17, 0.13]], 0xefece3, 1.3);
export const venizelos = figure([[1.3, 1.3, 0.3, MARBLE], [0.75, 0.75, 1.9, MARBLE], [0.85, 0.85, 0.16, MARBLE]], man('down', 'fore', 0.55), BRONZE, 1.4);
export const gladstone = figure([[1.2, 1.2, 0.35, STONE], [0.85, 0.85, 2, MARBLE], [1.02, 1.02, 0.25, STONE]], [...man('down', 'out', 0.45), ...CLOAK], PALE, 1.55);
export const sailor = figure([[1.05, 1.05, 1.6, 0x8a97a6]], [...man('down', 'down', 0.62), [[0.04, 0, 1.8], [0.02, 0, 1.92], 0.12, 0.1]], BRONZE, 1.35);
export function trikoupis(F, fine) {
  const n = fine ? 8 : 5, top = pedestal(F, [[1.9, 1.9, 0.35, MARBLE], [1.5, 1.5, 0.9, MARBLE], [0.95, 0.95, 3.1, MARBLE, 0.68, 0.68], [0.78, 0.78, 0.35, MARBLE]]);
  F.body(man('down', 'down', 0.4, 0.08), [0, 0, top], 1.4, n, 0xefece3);
  // an angel sits before the shaft
  F.body([[[0.05, 0, 0.1], [0, 0, 1], 0.14, 0.18], [[0, 0, 1], [0, 0, 1.3], 0.18, 0.08], [[0.02, 0, 1.3], [0.03, 0, 1.55], 0.1, 0.1], ...[-1, 1].flatMap((s) => [[[-0.05, s * 0.12, 1.05], [-0.1, s * 0.75, 1.5], 0.12, 0.09], [[-0.1, s * 0.75, 1.5], [-0.1, s * 0.62, 0.7], 0.12, 0.03]])], [1.0, 0, 1.25], 1, n, 0xefece3);
}
/** Plato and Socrates before the Academy. */
export const thinker = figure([[1.35, 1, 0.3, STONE], [1.1, 0.75, 1.5, MARBLE], [1.25, 0.85, 0.2, MARBLE]], [...SEATED, [[-0.3, 0, 0], [-0.34, 0, 1.05], 0.34, 0.2], [[0.02, 0.22, 1.1], [0.2, 0.26, 0.85], 0.08, 0.06], [[0.2, 0.26, 0.85], [0.2, 0.04, 1.2], 0.06, 0.05], [[0.02, -0.22, 1.1], [0.25, -0.2, 0.72], 0.08, 0.06]], PALE, 1.5);

export const papagos = figure([[2.6, 1.7, 0.4, STONE], [2.1, 1.1, 2.6, MARBLE], [2.25, 1.25, 0.2, STONE]], [...horse, ...rider(0.17)], BRONZE, 1.35);
export const general = figure([[2.2, 1.3, 0.4, STONE], [1.85, 0.95, 1.7, STONE]], [...horse, ...rider(0.15)], KHAKI, 1.2);
/** The last emperor, over the coast road. */
export const emperor = figure([[4.2, 3.2, 0.4, MARBLE], [3.7, 2.5, 5.2, 0xf0eee8, 2.7, 1.5]], [...horse, ...rider(0.13), [[-0.2, 0, 1.7], [-0.05, 0, 2.65], 0.42, 0.24]], GREEN, 1.35);
export function constantine(F, fine) {
  for (let k = 0; k < 6; k++) F.drum([0, 0], [9.6 - k * 0.45, 6.9 - k * 0.45], [9.6 - k * 0.45, 6.9 - k * 0.45], k ? k * 0.16 : -0.6, (k + 1) * 0.16, fine ? 16 : 10, STONE);
  F.drum([0, 0], [4.6, 2.9], [4.2, 2.6], 0.96, 4.9, fine ? 16 : 10, 0xd9d0bd), F.drum([0, 0], [4.5, 2.85], [4.5, 2.85], 4.9, 5.2, fine ? 16 : 10, 0xe0d8c6);
  F.body([...horse, ...rider(0.17)], [0, 0, 5.2], 1.88, fine ? 8 : 5, BRONZE);
}
/** Theseus saves Hippodameia: a centaur on his hind legs, the two of them hanging on to him. */
export function centaur(F, fine) {
  const n = fine ? 8 : 5, eight = fine ? 8 : 6;
  F.drum([0, 0], [2.6, 2.6], [2.6, 2.6], -0.6, 0.35, eight, STONE), F.drum([0, 0], [1.75, 1.75], [1.65, 1.65], 0.35, 2.9, eight, 0xd8d0c0), F.drum([0, 0], [1.85, 1.85], [1.85, 1.85], 2.9, 3.1, eight, STONE);
  F.drum([0.1, 0], [1.5, 1.2], [0.7, 0.6], 3.1, 3.75, 7, GREEN);
  F.body([...rear([...horse.slice(0, 3), ...horse.slice(5), [[0.75, 0, 1.75], [0.85, 0, 2.35], 0.26, 0.28], [[0.85, 0, 2.35], [0.85, 0, 2.5], 0.24, 0.09], [[0.88, 0, 2.5], [0.92, 0, 2.8], 0.13, 0.13], [[0.85, 0.3, 2.3], [1.3, 0.35, 2.5], 0.09, 0.07], [[0.85, -0.3, 2.3], [0.5, -0.5, 2.7], 0.09, 0.07]], 0.65), [[-0.35, -0.35, 2.3], [-0.5, -0.3, 3.2], 0.2, 0.22], [[-0.5, -0.3, 3.25], [-0.5, -0.3, 3.5], 0.11, 0.11], [[-0.5, -0.45, 3.1], [-0.3, -0.7, 3.75], 0.08, 0.05], [[0.9, 0.3, 0.2], [0.35, 0.35, 1.3], 0.14, 0.2], [[0.35, 0.35, 1.3], [0.1, 0.35, 2.1], 0.2, 0.22], [[0.1, 0.35, 2.15], [0.1, 0.35, 2.4], 0.11, 0.11]], [0, 0, 3.4], 0.95, n, GREEN);
}

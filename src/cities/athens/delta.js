// «Δέλτα Φαλήρου», where Συγγρού comes down to the coast road and splits up: the boards over the lanes, and what stands at the noses between two roads.
// Where they are and what they say: tools/delta-signs.mjs, which writes delta-map.js. How they look: src/world/gantry.js. The streets themselves: tools/delta.mjs. Guard rails: src/world/median.js, arrows on the lanes: src/world/avenues.js.
import { overhead } from '../../world/gantry.js';
import { GANTRIES, NOSES } from './delta-map.js';

export const { walls, build, boards } = overhead(GANTRIES, NOSES);

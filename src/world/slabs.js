// Stones that a square can be paved with, for a city that says where (squares.js of Larissa). They are layers of the ground like those of the map, laid by `lay` in grounds.js, and are drawn as pavements in one more colour:
// see PAVINGS in streets.js, whose numbers go on here, and `laid` in materials.js.
export const FIRST = 23;
/** The number each has as a layer, and how far it is turned: 255 is a quarter of a circle. slab: mauve ones with a pale line now and then; cobble, sett, brick: small red, grey and pink ones; stone: plain grey ones; comb, rib: marble with dark strips, one way and across it; those with an x, from corner to corner. */
export const SLABS = { slab: [24, 0], cobble: [25, 0], sett: [26, 0], marble: [27, 0], comb: [28, 0], rib: [29, 0], brick: [30, 0], stone: [31, 0], combx: [28, 128], ribx: [29, 128] };
export const PAVED = Object.keys(SLABS);

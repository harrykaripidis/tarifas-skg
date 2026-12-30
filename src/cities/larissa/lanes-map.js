// Written by tools/lanes.mjs. The lanes are those of OpenStreetMap (ODbL)
/** Which way each lane before the lights leads: [number of the street, 1 against the way it is drawn, one figure per lane as in src/game/turns.js, where that is, which light each has if not all the usual one] */
export const LANES = [[733,0,"00",[203,-63],[4,4]],[6646,0,"32",[-1082,2299]],[6705,0,"11",[-1616,-2836]],[6803,0,"26",[-476,694]],[6829,0,"32",[-1066,2263]],[7187,0,"22",[-2152,1919]],[7722,0,"32",[-909,-1867]],[7740,0,"32",[-887,-1849]],[8940,0,"00",[224,-50],[3,3]],[10003,0,"44",[-1230,636]],[11810,0,"26",[559,755]],[12343,0,"22",[-128,-21]],[12446,0,"0",[194,-56],[5]]];
/** Junctions with more than the two usual greens: [their number, which light stands for the first and the second of those] */
export const PLANS = [[28,[5,3]]];
/** Their greens: seconds of a whole round, from, to */
export const GREENS = [[60,0,24],[60,28,42],[60,46,56]];
/** Which lights have to be red there before people walk over the end of a street: [street, 1 for its beginning, lights] */
export const WALKS = [[8940,0,[3]],[733,0,[4]],[12446,0,[5]],[11610,1,[5]]];
/** All their posts, in place of those in the pieces of the map: x, z in 1/50 m, where it looks in 1/1000, junction, light, 1 without a post of its own, metres of its arm, which arrow it shows, and the light and the arrow at the end of the arm if those are others */
export const POSTS = [[9925,-3068,-1829,28,4,0,0,0],[9833,-2647,3030,28,5,0,0,0],[11374,-2607,1584,28,3,0,0,0],[10177,-2652,-1671,28,4,0,0,0],[10443,-2703,-3016,28,5,0,0,0],[11394,-3170,1838,28,3,0,0,0]];

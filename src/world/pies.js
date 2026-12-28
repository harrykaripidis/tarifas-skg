// The doors of the shops with bougatsa in a piece of the map: every one whose sign says so, or whose board on the pavement does. Out of one of them somebody brings one to a driver who stops there (street/bougatsa.js).
import { PIE } from './rooms.js';

const IN = 0.6; // metres from the end of its front, as in cafes.js
const bare = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();

/** Whether a shop has some. Such a shop is never shut: from a cab nobody could tell why. */
export const bakes = (s) => (s.inside ? s.room.bougatsa !== undefined : [s.name ?? s.word ?? '', ...(s.dishes || [])].some((words) => PIE.test(bare(words))));
/** How far along its wall the door is. */
const door = (s) => s.room.bougatsa ?? (s.dice(47) < 0.5 ? s.u0 + IN : s.u1 - IN);
/** shops: as `fronts` in chunk.worker.js finds them. [x, z, which way the wall looks in x and z], one after another. */
export const pies = (shops) => shops.filter(bakes).map((s) => [...s.at(door(s), 0), ...s.n]);

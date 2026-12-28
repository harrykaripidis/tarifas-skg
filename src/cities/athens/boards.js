// The direction signs that really stand along the avenues, at the kerb and over the lanes. What they say: tools/cities/athens-boards.mjs. Where: boards-map.js, which tools/boards.mjs makes from it.
// One of the `sites` in ground.js. How they look: src/world/wayside.js, src/world/gantry.js.
import { overhead } from '../../world/gantry.js';
import { wayside } from '../../world/wayside.js';
import { AWAY, BOARDS, GANTRIES } from './boards-map.js';

const over = overhead(GANTRIES, [], 110, 480), side = wayside(BOARDS, GANTRIES, AWAY);
export const { walls } = over, { tend } = side;
export const build = (P, i, j, H, fine) => (side.build(P, i, j, H), over.build(P, i, j, H, fine));
export const boards = (i, j, H) => [...side.boards(i, j, H), ...over.boards(i, j, H)];

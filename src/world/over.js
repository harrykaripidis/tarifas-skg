// Which part of the map the ground is read from. Not in tools/geo.mjs: every city server starts anew when that file changes (`made` in deploy/up.sh), and none of them asks how high anything is.
import { CENTRE, central, dytika, SOUTH, WEST } from '../../tools/geo.mjs';

/** How high the ground is anywhere, from the heights of the sheets that are here: the centre always, the south and the western suburbs once a page has them (../south.js).
    One of them can be here without the other: then the ground goes on beyond it as high as it is at its edge. The edge of the centre lies 30 m lower there, and whoever crossed that line leaned over by half a right angle. */
export const over = (here, south, west) => (x, z) =>
  west && dytika(x, z) ? west(x, z)
    : south ? (central(x, z) ? here : south)(x, z)
    : !SOUTH || x >= CENTRE.x0 || z < SOUTH.z0 ? here(x, z)
    : west && x < WEST.x0 ? west(x, SOUTH.z0) : here(x, SOUTH.z0 - 0.01);

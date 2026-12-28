// The wires of the trolleybuses. A piece of the map has them as x, z and decimetres above the ground, two such places for each wire.
import { GROUND } from '#ground';

export const LOW = 4.1; // metres: a bridge is 5.2 m up and 0.9 m thick
/** How high a wire hangs at x, z that has h metres there on the open street: under a bridge it is lower, or it would lie on the road up there. */
export const wireAt = (x, z, h) => (GROUND.under?.some(([a, b, far]) => Math.hypot(x - a, z - b) < far) ? Math.min(h, LOW) : h);

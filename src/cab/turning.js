// Where the driver looks in a turn. Slower than the wheel: a key puts it all the way over within a third of a second, and a head that kept up with it swung the street past at 53 degrees a second in a cab
// that turned at 30, and back again when the key came up. In a cab that stood still it swung too.
import { clamp } from './drive.js';

const INTO = 0.3, MOST = 0.17; // how far into the turn for how far the front wheels are over, and at the most, in radians
const PACE = 2; // how fast the head goes there and comes back, a second. Twice over, so that it neither starts nor stops with a jerk
const STAYS = 0.1; // seconds by which the eyes stay with the street that they were on: the cab turns a moment before the view does

export class Turning {
  going = 0;
  into = 0;
  behind = 0;

  /** How far the head is turned to the left. */
  update(dt, { steer, yaw }) {
    const soon = 1 - Math.exp(-PACE * dt);
    this.going += (clamp(-steer * INTO, -MOST, MOST) - this.going) * soon;
    this.into += (this.going - this.into) * soon;
    this.behind += (yaw * STAYS - this.behind) * (1 - Math.exp(-dt / STAYS));
    return this.into + this.behind;
  }
}

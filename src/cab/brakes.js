// The handbrake that stays on, and the brake pedal of a steering wheel, which does not go backwards by itself.
const SLOW = 2; // m/s: pulled at less than that the handbrake is for standing, and stays on. Faster it is for a turn, and only holds for as long as it is held
const GAS = 0.15; // so much gas lets it go, as in any new car

export class Handbrake {
  on = false;
  /** Somebody pulls it, or lets it go. Returns whether it is on now. */
  press(v, gas) {
    return (this.on = !this.on && Math.abs(v) < SLOW && gas < GAS);
  }
  update(gas) {
    if (gas >= GAS) this.on = false;
  }
}

const DOWN = 0.3, UP = 0.15; // of a pedal: from where on it is pressed, and until where it has not been let go
const TWICE = 0.6; // seconds from one press to the next
const STANDS = 0.4; // m/s
const LONG = 1.2; // seconds that a foot stays on it with the cab standing, before we say how to go backwards

/** On keys, a thumb and a controller a second press of the brake goes backwards. A foot stays on the pedal at the lights, and presses it again: so there it takes two quick presses while the cab stands, and holds for as long as the second one does. */
export class Pedal {
  back = false; // whether it goes backwards now
  down = false;
  since = Infinity; // seconds since it was pressed with the cab standing
  rests = 0; // seconds that it has been down with the cab standing
  update(dt, brake, v) {
    const was = this.down;
    this.down = brake > (was ? UP : DOWN);
    this.since += dt;
    if (!this.down) return void ((this.back = false), (this.rests = 0));
    if (!was) (this.back = v < STANDS && this.since < TWICE), (this.since = v < STANDS ? 0 : Infinity);
    this.rests = this.back || Math.abs(v) >= STANDS ? 0 : this.rests + dt;
  }
  /** Whether a foot has been on it for long, with the cab standing. */
  get waits() { return this.rests > LONG; }
}

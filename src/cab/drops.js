// When there is rain enough on the windscreen for somebody to reach for the wipers: not at the first drop, but once they see badly.
const RAIN = 0.04, ENOUGH = 1.6; // from how much on it counts as rain; and seconds of the heaviest rain, or more of a lighter one, until they are switched on
const DRY = 60; // seconds until a wet windscreen is dry. Whoever comes out of an underpass still has them on

export class Drops {
  fallen = 0;
  age = DRY; // seconds that drops have had to grow where no blade has been
  get enough() { return this.raining && this.fallen >= ENOUGH; }
  update(dt, rain) {
    const was = this.raining;
    this.raining = rain > RAIN;
    if (this.raining) (this.age = was || this.fallen ? this.age + dt : 0), (this.fallen = Math.min(ENOUGH, this.fallen + dt * rain));
    else (this.fallen = Math.max(0, this.fallen - (dt * ENOUGH) / DRY)), (this.age = DRY * (1 - rain / RAIN));
    return this;
  }
}

// A phone is held to an even 30 pictures a second (pace.js), but whether it makes them hangs on when the browser asks for one. With 25 ms of our own code it asks too early for the next, at 17, and then not again before 50, and so every other picture
// came late though nobody was busy. So a phone that has been asked too early begins by itself once it is time. On 27 Dec 2026 this was tried for a few seconds on 23 slow machines, and 17 were faster: 36 ms for a picture and not 42, and 46 and not 65 for the slowest.
// The most is to be had with 25 to 33 ms of our own code. With more a picture is late whatever the screen does, and with less than 20 it hardly ever is.
import { EVEN } from './pace.js';

export const OURS = 14; // ms of our own code for a picture: a phone with less is not busy and keeps to the beat of its screen,
const GRACE = 4; // and begins by itself only what it was not asked for in time, so many ms later
const COARSE = 4; // ms: Chrome looks after its timers every eight only, so they are set to come half of that early, and the rest is waited for

export class Soon {
  /** begin(now): draws a picture that nobody has asked for. */
  constructor(begin) {
    const { port1, port2 } = new MessageChannel();
    this.begin = begin;
    this.at = Infinity;
    this.sent = false;
    port1.onmessage = () => ((this.sent = false), this.turn());
    this.again = () => this.sent || ((this.sent = true), port2.postMessage(0));
  }
  /** It was too early for the next picture. drawn: when the last one was to begin (pace.js), busy: our own code takes long for one. */
  ask(drawn, busy) {
    this.drop();
    this.at = drawn + EVEN + (busy ? 0 : GRACE);
    const left = this.at - performance.now() - COARSE;
    if (left > 0) this.timer = setTimeout(() => this.turn(), left);
    else this.again();
  }
  /** It cannot begin just yet, for another reason than the time: asks once more in a moment. */
  retry() {
    this.drop();
    this.at = performance.now() + 1;
    this.again();
  }
  turn() {
    const now = performance.now();
    if (now < this.at) return void (this.at < Infinity && this.again());
    this.drop();
    this.begin(now);
  }
  /** One has begun, or none is to. */
  drop() {
    clearTimeout(this.timer);
    this.at = Infinity;
  }
}

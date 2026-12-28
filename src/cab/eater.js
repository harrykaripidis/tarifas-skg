// What the driver eats at the wheel, by himself and only when there is nothing else to do: a souvlaki (souvlaki.js), a bougatsa (bougatsa.js). It is the right hand's work, like the freddo.
import { whole } from '../files.js';
import { Loose } from './loose.js';

// What tools/souvlaki.py prints: where each sound begins in the file, and how long it is
const FILE = new URL('./souvlaki.mp3', import.meta.url);
export const SOUNDS = { bite: [[0, 0.7], [0.85, 0.6], [1.6, 0.55]], paper: [[2.3, 1], [3.45, 1]] };
const LOUD = 0.6; // under a passenger who speaks
let file, clip; // for all that is eaten

export const between = ([a, b]) => a + Math.random() * (b - a);

export class Eater extends Loose {
  /** right: the fingers of the right hand, which it shares with the cross and the coffee. */
  constructor(game, view, right) {
    super(game, 1, null, right);
    this.view = view;
  }
  calm() {
    const { car, fares, hud, cabin, street } = this.g;
    return this.fingers.twin.ready && !cabin.rightBusy && !street?.police?.holds && !street?.shows && this.steady(1.2) && this.free()
      && Math.abs(car.steer) < 0.12 && Math.abs(car.lateral) < 1.3 && Math.abs(car.accel) < 3 && !hud.wr && !fares.talk.busy && !fares.asking && !fares.turning;
  }
  /** Fetched when the hand sets off, which leaves it two seconds. If that fails, the next time asks again. */
  fetch() {
    const { ctx } = this.g.sound;
    if (ctx) file ??= whole(FILE).then((b) => b.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((b) => (clip = b)).catch(() => void (file = null));
  }
  sound(of) {
    const { sound } = this.g, A = sound.ctx, S = SOUNDS[of];
    if (!clip || sound.listening) return;
    const s = Object.assign(A.createBufferSource(), { buffer: clip }), last = (this.heard ??= {});
    last[of] = ((last[of] ?? -1) + 1 + Math.floor(Math.random() * (S.length - 1))) % S.length;
    s.connect(new GainNode(A, { gain: LOUD })).connect(sound.out);
    s.start(0, ...S[last[of]]);
  }
  start() {
    this.fetch();
    this.begin();
  }
}

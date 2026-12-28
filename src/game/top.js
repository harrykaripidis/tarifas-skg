// Where a driver stands among those who are at the wheel now: the city says it every few seconds (server/top.ts), the menu shows it (ui/top.js), and whoever gets into the first ten or the first three, or drops out, hears of it in one line.
// It must never be a nuisance. Whoever is right on the edge goes back and forth all evening: so a place is lost only two places further down and after a while, all of it waits for an empty cab, and every time that it speaks up it is quiet for longer.
import { lull } from './follow.js';

const S = 1, MIN = 60;
export const T = {
  up: 4 * S, down: 45 * S, // so long they have to be there, or gone, before it counts
  calm: 2 * S, // with nothing else going on
  shown: 6 * S,
  apart: 10 * MIN, most: 40 * MIN, // from one line to the next, whichever list it is about. It doubles each time, up to this: three in the first hour at the most
  lone: 30 * S, // whoever has just come and is on no list after this long is on none
};
const STEPS = [10, 3], SLACK = 1; // the places that are worth a word, and how many below that do not count as a loss yet
const ENOUGH = [15, 6]; // so many have to be on the list for it: to be among the first ten of eleven is nothing
const STORE = 'tarifas-top'; // has heard where to find all of it
const LISTS = { euros: 'στις εισπράξεις', stars: 'στα αστέρια' };

/** How far up somebody is: 0, 1 among the first ten, 2 among the first three. was: where they were before. */
export const level = (place, was = 0) => (place ? STEPS.filter((n, i) => place <= n + (i < was ? SLACK : 0)).length : 0);
export const words = (up, step, lists) => `${up ? 'Μπήκατε στους' : 'Βγήκατε από τους'} ${STEPS[step]} πρώτους ${lists.map((l) => LISTS[l]).join(' και ')}.`;

export class Top {
  constructor(record, say) {
    Object.assign(this, { record, say, last: null, onChange: null, wait: 0, times: 0, calm: 0 });
    this.lists = Object.keys(LISTS).map((id) => ({ id, at: null, next: 0, held: 0 })); // at: how far up they are, as far as they know. next: and where they seem to be now, for `held` seconds
  }
  /** A shift begins, or somebody comes back to the wheel: where they stand now is no news. */
  begin() {
    for (const l of this.lists) (l.at = null), (l.held = 0);
  }
  /** What the city says: { euros, stars }, each with the first ten [taxi, value], how many there are, and [place, value] of our own. */
  hear({ euros, stars }) {
    this.last = { euros, stars };
    this.onChange?.();
  }
  /** Every frame in which the street is there to be seen. taken: another line stands over it. */
  update(dt, game, taken) {
    const { last, lists } = this;
    if (!last) return;
    if (!this.record.there) return void (this.gone = true);
    if (this.gone) (this.gone = false), this.begin();
    this.wait -= dt;
    const news = lists.filter((l) => this.moves(l, last[l.id], dt));
    this.calm = news.length && this.wait <= 0 && !taken && lull(game) ? this.calm + dt : 0;
    if (this.calm < T.calm) return;
    const [{ up, step }] = news, same = news.filter((l) => l.up === up && l.step === step);
    this.tell(up, step, same);
    if (game.tips) game.tips.wait = Math.max(game.tips.wait, T.shown + T.up); // one thing at a time
  }
  /** Whether there is something to say about one of the lists. */
  moves(l, { me, of }, dt) {
    if (l.at === null) {
      if (me || (l.held += dt) > T.lone) (l.at = level(me?.[0])), (l.held = 0);
      return false;
    }
    const now = level(me?.[0], l.at);
    if (now === l.at) return (l.held = 0), false;
    if (now !== l.next) (l.next = now), (l.held = 0);
    l.up = now > l.at;
    if ((l.held += dt) < (l.up ? T.up : T.down)) return false;
    l.step = l.up ? now - 1 : now;
    if (!me || of < ENOUGH[l.step]) return (l.at = now), (l.held = 0), false; // a new day has begun, or hardly anybody drives: no word about it
    return true;
  }
  tell(up, step, lists) {
    let more = '';
    try {
      if (!localStorage.getItem(STORE)) (more = ' Όλη η κατάταξη είναι στο μενού.'), localStorage.setItem(STORE, '1');
    } catch {}
    this.say(words(up, step, lists.map((l) => l.id)) + more, T.shown);
    this.record.note('top', { up, of: STEPS[step], in: lists.map((l) => l.id).join(' ') });
    for (const l of lists) (l.at = l.next), (l.held = 0);
    this.wait = Math.min(T.most, T.apart * 2 ** this.times++);
    this.calm = 0;
  }
}

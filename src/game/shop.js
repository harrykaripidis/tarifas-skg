// The pages over the street: the menu, and a pass that is bought in the middle of a shift, the same as on the first page. Meanwhile the cab stands and the passenger waits, and afterwards the ride goes on with somebody who hears what one says.
import { CITY } from '#here';
import { career } from '../ui/career.js';
import { codePage } from '../ui/code.js';
import { gives } from '../ui/move.js';
import { mates } from '../ui/mates.js';
import { news } from '../ui/news.js';
import { top } from '../ui/top.js';
import { buy } from '../ui/pay.js';
import { Sheets } from '../ui/sheet.js';
import { SIGNS } from '../cities/signs.js';
import { STAYS, bought, called } from './bought.js';
import { ODD, deeds } from './deeds.js';
import { AWAY, GUESTS, NAMES } from './guests.js';

const HELD = 1e3; // milliseconds on the gas or at full lock before that closes the page: whoever has just been driving still taps the keys, and one tap used to close what they had wanted to read
const GLANCE = 2.5; // seconds: closed sooner than that nobody has read it
const LONG = 10 * 60e3; // milliseconds: for as long as this whoever pays is there, however still. What they do in Stripe's form we do not see

export class Shop {
  /** root: where the pages go, over everything in it. */
  constructor(game, root) {
    this.g = game;
    this.sheets = new Sheets(root, { set inert(on) { for (const e of root.children) if (!e.matches('.sheet, .veil')) e.inert = on; } }, () => this.shut());
  }
  /** Nothing goes on in the cab until the page is closed. */
  hold() {
    let rested = false, since = 0;
    this.by = 'back';
    const card = (this.g.hud.card = {
      holds: true,
      close: () => (this.sheets.e ? this.sheets.back() : this.shut()), // the page may still be on its way
      /** Whoever steps on the gas and stays on it has seen enough, but not of a payment. What was held down when it opened does not count, and on a phone the pedals are under the page: what is left there is a thumb on the wheel. */
      free: (driving) => {
        if (!driving) return void ([rested, since] = [true, 0]);
        if (!rested || this.g.touch || /till|helm/.test(this.sheets.kind)) return; // and where one shows which pedal is the gas, that is pressed too
        since ||= performance.now();
        if (performance.now() - since > HELD) (this.by = 'gas'), card.close();
      },
    });
    return card;
  }
  /** The menu of the game (ui/options.js), out of the button for it. can: what the server says to whoever could have a pass, or nothing. home(): back to the first page. secs(): for how long they have driven, in all. */
  menu(from, { can, home, secs }) {
    this.hold();
    this.opened = null;
    this.quiet(this.g.hud.options.show(this.sheets, from, { can, home, shop: (b) => void this.open([b, 'menu']), news: (b) => this.news(b), unread: this.g.updates.unread, career: (b) => this.career(b, secs), top: this.g.top.last && ((b) => this.top(b)), mates: this.g.licence.state === 'drive' && { open: (b) => this.mates(b), asks: this.g.mates.asks }, move: (b) => this.move(b) }));
  }
  /** What is new in the game, out of the menu. The ride waits for this as well. */
  news(from) {
    const { hud, updates } = this.g, e = news(this.sheets, from, (ids) => updates.read(ids));
    hud.onUse?.('menu news');
    e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
    this.quiet(e);
  }
  /** What they have done so far, out of the menu. */
  career(from, secs) {
    const { hud, fares, record, streets } = this.g, { met } = fares.rare;
    const look = () => {
      const { rank, next, good, level } = fares, has = bought.lasting, { from: here } = level;
      return {
        secs: secs(), rides: fares.done, rating: fares.stars.length ? fares.rating : 0, rank: { el: fares.titled, next, share: next && ((good - here) / (next.fares + good - here)).toFixed(3) },
        guests: { met, left: NAMES.filter((id) => !met.includes(id) && !AWAY.includes(id) && !GUESTS[id].quiet).map((id) => ({ id, at: !GUESTS[id].goes[CITY.id]?.length && `Στην ${SIGNS[Object.keys(GUESTS[id].goes)[0]].is}` })) },
        did: deeds.list, odd: [deeds.odd, ODD.length], cab: { has: has.map(called), left: STAYS.filter((id) => !has.includes(id)).length }, streets: streets.ready && streets.n > 0 && { n: streets.n, of: streets.of, city: SIGNS[CITY.id].is },
      };
    };
    const e = career(this.sheets, from, { look, names: (id) => GUESTS[id].person.name, onMail: () => hud.onUse?.('career mail'), ask: async () => {
      const is = await record.career({ done: fares.done, deeds: !deeds.whole });
      if (is?.did) deeds.join(is.did);
      return is;
    } });
    hud.onUse?.('menu career');
    e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
    this.quiet(e);
  }
  /** The leaderboard, out of the menu. */
  top(from) {
    const { hud, licence, top: is } = this.g, e = top(this.sheets, from, is, () => licence.number);
    hud.onUse?.('menu top');
    e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
    this.quiet(e);
  }
  /** Their friends, out of the menu, and the taxis that they could ask. */
  mates(from) {
    const { hud, licence, mates: is, others, car } = this.g, muted = licence.extra?.muted;
    const e = mates(this.sheets, from, { city: CITY.id, own: licence.number, around: () => is.around(others.near, car, (n) => n !== licence.number && !muted?.has(n)), onUse: (what) => hud.onUse?.(what) });
    hud.onUse?.('menu mates');
    is.read();
    e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
    this.quiet(e);
  }
  /** On to another device, out of the menu. */
  move(from) {
    const { hud } = this.g, e = gives(this.sheets, from, hud.moves, (what) => hud.onUse?.(what));
    hud.onUse?.('menu move');
    e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
    this.quiet(e);
  }
  /** The keyboard is for the page, but not for «Πίσω», which has it on the first page: here the space bar is for the brake, and would press it. */
  quiet(e) {
    e.tabIndex = -1;
    e.style.outline = 'none';
    e.focus({ preventScroll: true });
  }
  /** The page about the pass. at: what they have pressed, which is also what it grows out of. */
  async open([from, at]) {
    const { hud, fares, record, tips } = this.g, { talk } = fares, menu = this.sheets.kind === 'options';
    if ((hud.card && !menu) || !talk.price) return;
    const card = this.hold();
    this.opened = performance.now();
    record.note('shop', { at, ride: !!fares.ride });
    tips?.knows();
    const { sale } = await import('../ui/sale.js').catch(() => ({}));
    if (hud.card !== card) return; // and they have not waited for it
    if (!sale) return menu || (hud.card = null), hud.toast('Δεν άνοιξε. Δοκιμάστε ξανά σε λίγο.');
    sale('talk', from, this.sheets, talk.can, (id) => hud.onUse?.(id), (what, b) => ((this.since = performance.now()), buy(hud, what, b, this.sheets, { on: 'Πίσω στο ταξί', then: () => this.hears(), late: () => this.hears(), renew: true })));
    const { e } = this.sheets, code = Object.assign(document.createElement('button'), { className: 'to', textContent: 'Έχω κωδικό' });
    code.onclick = () => this.code(code);
    e.querySelector('footer .small').before(code);
    this.quiet(e);
  }
  /** Somebody gave them one, or they have paid on another device. */
  code(from) {
    const { hud, record } = this.g;
    record.use('sale code');
    codePage(this.sheets, from, async (text) => {
      const wrong = await hud.onCode(text, true);
      if (!wrong) (this.by = 'code'), void this.hears();
      return wrong;
    });
  }
  /** They have a pass now: time for the microphone. */
  hears() {
    const { sound, fares } = this.g;
    sound.start(); // Apple Pay may have silenced it
    return fares.talk.asks(fares.ride ? 'Ο πελάτης σάς ακούει. Πείτε του κάτι.' : 'Ο επόμενος πελάτης θα σας ακούει.');
  }
  shut() {
    const { hud, record, touch } = this.g, read = hud.card && this.opened !== null, secs = Math.round((performance.now() - this.opened) / 100) / 10;
    if (read) record.note('shop', { shut: this.by, secs });
    if (read && touch && secs <= GLANCE) hud.glances = (hud.glances || 0) + 1; // what they wanted was to talk, not to read it again
    hud.card = null;
    document.activeElement?.blur(); // the next press of the space bar is for the passenger, not for a button
  }
  /** Whether somebody is at the till. */
  get paying() {
    return !!this.sheets.e && this.sheets.kind === 'till' && performance.now() - this.since < LONG;
  }
}

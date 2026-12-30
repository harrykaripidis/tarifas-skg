// The menu of the game. In the street one button opens it, and Esc, and the cab stands meanwhile. On the first page it is behind «Ρυθμίσεις», with less in it.
// Whatever one sets once and then forgets belongs here and not over the street: there stands only what one needs while driving.
import { CITY } from '#here';
import { hand } from '../cab/gears.js';
import { twins } from '../cities/signs.js';
import { PRICES } from '../game/bought.js';
import { driver } from '../game/driver.js';
import { habit } from '../game/habit.js';
import { label as keyLabel, subscribe } from '../game/hotkeys.js';
import { here } from '../game/room.js';
import { steering } from '../game/steering.js';
import { cap, el, keyList } from './bits.js';
import { driving } from './driving.js';
import { keysPage, keysView } from './hotkeys.js';
import { padKeysPage } from './padkeys.js';
import { knob } from './knob.js';
import { other } from './other.js';
import { plainOne, ticket } from './pay.js';
import { DOES, TOUCH } from './touch.js';
import { CLUTCH, HOW, wheel } from './wheel.js';
import { CAN, turn, whole } from './whole.js';

const BEAT = 500; // milliseconds between two looks at what may have changed: the pictures a second, or a switch that has a key as well
const AGAIN = 30_000; // the same between two questions how many drive

/** Something that is on or off. key: does the same; act: the action of hotkeys.js that does, as it is now. now(): whether it is on. */
function toggle({ name, key, act, now, turn }, tell) {
  const text = act ? keyLabel(act, { primary: true }) : key;
  const label = act ? (text && text !== '—' ? text : '') : key;
  const b = el('button', 'switch', `<span>${name}${act || label ? ` <kbd class="for-keys"${act && !label ? ' hidden' : ''}>${label}</kbd>` : ''}</span><i></i>`);
  if (act) b.dataset.act = act;
  b.setAttribute('role', 'switch');
  b.tell = () => b.setAttribute('aria-checked', !!now());
  b.onclick = () => (turn(), tell());
  return b;
}
/** How loud something is. With − and +, because a controller only goes from button to button (pad.js). there(): whether there is anything to hear. */
function loudness({ name, key, least, most, there, now, set }, tell) {
  const e = el('div', 'loudness', `<span>${name}${key ? ` <kbd class="for-keys">${key}</kbd>` : ''}</span>`), to = (v) => (set(Math.min(most, Math.max(least, v))), tell()), bars = knob({ name, least, most, scrolls: true, set: to });
  const [less, more] = [['−', -1, 'Πιο σιγά'], ['+', 1, 'Πιο δυνατά']].map(([sign, by, says]) => {
    const b = el('button', '', sign);
    b.ariaLabel = `${name}: ${says}`;
    b.onclick = () => to(now() + by);
    return b;
  });
  e.append(less, bars, more);
  e.tell = () => ((e.hidden = !there()), bars.tell(now()));
  return e;
}
/** A line that leads to a page of its own: open(from). key: does the same. */
function leads(name, open, key) {
  const b = el('button', 'switch', `<span>${name}${key ? ` <kbd class="for-keys">${key}</kbd>` : ''}</span><svg viewBox="0 0 10 16" aria-hidden="true"><path d="M1.5 1.5 8 8l-6.5 6.5"/></svg>`);
  b.onclick = () => open(b);
  return b;
}
/** Who is at the wheel. Greek has a word for each of them, and the hands are others (game/driver.js). */
function who(hud) {
  const e = el('div', 'who', '<h3>Οδηγεί</h3><div class="chips" role="group" aria-label="Οδηγεί"><button>Ταξιτζής</button><button>Ταξιτζού</button></div>'), both = e.querySelectorAll('button');
  const tell = () => both.forEach((b, i) => b.setAttribute('aria-pressed', driver.woman === !!i));
  both.forEach((b, i) => (b.onclick = () => {
    if (driver.woman === !!i) return;
    driver.woman = !!i;
    tell();
    hud.onDriver?.(driver.woman);
  }));
  tell();
  return e;
}

/** How sharply the cab turns (game/steering.js). */
function steers() {
  const e = el('div', 'who', '<h3>Τιμόνι</h3><div class="chips" role="group" aria-label="Τιμόνι"><button>Κανονικό</button><button>Απαλό</button><button>Πολύ απαλό</button></div>'), all = e.querySelectorAll('button');
  const tell = () => all.forEach((b, i) => b.setAttribute('aria-pressed', steering.soft === i));
  all.forEach((b, i) => (b.onclick = () => ((steering.soft = i), tell())));
  tell();
  return e;
}

/** Whether they change gears by hand (cab/gears.js), with a line that says how, as soon as it is on. */
function gears(hud, tell) {
  const e = el('div', 'gears-part'), b = toggle({ name: 'Χειροκίνητες ταχύτητες', act: 'gears', now: () => hand.on, turn: () => hud.onGears?.((hand.on = !hand.on)) }, tell), how = el('div', '', HOW()), was = b.tell;
  const c = toggle({ name: 'Με συμπλέκτη', act: 'clutch', now: () => hand.clutch, turn: () => ((hand.clutch = !hand.clutch), hud.onGears?.(hand.on)) }, tell), says = el('p', 'gearing'), { pad } = hud, tells = c.tell;
  b.tell = () => {
    was(), tells();
    how.hidden = !hand.on;
    c.hidden = !hand.on || !(pad?.helm || pad?.knows('clutch')); // for steering wheels, or whoever has shown us a pedal for it
    says.hidden = c.hidden || !hand.clutch;
    const text = says.hidden ? '' : CLUTCH(pad.knows('clutch'));
    if (says.textContent !== text) says.textContent = text;
  };
  e.append(b, how, c, says);
  return [e, b];
}

export class Options {
  constructor(hud) {
    this.hud = hud;
  }
  /** What the game can switch while one drives, as for toggle() or loudness() (main.js). */
  switches() {
    return [];
  }
  /** The switches and the rest of what one sets, in three parts. Each: { name, says: what is in it, in a few words, parts(tell): what stands on it, each with tell() if it changes }. */
  groups(sheets, street, keys = (b) => this.keys(sheets, b, street)) {
    const { hud } = this, made = (list, tell) => list.filter(Boolean).map((s) => (s.set ? loudness : toggle)(s, tell));
    const full = CAN && { name: 'Πλήρης οθόνη', act: 'fullscreen', now: whole, turn: () => (hud.onUse?.('full screen'), void turn()) };
    const smoking = { name: 'Αυτόματο άναμμα τσιγάρου', act: 'autoSmoke', now: () => habit.on, turn: () => (habit.on = !habit.on) };
    return {
      sound: { name: 'Ήχος', says: 'Φωνές, ραδιόφωνο, ασύρματος', parts: (tell) => made(this.switches(), tell) },
      picture: { name: 'Εικόνα', says: CAN ? 'Γραφικά, πλήρης οθόνη' : 'Γραφικά', parts: (tell) => {
        const e = hud.graphics.part(!!street, () => sheets.back(true));
        e.tell = () => hud.graphics.tell(e);
        return [e, ...made([full], tell)];
      } },
      cab: { name: 'Ταξί και οδηγός', says: 'Τιμόνι, ταχύτητες, τσιγάρο, ποιος οδηγεί', parts: (tell) => {
        const [shift, by] = gears(hud, tell), { pad } = hud;
        shift.tell = () => by.tell();
        return [who(hud), steers(), shift, ...made([smoking], tell), ...(pad?.any ? [leads('Κουμπιά και πεντάλ της τιμονιέρας', (b) => this.wheel(sheets, b, pad, street))] : []), leads('Πλήκτρα χειριστηρίου', (b) => this.padkeys(sheets, b, pad, street)), ...(!TOUCH ? [leads('Πλήκτρα πληκτρολογίου', keys)] : [])];
      } },
    };
  }
  /** sheets: where it opens (sheet.js), out of the button `from`. street: what there is only at the wheel (game/shop.js), or nothing on the first page: can: what the server says to whoever could have a pass, shop(from): the page about it, map(): opens it, career(from): what they have done so far, rides: how many, news(from): what is new, unread: and they have not read it, top(from): the leaderboard, once the city has said who is on it, place: theirs by what they have taken, home(): back to the first page. mates: { open(from), asks: how many wait for an answer, here: how many friends drive }.
      In the street it is a page with the ways to everything, and what one sets is a page further on, in the same sheet. On the first page of the game there is so little of it that it stands in one list. */
  show(sheets, from, street, move = street?.move, mates = street?.mates) {
    const e = sheets.show('options', from, '<div class="page"></div>'), page = e.querySelector('.page'), back = e.querySelector('.back').lastChild;
    let all = [], cleanup = null, current = null;
    const relabel = () => {
      page.querySelectorAll('.switch[data-act]').forEach((b) => {
        const k = b.querySelector('kbd');
        if (!k) return;
        const label = keyLabel(b.dataset.act, { primary: true });
        const none = !label || label === '—';
        k.hidden = none;
        k.textContent = none ? '' : label;
      });
      page.querySelectorAll('kbd[data-key]').forEach((k) => (k.textContent = keyLabel(k.dataset.key, { primary: true })));
    };
    const tell = () => (relabel(), all.forEach((b) => b.tell?.()));
    const put = (name, parts, to, up = null) => {
      cleanup?.();
      cleanup = null;
      page.className = 'page';
      page.replaceChildren(el('h2', '', name), ...parts);
      page.scrollTop = 0;
      e.setAttribute('aria-label', name);
      if (street) back.textContent = to;
      all = parts;
      sheets.up = up;
      tell();
    };
    /** The page where one changes the keys, in the same sheet, with the way back to the page it came from. */
    const showKeys = () => {
      const was = current;
      cleanup?.();
      cleanup = null;
      page.className = 'page';
      all = [];
      cleanup = keysView(page);
      page.scrollTop = 0;
      e.setAttribute('aria-label', 'Πλήκτρα πληκτρολογίου');
      sheets.up = () => (was(), e.focus({ preventScroll: true }));
      e.tabIndex = -1, (e.style.outline = 'none'), e.focus({ preventScroll: true });
    };
    const groups = this.groups(sheets, street, () => showKeys());
    if (street) {
      const front = () => {
        put('Μενού', this.front(street, move, mates, groups, within), 'Πίσω στο ταξί', null);
        current = front;
      };
      const within = ({ name, parts }) => {
        const open = () => {
          put(name, parts(tell), 'Πίσω στο μενού', () => (front(), e.focus({ preventScroll: true })));
          current = open;
        };
        open();
        e.focus({ preventScroll: true }); // what they have pressed is gone. As in game/shop.js: the space bar is not for «Πίσω»
      };
      front();
    } else {
      const settings = () => {
        put('Ρυθμίσεις', [...groups.picture.parts(tell), ...groups.cab.parts(tell), ...(mates ? [this.friends(mates)] : []), leads('Συνέχεια σε άλλη συσκευή', move)], undefined, null);
        current = settings;
      };
      settings();
    }
    this.tell = tell; // for a key that changes something meanwhile
    const offKeys = subscribe(() => (page.isConnected ? relabel() : offKeys()));
    const ask = async () => {
      if (document.hidden) return;
      const get = (what) => fetch('/live/' + what).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      const [crowd, free] = await Promise.all([get('driving'), twins(CITY.id).length > 1 ? get('free') : null]);
      this.crowd = crowd ?? this.crowd, this.free = free ?? this.free;
    };
    if (street) ask();
    const beat = setInterval(tell, BEAT), again = street && setInterval(ask, AGAIN), stop = new AbortController();
    document.addEventListener('fullscreenchange', tell, { signal: stop.signal });
    sheets.gone = () => (clearInterval(beat), clearInterval(again), stop.abort(), offKeys(), cleanup?.(), (cleanup = null), (this.tell = null));
    return e;
  }
  /** Which pedal and which button is which, for whoever has a steering wheel, or wants something else on a controller. */
  wheel(sheets, from, pad, street) {
    const e = wheel(sheets, from, pad, (is) => this.hud.onWheel?.(is));
    if (street) e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
    e.tabIndex = -1, (e.style.outline = 'none'), e.focus({ preventScroll: true }); // as in game/shop.js: the space bar is not for «Πίσω»
  }
  /** Which button of a standard controller (Xbox, DualShock, DualSense...) does what. */
  padkeys(sheets, from, pad, street) {
    const e = padKeysPage(sheets, from, pad);
    if (street) e.querySelector('.back').lastChild.textContent = 'Πίσω στο ταξί';
    e.tabIndex = -1, (e.style.outline = 'none'), e.focus({ preventScroll: true });
  }
  /** What each key of the keyboard does, and where one changes them. */
  keys(sheets, from, street) {
    const e = keysPage(sheets, from, { street });
    e.tabIndex = -1, (e.style.outline = 'none'), e.focus({ preventScroll: true }); // as above
  }
  friends({ asks, open }) {
    return leads(`Φίλοι${asks ? ` <b>${asks}</b>` : ''}`, open);
  }
  /** The menu itself: four large buttons for where one goes most, and a line for each of the others. within(group): opens a page within this one. */
  front({ can, shop, home, map, career, rides, top, place, news, unread, history, pass, over }, move, mates, groups, within) {
    const tiles = el('div', 'tiles'), ends = el('div', 'ends'), tile = (name, says, open, more = '') => {
      const b = el('button', 'tile', `<strong>${name}${more}</strong><small>${says}</small>`);
      b.onclick = () => open(b);
      tiles.append(b);
    };
    tile('Χάρτης', 'Δρόμοι και πιάτσες', map, ` <kbd class="for-keys" data-key="map">${keyLabel('map', { primary: true })}</kbd>`);
    if (mates) tile('Φίλοι', mates.asks ? (mates.asks === 1 ? 'Ένα αίτημα' : `${mates.asks} αιτήματα`) : mates.here ? (mates.here === 1 ? 'Ένας οδηγεί εδώ τώρα' : `${mates.here} οδηγούν εδώ τώρα`) : 'Ποιοι οδηγούν τώρα', mates.open, mates.asks ? ` <b>${mates.asks}</b>` : '');
    if (career) tile('Η καριέρα σας', rides ? (rides === 1 ? 'Μία κούρσα' : `${rides.toLocaleString('el-GR')} κούρσες`) : 'Κούρσες, επιβάτες, δρόμοι', career);
    if (top) tile('Κατάταξη', place ? `${place}ος στις εισπράξεις` : 'Εισπράξεις και αστέρια', top);
    const link = (name, open) => { const b = el('button', 'home', name); b.onclick = () => open(b); ends.append(b); };
    link('Συνέχεια σε άλλη συσκευή', move);
    link('Αρχική σελίδα', home);
    const to = (group) => leads(`${group.name}<small>${group.says}</small>`, () => within(group)), parts = [tiles, ...(over && twins(CITY.id).length > 1 ? [other({ here: here(), free: () => this.free, pass, go: over }, leads, within)] : []), leads(`Τα νέα${unread ? ' <b>Νέο</b>' : ''}`, news), ...(history ? [leads('Ιστορικό πελατών', history)] : []), to({ name: 'Πώς παίζεται', says: 'Κουμπιά, κινητό, ραδιόφωνο, χάρτης, GPS, βενζίνη', parts: () => this.how(can) }), el('h3', 'over', 'Ρυθμίσεις'), ...Object.values(groups).map(to)];
    if (can) {
      const offer = el('div', 'tickets one', ticket(plainOne(can)));
      offer.firstChild.onclick = () => shop(offer.firstChild);
      parts.push(offer);
    }
    const crowd = el('p', 'crowd');
    let said;
    crowd.tell = () => {
      const says = driving(this.crowd);
      if (says !== said) crowd.innerHTML = (said = says) && `Οδηγούν: ${says}`;
    };
    return [...parts, ends, el('p', 'small', 'Στην αρχική σελίδα η βάρδια, τα λεφτά και τα αστέρια σας μένουν. Αν αργήσετε, ίσως βρείτε ουρά.'), crowd];
  }
  /** What it is all about, what every key and button does, and what drivers ask each other on the wireless. can: as in show(), for whoever has no pass and so cannot speak with passengers yet. */
  how(can) {
    const keys = keyList(), thumbs = el('ul', 'thumbs', DOES.map(([icon, does]) => `<li>${icon}${does}</li>`).join(''));
    keys.classList.add('whole');
    return [el('p', 'gist', `Ο πελάτης λέει πού πάει, τον δρόμο τον βρίσκετε εσείς. Γρήγορα και χωρίς τρακαρίσματα το τιπ μεγαλώνει. ${can ? 'Με πάσο του μιλάτε κιόλας: όσο' : 'Μιλήστε του: όσο'} πιο τρελή η ιστορία, τόσο περισσότερα πληρώνει.`), keys, thumbs, el('div', 'asked', `<h3>Ραδιόφωνο</h3><p><span class="for-keys">Με το <kbd data-key="radioNext">${keyLabel('radioNext', { primary: true })}</kbd> ανοίγει και αλλάζει σταθμό, με το <kbd data-key="radioOff">${keyLabel('radioOff', { primary: true })}</kbd> κλείνει.</span><span class="for-pad">Πατήστε το ${cap('l3')} και ανοίγει ή αλλάζει σταθμό.</span><span class="for-touch">Με το κουμπί του ανοίγει και αλλάζει σταθμό.</span> Ανοίγει και κλείνει και από το μενού, στον «Ήχο».</p>
      <h3>Χάρτης</h3><p>Ανοίγει από το μενού<span class="for-keys"> ή με το <kbd data-key="map">${keyLabel('map', { primary: true })}</kbd></span><span class="for-pad"> ή με το ${cap('view')}</span><span class="for-touch"> ή από το κουμπί του</span>. Χωρίς GPS δείχνει μόνο περίπου πού είστε.</p>
      <h3>GPS</h3><p>Το πουλάνε τα γκαράζ, και πότε πότε κάποιος επιβάτης, ${PRICES.gps} €. Το αγοράζετε μία φορά και μένει στο ταξί, όχι μόνο για μία κούρσα. <span class="for-keys">Με το <kbd data-key="gps">${keyLabel('gps', { primary: true })}</kbd> σβήνει και ανοίγει.</span><span class="for-pad">Κρατήστε το ${cap('r3')} και σβήνει ή ανοίγει.</span><span class="for-touch">Πατήστε το και σβήνει ή ανοίγει.</span></p>
      <h3>Βενζίνη</h3><p>Είναι η μπάρα δίπλα στη μικρή αντλία, στο καντράν. Όταν πέσει χαμηλά γίνεται πορτοκαλί και σας λέμε πού είναι το πιο κοντινό βενζινάδικο. Σταματήστε δίπλα στις αντλίες και έρχεται ο βενζινάς.</p>
      <h3>Κινητό</h3><p><span class="for-keys">Ανοίγει με το <kbd data-key="phone">${keyLabel('phone', { primary: true })}</kbd> ή από το κουμπί του.</span><span class="for-touch">Ανοίγει από το κουμπί του.</span><span class="for-pad">Ανοίγει από το κουμπί του στην οθόνη.</span> Μέσα έχει το «Ταξιλόγιο» με το ιστορικό πελατών, το «ThessTarifas» με λίστα αιτημάτων πελατών κοντά σας — τους δείχνει στον χάρτη και μπορείτε να τους αποδεχτείτε ή να τους απορρίψετε — και το «Ταρίφα» για μονή ή διπλή ταρίφα. Προσοχή: αν βάλετε διπλή ταρίφα μέρα, ο επιβάτης μπορεί να το καταλάβει, να κατέβει και να σας βάλει ένα αστέρι.</p>`)];
  }
}

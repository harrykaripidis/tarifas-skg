// Small things that the menu and the rest of the page share.
import { label as keyLabel, subscribe } from '../game/hotkeys.js';
export const el = (tag, cls, html = '') => {
  const e = document.createElement(tag);
  e.className = cls;
  e.innerHTML = html;
  return e;
};
export const FONT = 'Commissioner, "Helvetica Neue", Arial, sans-serif'; // --text of style.css, for what is drawn
export const GAME = '"Game euro", '; // before any other font: the ordinary € of the game's own money (--game of style.css)
export const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
export const bare = (to) => to.replace(/^(στ[ηο]ν?|στους|στις|στα) /, ''); // a place without its article
/** Money of the game. Where it stands has the font of --game or GAME. Real money is euros() in pay.js. */
export const euro = (v) => v.toFixed(2).replace('.', ',') + ' €';
export const CREST = '<svg class="crest" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.2"/><path d="M2.5 10.5h7.4M14.1 10.5h7.4M12 14.4v7.4"/></svg>'; // our own: a steering wheel

/** What everybody needs on the first evening, as they come: the page /odigos reads these, and the keys as somebody has changed them come from hotkeys.js (keyList below). */
export const KEYS = [['W A S D', 'Οδήγηση'], ['Shift', 'Χειρόφρενο, μένει όταν στέκεστε'], ['Κλικ', 'Κοιτάτε γύρω'], ['H', 'Κόρνα'], ['Space', 'Μιλάτε'], ['T', 'Βέλος, με μισή κούρσα'], ['R', 'Ξανά η διεύθυνση'], ['M', 'Χάρτης'], ['N', 'Ραδιόφωνο, άλλος σταθμός']];
/** And the others, behind a button. Whatever has its key written on it where it stands is in neither: what one answers a passenger, the receipt, the wireless, and what the menu switches (options.js). */
export const MORE = [['Q E', 'Ματιά στο πλάι'], ['B', 'Ματιά πίσω'], ['Z X', 'Φλας, μαζί αλάρμ'], ['V', 'Παράθυρο, ανοίγει και κλείνει'], ['F', 'Τσιγάρο, και το πετάτε'], ['J', 'Φρέντο, μια γουλιά'], ['Y', 'Κατεβάζετε τον πελάτη'], ['5', 'Μούντζα'], ['+ − 0', 'Ένταση του ραδιοφώνου, και κλείνει'], ['G', 'Σβήνει και ανοίγει το GPS'], [', .', 'Ταχύτητα κάτω, πάνω']];
/** The same rows for keyList(), by the actions of hotkeys.js (or a fixed key), so that what was changed shows: ids in the order that the keys are read, as W A S D. */
const ROWS = [
  { ids: ['gas', 'left', 'brake', 'right'], text: 'Οδήγηση' },
  { ids: ['handbrake'], text: 'Χειρόφρενο, μένει όταν στέκεστε' },
  { fixed: 'Κλικ', text: 'Κοιτάτε γύρω' },
  { ids: ['horn'], text: 'Κόρνα' },
  { ids: ['talk'], text: 'Μιλάτε', talk: true },
  { ids: ['arrow'], text: 'Βέλος, με μισή κούρσα' },
  { ids: ['repeat'], text: 'Ξανά η διεύθυνση' },
  { ids: ['map'], text: 'Χάρτης' },
  { ids: ['radioNext'], text: 'Ραδιόφωνο, άλλος σταθμός' },
  { ids: ['lookLeft', 'lookRight'], text: 'Ματιά στο πλάι', rest: true },
  { ids: ['lookBack'], text: 'Ματιά πίσω', rest: true },
  { ids: ['indicatorLeft', 'indicatorRight'], text: 'Φλας, μαζί αλάρμ', rest: true },
  { ids: ['window'], text: 'Παράθυρο, ανοίγει και κλείνει', rest: true },
  { ids: ['smoke'], text: 'Τσιγάρο, και το πετάτε', rest: true },
  { ids: ['coffee'], text: 'Φρέντο, μια γουλιά', rest: true },
  { ids: ['kick'], text: 'Κατεβάζετε τον πελάτη', rest: true },
  { ids: ['moutza'], text: 'Μούντζα', rest: true },
  { ids: ['radioOff'], before: '+ −', text: 'Ένταση του ραδιοφώνου, και κλείνει', rest: true },
  { ids: ['gps'], text: 'Σβήνει και ανοίγει το GPS', rest: true, gps: true },
  { ids: ['way'], text: 'Πού είναι γκαράζ', rest: true },
  { ids: ['gearDown', 'gearUp'], text: 'Ταχύτητα κάτω, πάνω', rest: true, gears: true },
  { ids: ['airTalk'], text: 'Ασύρματος: μιλάτε στους άλλους', rest: true },
  { ids: ['airToggle'], text: 'Ασύρματος: ανοίγει και κλείνει', rest: true },
  { ids: ['answer1', 'answer2'], text: 'Απαντάτε στον πελάτη', rest: true },
  { ids: ['voices'], text: 'Φωνές πελατών, ανοίγουν και κλείνουν', rest: true },
  { ids: ['send'], text: 'Στέλνετε την απόδειξη', rest: true },
  { ids: ['visit'], text: 'Αγγελία ή νέα', rest: true },
  { ids: ['phone'], text: 'Κινητό', rest: true },
  { ids: ['fullscreen'], text: 'Πλήρης οθόνη', rest: true },
];
const rowKeys = (row) => row.fixed ?? [row.before, ...row.ids.map((id) => keyLabel(id, { primary: true })), row.after].filter(Boolean).join(' ');
/** The same on a controller, by the names of src/ui/pad.js. */
export const BUTTONS = [['rt', 'Γκάζι'], ['lt', 'Φρένο και όπισθεν'], ['ls', 'Τιμόνι, ο αριστερός μοχλός'], ['rs', 'Κοιτάτε γύρω, ο δεξιός μοχλός'], ['rb', 'Χειρόφρενο, μένει όταν στέκεστε'], ['x', 'Κόρνα'], ['lb', 'Μιλάτε'], ['up', 'Βέλος, με μισή κούρσα'], ['down', 'Ξανά η διεύθυνση'], ['view', 'Χάρτης'], ['l3', 'Ραδιόφωνο, πατάτε τον αριστερό μοχλό']];
export const MORE_BUTTONS = [['down', 'Κατεβάζετε τον πελάτη, το κρατάτε πατημένο'], ['left right', 'Φλας, αλάρμ αν το κρατήσετε'], ['l3', 'Τσιγάρο, κρατάτε τον αριστερό μοχλό πατημένο'], ['r3', 'Μούντζα, πατάτε τον δεξιό μοχλό'], ['r3', 'Σβήνει και ανοίγει το GPS, τον κρατάτε πατημένο'], ['gd gu', 'Ταχύτητα κάτω, πάνω']];
/** A key on the page. pad: the button of a controller that does the same. Its name stands there instead while somebody drives with one: see .cap in style.css. */
export const cap = (pad, key = '') => `<kbd class="cap" style="--cap: var(--pad-${pad})">${key}</kbd>`;
/** Lines that are not for everybody, see style.css. The keys that are not on the list itself are marked by their row in ROWS. */
const only = (a, b) => (a === 'lb' ? 'with-talk' : b.includes('GPS') ? 'with-gps' : b.startsWith('Ταχύτητα') ? 'with-gears' : '');
const lines = (list, drawn, rest = '') => list.map(([a, b]) => `<span class="${only(a, b)}${rest}">${drawn(a)}${b}</span>`).join('');
const button = (a) => `<i>${a.split(' ').map((id) => cap(id)).join('')}</i>`;
/** The keys, or the buttons of a controller for whoever drives with one. With thumbs there is nothing of it: what one can do there is on the screen. */
export function keyList() {
  const rows = [];
  const line = (row) => {
    const cls = [row.talk ? 'with-talk' : row.gps ? 'with-gps' : row.gears ? 'with-gears' : '', row.rest ? 'rest' : ''].filter(Boolean).join(' ');
    return `<span${cls ? ` class="${cls}"` : ''} data-row="${rows.push(row) - 1}"><kbd>${rowKeys(row)}</kbd>${row.text}</span>`;
  };
  const e = el('section', 'all', `<div class="for-keys">${ROWS.map(line).join('')}</div><div class="for-pad">${lines(BUTTONS, button)}${lines(MORE_BUTTONS, button, ' rest')}</div>
    <button><span class="for-keys">Όλα τα πλήκτρα</span><span class="for-pad">Όλα τα κουμπιά</span></button>`);
  e.lastElementChild.onclick = () => e.classList.add('whole');
  const kbds = e.querySelectorAll('.for-keys [data-row] kbd'), refresh = () => kbds.forEach((k, i) => (k.textContent = rowKeys(rows[i])));
  const off = subscribe(() => (e.isConnected ? refresh() : off())); // follows somebody changing them in the menu, and stops once gone
  return e;
}

export const SIDES = ['μπροστά', 'δεξιά', 'πίσω', 'αριστερά'];
/** Which of SIDES an angle is on, from straight ahead to the right. was: the one said last. It stays until the angle is well past its edge, or the word would flicker there. */
export function sideOf(angle, was) {
  const turn = (a) => Math.atan2(Math.sin(a), Math.cos(a)); // from -PI to PI
  if (was !== undefined && Math.abs(turn(angle - (was * Math.PI) / 2)) < Math.PI / 4 + 0.1) return was;
  return (Math.round(turn(angle) / (Math.PI / 2)) + 4) % 4;
}

const STEP = 2000; // metres
/** The middle of the part of the city that a cab is in: its heart (CITY.heart), or a square of two kilometres. Never the cab itself: where exactly they are is for the driver to find out. */
export function partOf({ x, z }, { round, ...heart }) {
  if (Math.max(Math.abs(x - heart.x), Math.abs(z - heart.z)) < round) return heart;
  return { x: Math.round(x / STEP) * STEP, z: Math.round(z / STEP) * STEP };
}

const ROUGH = 500; // metres, from its middle to its edge
/** A circle that a cab is somewhere in, for a map that does not know where exactly. Never near its middle, and otherwise anywhere. was: the last one. It stays until they have driven out of it: a circle that came along would show the way they go. */
export function around({ x, z }, was, chance = Math.random) {
  if (was && Math.hypot(x - was.x, z - was.z) < was.r) return was;
  const turn = chance() * 2 * Math.PI, off = ROUGH * Math.sqrt(0.1 + 0.65 * chance());
  return { x: x + Math.cos(turn) * off, z: z + Math.sin(turn) * off, r: ROUGH };
}
/** What a button does, by whatever it is pressed. A second finger makes no click: with a thumb on the wheel or the gas these did nothing at all until 29 Dec 2026, the arrow for the lost among them. */
export const presses = (b, does) => {
  b.onclick = () => (b.blur(), does());
  b.onpointerup = (e) => e.isPrimary || does();
};

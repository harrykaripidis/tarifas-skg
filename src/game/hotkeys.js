// The keys of the keyboard: what each one does, which the driver has changed, and which stay the game's own.
// Only what was changed is kept in the browser: { v: 1, set: { action: [codes...] } }. A missing action is its defaults; [] is unbound.
export const STORE = 'tarifas-keys';

/** The groups of the page where one changes them, in order. */
export const GROUPS = ['Οδήγηση', 'Ματιές', 'Ραδιόφωνο', 'Ταξί', 'Άλλα'];

/** Every action a key can do. keys: what does it as it comes. */
export const ACTIONS = [
  { id: 'gas', group: 'Οδήγηση', name: 'Γκάζι', keys: ['KeyW', 'ArrowUp'] },
  { id: 'brake', group: 'Οδήγηση', name: 'Φρένο', keys: ['KeyS', 'ArrowDown'] },
  { id: 'left', group: 'Οδήγηση', name: 'Αριστερά', keys: ['KeyA', 'ArrowLeft'] },
  { id: 'right', group: 'Οδήγηση', name: 'Δεξιά', keys: ['KeyD', 'ArrowRight'] },
  { id: 'handbrake', group: 'Οδήγηση', name: 'Χειρόφρενο', keys: ['ShiftLeft', 'ShiftRight'] },
  { id: 'horn', group: 'Οδήγηση', name: 'Κόρνα', keys: ['KeyH'] },
  { id: 'gearDown', group: 'Οδήγηση', name: 'Ταχύτητα κάτω', keys: ['Comma'] },
  { id: 'gearUp', group: 'Οδήγηση', name: 'Ταχύτητα πάνω', keys: ['Period'] },
  { id: 'gears', group: 'Οδήγηση', name: 'Χειροκίνητες ταχύτητες', keys: [] },
  { id: 'clutch', group: 'Οδήγηση', name: 'Συμπλέκτης', keys: [] },
  { id: 'lookLeft', group: 'Ματιές', name: 'Ματιά αριστερά', keys: ['KeyQ'] },
  { id: 'lookRight', group: 'Ματιές', name: 'Ματιά δεξιά', keys: ['KeyE'] },
  { id: 'lookBack', group: 'Ματιές', name: 'Ματιά πίσω', keys: ['KeyB'] },
  { id: 'indicatorLeft', group: 'Ματιές', name: 'Φλας αριστερά', keys: ['KeyZ'] },
  { id: 'indicatorRight', group: 'Ματιές', name: 'Φλας δεξιά', keys: ['KeyX'] },
  { id: 'map', group: 'Ματιές', name: 'Χάρτης', keys: ['KeyM'] },
  { id: 'radioNext', group: 'Ραδιόφωνο', name: 'Άλλος σταθμός', keys: ['KeyN'] },
  { id: 'radioOff', group: 'Ραδιόφωνο', name: 'Κλείσιμο ραδιοφώνου', keys: ['Digit0', 'Numpad0'] },
  { id: 'airTalk', group: 'Ραδιόφωνο', name: 'Ασύρματος: μιλάτε', keys: ['KeyC'] },
  { id: 'airToggle', group: 'Ραδιόφωνο', name: 'Ασύρματος: ανοίγει και κλείνει', keys: ['KeyL'] },
  { id: 'radioToggle', group: 'Ραδιόφωνο', name: 'Ραδιόφωνο: ανοίγει και κλείνει', keys: [] },
  { id: 'talk', group: 'Ταξί', name: 'Μιλάτε στον πελάτη', keys: ['Space'] },
  { id: 'repeat', group: 'Ταξί', name: 'Ξανά η διεύθυνση', keys: ['KeyR'] },
  { id: 'arrow', group: 'Ταξί', name: 'Βέλος προς τα εκεί', keys: ['KeyT'] },
  { id: 'answer1', group: 'Ταξί', name: 'Απάντηση 1', keys: ['Digit1', 'Numpad1'] },
  { id: 'answer2', group: 'Ταξί', name: 'Απάντηση 2', keys: ['Digit2', 'Numpad2'] },
  { id: 'kick', group: 'Ταξί', name: 'Κατεβάζετε τον πελάτη', keys: ['KeyY'] },
  { id: 'send', group: 'Ταξί', name: 'Στέλνετε την απόδειξη', keys: ['KeyP'] },
  { id: 'visit', group: 'Ταξί', name: 'Αγγελία ή νέα', keys: ['KeyO'] },
  { id: 'way', group: 'Ταξί', name: 'Πού είναι γκαράζ', keys: ['Digit4', 'Numpad4'] },
  { id: 'voices', group: 'Ταξί', name: 'Φωνές πελατών', keys: ['KeyK'] },
  { id: 'window', group: 'Άλλα', name: 'Παράθυρο', keys: ['KeyV'] },
  { id: 'smoke', group: 'Άλλα', name: 'Τσιγάρο', keys: ['KeyF'] },
  { id: 'coffee', group: 'Άλλα', name: 'Φρέντο', keys: ['KeyJ'] },
  { id: 'moutza', group: 'Άλλα', name: 'Μούντζα', keys: ['Digit5', 'Numpad5'] },
  { id: 'gps', group: 'Άλλα', name: 'GPS', keys: ['KeyG'] },
  { id: 'phone', group: 'Άλλα', name: 'Κινητό', keys: ['KeyI'] },
  { id: 'lights', group: 'Άλλα', name: 'Φωτάκια: ανοίγουν και κλείνουν', keys: [] },
  { id: 'autoSmoke', group: 'Άλλα', name: 'Αυτόματο άναμμα τσιγάρου', keys: [] },
  { id: 'fullscreen', group: 'Άλλα', name: 'Πλήρης οθόνη', keys: ['KeyU'] },
];

const BY_ID = new Map(ACTIONS.map((a) => [a.id, a]));

/** The keys as they come, by action. */
export const DEFAULTS = Object.freeze(Object.fromEntries(ACTIONS.map((a) => [a.id, Object.freeze([...a.keys])])));

/** Keys that always stay the game's own: the menu, the cards, the wireless channels, the volume, help, and the browser's. */
export const FIXED = ['Escape', 'Enter', 'Tab', 'Backquote', 'Slash', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'Minus', 'Equal', 'NumpadAdd', 'NumpadSubtract'];
const RESERVED = new Set([...FIXED, 'ContextMenu', 'PrintScreen', 'ScrollLock', 'Pause', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight', 'OSLeft', 'OSRight']);
const ALLOWED = /^(?:Key[A-Z]|Digit\d|Numpad\d|Numpad(?:Multiply|Divide|Decimal|Enter)|Arrow(?:Up|Down|Left|Right)|Space|Shift(?:Left|Right)|Comma|Period|Semicolon|Quote|Bracket(?:Left|Right)|Backslash|Insert|Home|End|Page(?:Up|Down)|CapsLock)$/;
/** Whether a key is one of the game's own. */
export const reserved = (code) => RESERVED.has(code);
/** Whether a key may be bound to an action. */
export const valid = (code) => typeof code === 'string' && ALLOWED.test(code) && !RESERVED.has(code);

const NAMES = {
  Space: 'Space', ShiftLeft: 'Shift', ShiftRight: 'Shift', ControlLeft: 'Ctrl', ControlRight: 'Ctrl', AltLeft: 'Alt', AltRight: 'Alt',
  ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→',
  Comma: ',', Period: '.', Semicolon: ';', Quote: "'", BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`',
  Slash: '/', Enter: 'Enter', Escape: 'Esc', Tab: 'Tab', Backspace: 'Backspace', Delete: 'Delete', Insert: 'Insert', Home: 'Home', End: 'End', PageUp: 'Page Up', PageDown: 'Page Down', CapsLock: 'Caps Lock',
  NumpadAdd: 'Num +', NumpadSubtract: 'Num −', NumpadMultiply: 'Num *', NumpadDivide: 'Num /', NumpadDecimal: 'Num .', NumpadEnter: 'Num Enter',
};
/** What is printed on a key, for the page. */
export function keyName(code) {
  if (!code) return '—';
  if (NAMES[code]) return NAMES[code];
  if (/^Key[A-Z]$/.test(code)) return code.slice(3);
  if (/^Digit\d$/.test(code)) return code.slice(5);
  if (/^Numpad\d$/.test(code)) return 'Num ' + code.slice(6);
  return code;
}

/** Whether these two lists of keys are the same. */
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

/** Reads what the browser kept: only known actions, valid keys, each key once, and no key in two actions. Anything else is left out. */
function clean(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== 1 || !raw.set || typeof raw.set !== 'object') return {};
  const all = Object.fromEntries(ACTIONS.map((a) => [a.id, [...DEFAULTS[a.id]]]));
  for (const { id } of ACTIONS) {
    if (!Object.prototype.hasOwnProperty.call(raw.set, id)) continue;
    const list = raw.set[id];
    if (!Array.isArray(list)) continue;
    const ok = [];
    for (const c of list) if (valid(c) && !ok.includes(c)) ok.push(c);
    if (!ok.length && list.length) continue; // a list with nothing usable falls back to defaults
    all[id] = ok;
    for (const { id: other } of ACTIONS) if (other !== id) all[other] = all[other].filter((c) => !ok.includes(c)); // each key once
  }
  const out = {};
  for (const { id } of ACTIONS) if (!same(all[id], DEFAULTS[id])) out[id] = all[id];
  return out;
}
const readStorage = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE));
  } catch {
    return null;
  }
};
const ownerMap = (all) => {
  const own = new Map();
  for (const { id } of ACTIONS) for (const c of all[id] || []) if (!own.has(c)) own.set(c, id);
  return own;
};
const DEFAULT_OWNERS = ownerMap(DEFAULTS);
const resolveAll = () => Object.fromEntries(ACTIONS.map((a) => [a.id, Object.prototype.hasOwnProperty.call(current, a.id) ? [...current[a.id]] : [...DEFAULTS[a.id]]]));

let current = clean(readStorage()); // only what differs from DEFAULTS
let owners = ownerMap(resolveAll());
const listeners = new Set();
/** Whether the page that changes the keys is waiting for one to be pressed. Nothing in the game acts on keys meanwhile. */
export let capturing = false;
export function setCapturing(on) {
  capturing = !!on;
}
const rebuild = () => {
  owners = ownerMap(resolveAll());
};
const notify = () => {
  for (const fn of [...listeners]) fn();
};
const write = (id, list) => {
  if (same(list, DEFAULTS[id])) delete current[id];
  else current[id] = list;
};

/** The keys of an action now, as they were chosen or as they come. */
export function codes(action) {
  if (!BY_ID.has(action)) return [];
  return Object.prototype.hasOwnProperty.call(current, action) ? [...current[action]] : [...DEFAULTS[action]];
}
/** What an action does a key. synthetic: a controller's own key (pad.js), which is always one of the defaults. */
export function actionOf(code, synthetic = false) {
  const id = (synthetic ? DEFAULT_OWNERS : owners).get(code);
  return id || null;
}
/** What is printed on the keys of an action. primary: only the main one. */
export function label(action, { primary = false } = {}) {
  const list = codes(action);
  if (primary) return list.length ? keyName(list[0]) : '—';
  const names = [...new Set(list.map(keyName))];
  return names.length ? names.join(' / ') : '—';
}
const DRIVE = new Set(['gas', 'brake', 'left', 'right']);
/** Whether this action (or the action a key does) is one of driving: gas, brake, or steering. */
export const isDrive = (what) => DRIVE.has(BY_ID.has(what) ? what : actionOf(what));

/** Somebody wants to hear of every change. Returns what stops it. */
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
/** Writes what was changed to the browser. Nothing when nothing was. */
export function save() {
  try {
    if (Object.keys(current).length) localStorage.setItem(STORE, JSON.stringify({ v: 1, set: current }));
    else localStorage.removeItem?.(STORE);
  } catch {} // no storage: then only until the next page
}
/** Reads again what the browser kept. */
export function load() {
  current = clean(readStorage());
  rebuild();
  notify();
  return Object.keys(current);
}
/** Gives an action a key. index: which of its keys, 0 the main one. A key that belonged to another action swaps with the old one there. */
export function set(action, index, code) {
  if (!BY_ID.has(action)) return { ok: false, why: 'action' };
  if (!valid(code)) return { ok: false, why: reserved(code) ? 'reserved' : 'invalid' };
  const at = Number.isInteger(index) && index >= 0 ? index : 0;
  const arr = codes(action);
  if (arr[at] === code) return { ok: true, same: true };
  const old = at < arr.length ? arr[at] : undefined;
  let swapped = null;
  for (const other of ACTIONS) {
    if (other.id === action) continue;
    const theirs = codes(other.id), j = theirs.indexOf(code);
    if (j < 0) continue;
    swapped = other.id;
    if (old !== undefined && old !== code) theirs.splice(j, 1, old);
    else theirs.splice(j, 1);
    write(other.id, theirs.filter((c, i) => theirs.indexOf(c) === i));
    break;
  }
  // the main one gives way to the new key; another key of the same action that is chosen again moves instead of doubling
  const slot = at < arr.length ? at : arr.length;
  if (at < arr.length) arr[at] = code;
  else arr.push(code);
  write(action, arr.filter((c, i) => i === slot || c !== code));
  rebuild();
  save();
  notify();
  return { ok: true, swapped, old: old ?? null };
}
/** Gives an action one key and no other: the old alternates are dropped. A key that belonged to another action swaps with this action's old main key. */
export function bind(action, code) {
  if (!BY_ID.has(action)) return { ok: false, why: 'action' };
  if (!valid(code)) return { ok: false, why: reserved(code) ? 'reserved' : 'invalid' };
  const was = codes(action);
  if (same(was, [code])) return { ok: true, same: true };
  const old = was[0];
  let swapped = null;
  for (const other of ACTIONS) {
    if (other.id === action) continue;
    const theirs = codes(other.id), j = theirs.indexOf(code);
    if (j < 0) continue;
    swapped = other.id;
    if (old !== undefined && old !== code) theirs.splice(j, 1, old);
    else theirs.splice(j, 1);
    write(other.id, theirs.filter((c, i) => theirs.indexOf(c) === i));
    break;
  }
  write(action, [code]);
  rebuild();
  save();
  notify();
  return { ok: true, swapped, old: old ?? null };
}
/** Takes every key away from an action. */
export function unbind(action) {
  if (!BY_ID.has(action) || !codes(action).length) return;
  current[action] = [];
  rebuild();
  save();
  notify();
}
/** Gives an action back the keys it comes with. */
export function reset(action) {
  if (!BY_ID.has(action) || !Object.prototype.hasOwnProperty.call(current, action)) return;
  delete current[action];
  rebuild();
  save();
  notify();
}
/** Gives every action back the keys it comes with. */
export function resetAll() {
  const had = Object.keys(current).length > 0;
  current = {};
  rebuild();
  save();
  if (had) notify();
}

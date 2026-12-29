// Which button of a standard controller does what (Xbox, DualShock 4, DualSense, Switch Pro...).
// The browser gives those controllers fixed button positions a,b,x,y,lb,rb,view,menu,l3,r3 and a cross;
// the driver may swap them here. Only what was changed is kept in the browser: { v: 1, set: { action: button } }.
export const STORE = 'tarifas-pad-keys';

/** Physical buttons that may be assigned to an action. Triggers lt/rt stay gas and brake. */
export const PAD_BUTTONS = ['a', 'b', 'x', 'y', 'lb', 'rb', 'view', 'menu', 'l3', 'r3', 'up', 'down', 'left', 'right'];

/** Every action a controller button does, with what stands on the page. id is the usual standard button. */
export const ACTIONS = [
  { id: 'a', name: 'Απάντηση 1 / Επιλογή' },
  { id: 'b', name: 'Πίσω / Απάντηση 2' },
  { id: 'x', name: 'Κόρνα' },
  { id: 'y', name: 'Ασύρματος: μιλάτε' },
  { id: 'lb', name: 'Μιλάτε στον πελάτη' },
  { id: 'rb', name: 'Χειρόφρενο' },
  { id: 'view', name: 'Χάρτης' },
  { id: 'menu', name: 'Μενού / βοήθεια' },
  { id: 'up', name: 'Βέλος προς τα εκεί' },
  { id: 'down', name: 'Ξανά η διεύθυνση / κατεβάστε τον πελάτη' },
  { id: 'left', name: 'Φλας αριστερά / αλάρμ' },
  { id: 'right', name: 'Φλας δεξιά / αλάρμ' },
  { id: 'l3', name: 'Ραδιόφωνο / τσιγάρο (κράτημα)' },
  { id: 'r3', name: 'Μούντζα / GPS (κράτημα)' },
];

const BY_ACTION = new Map(ACTIONS.map((a) => [a.id, a]));
const PHYSICAL = new Set(PAD_BUTTONS);
/** The buttons as they come: every action on the physical button of the same name. */
export const DEFAULTS = Object.freeze(Object.fromEntries(ACTIONS.map((a) => [a.id, a.id])));

const browserStorage = () => {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
};

/** Only known actions, physical buttons and one button for each action; a changed one swaps with the one it took it from. */
function clean(raw) {
  const all = { ...DEFAULTS };
  if (!raw || typeof raw !== 'object' || raw.v !== 1 || !raw.set || typeof raw.set !== 'object') return all;
  for (const { id } of ACTIONS) {
    if (!Object.prototype.hasOwnProperty.call(raw.set, id)) continue;
    const want = raw.set[id], old = all[id];
    if (!PHYSICAL.has(want) || want === old) continue;
    const other = ACTIONS.find((a) => all[a.id] === want);
    if (other) all[other.id] = old;
    all[id] = want;
  }
  return all;
}
const readStorage = () => {
  try {
    const storage = browserStorage();
    return storage ? JSON.parse(storage.getItem(STORE)) : null;
  } catch {
    return null;
  }
};
const inverseOf = (map) => Object.fromEntries(ACTIONS.map(({ id }) => [map[id], id]));
let current = clean(readStorage());
let owners = inverseOf(current);
const listeners = new Set();
const notify = () => {
  for (const fn of [...listeners]) fn();
};
const changed = () => {
  const set = {};
  for (const { id } of ACTIONS) if (current[id] !== DEFAULTS[id]) set[id] = current[id];
  return set;
};
const save = () => {
  try {
    const storage = browserStorage();
    if (!storage) return;
    const set = changed();
    if (Object.keys(set).length) storage.setItem(STORE, JSON.stringify({ v: 1, set }));
    else storage.removeItem?.(STORE);
  } catch {} // no storage: then only until the page closes
};

/** The physical button that does an action now. */
export function physicalOf(action) {
  return BY_ACTION.has(action) ? current[action] : null;
}
/** Which action a physical button does now. */
export function actionOf(physical) {
  return PHYSICAL.has(physical) ? owners[physical] || null : null;
}
/** Every action's physical button, by action id. */
export function mappings() {
  return { ...current };
}
/** Gives an action a physical button. The action that had it gets the old one. */
export function set(action, physical) {
  if (!BY_ACTION.has(action)) return { ok: false, why: 'action' };
  if (!PHYSICAL.has(physical)) return { ok: false, why: 'physical' };
  const old = current[action];
  if (old === physical) return { ok: true, same: true };
  const other = owners[physical] || null;
  if (other && other !== action) current[other] = old;
  current[action] = physical;
  owners = inverseOf(current);
  save();
  notify();
  return { ok: true, swapped: other, old };
}
/** Gives every action back the button it comes with. */
export function resetAll() {
  const had = Object.keys(changed()).length > 0;
  current = { ...DEFAULTS };
  owners = inverseOf(current);
  save();
  if (had) notify();
  return had;
}
/** Reads again what the browser kept. */
export function load() {
  current = clean(readStorage());
  owners = inverseOf(current);
  notify();
  return changed();
}
/** Somebody wants to hear of every change. Returns what stops it. */
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

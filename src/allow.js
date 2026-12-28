// Whether we write down how somebody plays and on what kind of machine: the notes of game/record.js. We do until they switch it off on /aporrito, in this browser and for as long as it remembers.
// The game itself never asks. What it cannot do without has no switch: the cookie with the number of the player, the shift, the rides, what the browser remembers for them.
const KEY = 'tarifas-log', hears = new Set();
const read = () => {
  try {
    return localStorage.getItem(KEY) !== 'no';
  } catch {
    return true;
  }
};
let on = read();
const tell = (now) => {
  if (now === on) return;
  on = now;
  for (const f of hears) f(now);
};
export const allowed = () => on;
export function allow(yes) {
  try {
    localStorage.setItem(KEY, yes ? 'yes' : 'no');
  } catch {} // then it holds for as long as the page is open
  // counts how many do, and once it is off the server deletes the notes that it has
  void fetch('/play/allow', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ yes: !!yes }) }).catch(() => {});
  tell(!!yes);
}
/** Calls f when it is switched, also in another tab. */
export const onAllow = (f) => (hears.add(f), () => hears.delete(f));
globalThis.addEventListener?.('storage', (e) => (e.key === KEY || e.key === null) && tell(read()));

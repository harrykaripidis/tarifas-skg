// The first ride of somebody new, to be tried from the link in /admin/players/first (lib/trying.ts). This runs before anything of the game is there, and takes from the page all by which it could be told apart from a new browser or leave something behind: what it keeps is gone with the page, and what it reports goes nowhere. Only the talk goes to the server, with the pass from the link.
import { uuid } from './uuid.js';

const KEEPS = ['tarifas-graphics']; // how good the picture is they have chosen for this device, and it stays so

/** What a browser keeps, only until the page is closed. */
export class Memory {
  #all = new Map();
  /** real: what they have themselves, for the few things that are theirs also here. */
  constructor(real) {
    this.real = real;
  }
  get length() {
    return this.#all.size;
  }
  key(i) {
    return [...this.#all.keys()][i] ?? null;
  }
  getItem(k) {
    return KEEPS.includes(k) && this.real ? this.real.getItem(k) : this.#all.get(String(k)) ?? null;
  }
  setItem(k, v) {
    if (KEEPS.includes(k) && this.real) this.real.setItem(k, v);
    else this.#all.set(String(k), String(v));
  }
  removeItem(k) {
    if (KEEPS.includes(k) && this.real) this.real.removeItem(k);
    else this.#all.delete(String(k));
  }
  clear() {
    this.#all.clear();
  }
}
const says = (v, status = 200) => new Response(JSON.stringify(v), { status, headers: { 'content-type': 'application/json' } });

/** pass: from the link. w: the window. */
export function trying(pass, w = window) {
  const real = w.fetch.bind(w), me = `${pass}~${uuid()}`, here = w.location.origin, reals = {};
  for (const name of ['localStorage', 'sessionStorage']) {
    try {
      reals[name] = w[name];
    } catch {} // it is switched off
    Object.defineProperty(w, name, { configurable: true, value: new Memory(name === 'localStorage' ? reals[name] : undefined) });
  }
  w.trying = true;
  w.navigator.sendBeacon = () => true;
  w.fetch = async (to, how = {}) => {
    const u = new URL(to instanceof Request ? to.url : to, w.location.href), [, part, what] = u.pathname.split('/');
    if (u.origin !== here) return real(to, how);
    if (part === 'play') return says(what === 'start' ? { session: uuid(), tutorial: 'on', drivers: await real('/live').then((r) => r.json()).then((v) => v.n, () => 0) } : { off: true });
    if (part === 'pay') return says({ error: 'try' }, 403);
    if (part === 'updates' && how.method === 'POST') return says({});
    if (part !== 'talk') return real(to, how);
    if (what === 'keys' || what === 'join') return says({ error: 'try' }, 403);
    return real(to, { ...how, headers: { ...how.headers, 'x-try': me } });
  };
}

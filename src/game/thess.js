// «ThessTarifas»: the phone app that now and then sends a cab to somebody waiting nearby.
// The switch is the only thing kept between sessions; a request lasts until picked up, cancelled or expired.
import { randomName } from './passengers.js';

export const STORE = 'tarifas-thesstarifas';
export const FIRST_WAIT = 5; // seconds after switching on before the first request
export const WAIT = [7, 13]; // seconds between requests while free: plenty of them are on the phone
export const EXPIRE = 90; // seconds a pending request waits before it lapses
export const RANGE = [220, 650]; // metres from the cab to look for a pickup street

const TRIES = 40; // candidate points around the cab for one request
const REACH = 80; // metres from a candidate point to the nearest street
const NEAR = 120; // a pickup closer than this to the cab is not worth a request
const RETRY = 5; // seconds before trying again when no pickup was found
const SOON = 60; // a street closing within this many seconds is no place to wait

/** The browser's storage, or null if it is missing or forbidden. Never throws. */
const storageOrNull = () => {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
};

export class ThessTarifas {
  constructor({ storage, rng = Math.random } = {}) {
    this.storage = storage === undefined ? storageOrNull() : storage;
    this.rng = typeof rng === 'function' ? rng : Math.random;
    this.enabled = false;
    try {
      this.enabled = this.storage?.getItem?.(STORE) === '1';
    } catch {
      this.enabled = false;
    }
    this.offers_ = []; // pending requests shown in the list, each with its own countdown
    this.active_ = null; // the one the driver accepted: the passenger to pick up
    this.left_ = new WeakMap(); // the remaining time a request had when it was accepted, for switching to another
    this.wait = FIRST_WAIT;
    this.revision = 0;
    this.seq = 0;
  }

  get on() {
    return this.enabled;
  }

  /** Pending requests waiting for accept or reject. */
  get offers() {
    return this.offers_.slice();
  }

  /** The accepted request, or null. */
  get active() {
    return this.active_;
  }

  /** Kept for callers that ask for the current accepted request. */
  get request() {
    return this.active_;
  }

  toggle() {
    return this.set(!this.enabled);
  }

  /** Switches the app on or off, saves the choice, and returns the new state. Switching off drops every request. */
  set(on) {
    const next = !!on;
    if (next === this.enabled) {
      if (!next && (this.active_ || this.offers_.length)) {
        this.active_ = null;
        this.offers_ = [];
        this.bump();
      }
      this.save();
      return this.enabled;
    }
    this.enabled = next;
    this.active_ = null;
    this.offers_ = [];
    if (next) this.wait = FIRST_WAIT;
    this.save();
    this.bump();
    return this.enabled;
  }

  /** Called every frame. Pending requests count down; new ones keep coming while the cab is free. */
  update(dt, { car, nav, riding = false, playing = true } = {}) {
    const current = () => this.active_ || this.offers_[0] || null;
    if (typeof dt !== 'number' || !Number.isFinite(dt) || dt <= 0) return current();
    if (!this.enabled) {
      if (this.active_ || this.offers_.length) {
        this.active_ = null;
        this.offers_ = [];
        this.bump();
      }
      return null;
    }
    if (playing === false) return current();
    if (riding) {
      const had = !!this.active_ || this.offers_.length > 0;
      this.active_ = null;
      this.offers_ = [];
      this.wait = FIRST_WAIT;
      if (had) this.bump();
      return null;
    }
    let expired = false;
    if (this.offers_.length) {
      const keep = [];
      for (const req of this.offers_) {
        req.remaining -= dt;
        if (req.remaining <= 0) {
          req.remaining = 0;
          expired = true;
        } else keep.push(req);
      }
      if (expired) {
        this.offers_ = keep;
        if (!this.offers_.length && !this.active_) this.wait = this.nextWait();
        this.bump();
        return current(); // do not also make a new one in the same huge step
      }
    }
    this.wait -= dt;
    if (this.wait <= 0) {
      const req = this.find(nav, car);
      if (req) {
        this.offers_.push(req);
        this.wait = this.nextWait();
        this.bump();
      } else {
        this.wait = RETRY;
      }
    }
    return current();
  }

  /** Accepts a pending request, making it the active passenger to collect. Another active request goes back to the list with the time it had left. */
  accept(id) {
    if (!id) return null;
    const i = this.offers_.findIndex((r) => r.id === id);
    if (i < 0) return null;
    const [req] = this.offers_.splice(i, 1);
    if (this.active_) {
      const old = this.active_;
      old.remaining = Math.max(1, this.left_.get(old) ?? EXPIRE);
      this.offers_.unshift(old);
    }
    this.left_.set(req, req.remaining);
    req.remaining = null; // accepted jobs do not expire
    this.active_ = req;
    this.bump();
    return req;
  }

  /** Rejects a pending request (or cancels the active one if its id is given). */
  reject(id) {
    if (!id) return null;
    if (this.active_?.id === id) return this.clear();
    const i = this.offers_.findIndex((r) => r.id === id);
    if (i < 0) return null;
    const [req] = this.offers_.splice(i, 1);
    this.wait = this.nextWait();
    this.bump();
    return req;
  }

  /** The passenger got in: clear the active request and wait for the next one. Returns the old request. */
  picked() {
    return this.clear();
  }

  /** Dismiss the active request, keeping the app on. Returns the old request. */
  cancel() {
    return this.clear();
  }

  clear() {
    const old = this.active_;
    if (!old) return null;
    this.active_ = null;
    this.wait = this.nextWait();
    this.bump();
    return old;
  }

  /** A random number in [0, 1] from rng, clamped, never throwing. */
  rand() {
    try {
      const v = Number(this.rng());
      return Number.isFinite(v) ? Math.min(Math.max(v, 0), 1) : 0;
    } catch {
      return 0;
    }
  }

  nextWait() {
    return WAIT[0] + this.rand() * (WAIT[1] - WAIT[0]);
  }

  bump() {
    this.revision += 1;
  }

  save() {
    try {
      this.storage?.setItem?.(STORE, this.enabled ? '1' : '0');
    } catch {}
  }

  /** Looks for a pickup street around the cab. Null if none turned up in reasonable tries. */
  find(nav, car) {
    if (!nav || typeof nav.nearest !== 'function' || !car) return null;
    const cx = Number(car.x);
    const cz = Number(car.z);
    if (!Number.isFinite(cx) || !Number.isFinite(cz)) return null;
    const r = () => this.rand();
    const [lo, hi] = RANGE;
    for (let k = 0; k < TRIES; k++) {
      const a = r() * Math.PI * 2;
      const d = lo + r() * (hi - lo);
      const px = cx + Math.cos(a) * d;
      const pz = cz + Math.sin(a) * d;
      const hit = nav.nearest(px, pz, REACH, (e) => e.main && (e.cls ?? 3) <= 4 && e.name && e.len > 24 && (!nav.shut || !nav.shut.off?.(e, SOON)));
      if (!hit || !hit.e) continue;
      if (hit.d > REACH) continue;
      const { x, z, s } = hit;
      if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(s)) continue;
      if (Math.hypot(x - cx, z - cz) < NEAR) continue;
      const streetId = hit.e.name;
      if (!streetId) continue;
      const street = nav.names?.[streetId]?.[0];
      if (typeof street !== 'string' || !street.trim()) continue;
      const woman = r() < 0.5;
      return {
        id: `thess-${++this.seq}`,
        name: randomName(woman, r),
        woman,
        street,
        streetId,
        s,
        side: r() < 0.5 ? 1 : -1,
        x,
        z,
        remaining: EXPIRE,
        total: EXPIRE,
      };
    }
    return null;
  }
}

export const thess = new ThessTarifas();

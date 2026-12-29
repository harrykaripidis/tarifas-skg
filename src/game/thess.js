// «ThessTarifas»: the phone app that now and then sends a cab to somebody waiting nearby.
// The switch is the only thing kept between sessions; a request lasts until picked up, cancelled or expired.
import { randomName } from './passengers.js';

export const STORE = 'tarifas-thesstarifas';
export const FIRST_WAIT = 8; // seconds after switching on before the first request
export const WAIT = [22, 38]; // seconds between requests while free
export const EXPIRE = 90; // seconds an active request waits before it lapses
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
    this.request_ = null;
    this.wait = FIRST_WAIT;
    this.revision = 0;
    this.seq = 0;
  }

  get on() {
    return this.enabled;
  }

  get request() {
    return this.request_;
  }

  toggle() {
    return this.set(!this.enabled);
  }

  /** Switches the app on or off, saves the choice, and returns the new state. Switching off drops any request. */
  set(on) {
    const next = !!on;
    if (next === this.enabled) {
      if (!next && this.request_) {
        this.request_ = null;
        this.bump();
      }
      this.save();
      return this.enabled;
    }
    this.enabled = next;
    this.request_ = null;
    if (next) this.wait = FIRST_WAIT;
    this.save();
    this.bump();
    return this.enabled;
  }

  /** Called every frame. Returns the active request, if any. */
  update(dt, { car, nav, riding = false, playing = true } = {}) {
    if (typeof dt !== 'number' || !Number.isFinite(dt) || dt <= 0) return this.request_;
    if (!this.enabled) {
      if (this.request_) {
        this.request_ = null;
        this.bump();
      }
      return null;
    }
    if (playing === false) return this.request_;
    if (riding) {
      if (this.request_) {
        this.request_ = null;
        this.bump();
      }
      this.wait = FIRST_WAIT;
      return null;
    }
    if (this.request_) {
      const req = this.request_;
      req.remaining -= dt;
      if (req.remaining <= 0) {
        req.remaining = 0;
        this.request_ = null;
        this.wait = this.nextWait();
        this.bump();
      }
      return this.request_;
    }
    this.wait -= dt;
    if (this.wait <= 0) {
      const req = this.find(nav, car);
      if (req) {
        this.request_ = req;
        this.wait = 0;
        this.bump();
      } else {
        this.wait = RETRY;
      }
    }
    return this.request_;
  }

  /** The passenger got in: clear the request and wait for the next one. Returns the old request. */
  picked() {
    return this.clear();
  }

  /** Dismiss the request, keeping the app on. Returns the old request. */
  cancel() {
    return this.clear();
  }

  clear() {
    const old = this.request_;
    if (!old) return null;
    this.request_ = null;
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

// Which tariff the driver charges: the legal one for the hour, or single, or double.
export const STORE = 'tarifas-tariff';
export const MODES = ['auto', 'single', 'double']; // auto keeps the existing game rule: double from 00:00 to 04:59, single after 05:00
export const NIGHT_FROM = 0, NIGHT_UNTIL = 5; // hours [0,5): night double legal automatically
export const CATCH = 0.2; // probability a passenger notices an unlawful double tariff
export const RATES = { 1: 0.9, 2: 1.25 }; // €/km as in fares.js (single, double)

/** The browser's storage if there is one, and never an error if it is missing or blocked. */
const browserStorage = () => {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
};

export class Tariff {
  constructor({ storage = browserStorage() } = {}) {
    this._storage = storage;
    this._mode = 'auto';
    try {
      const saved = storage?.getItem(STORE);
      if (MODES.includes(saved)) this._mode = saved;
    } catch {
      // broken storage: start on auto
    }
  }
  get mode() {
    return this._mode;
  }
  /** Ignores anything but auto, single or double, saves the choice and returns what is in force. */
  setMode(mode) {
    if (MODES.includes(mode)) {
      this._mode = mode;
      this.save();
    }
    return this._mode;
  }
  /** Effective tariff for a clock hour: 1 for single, 2 for double. */
  rate(hour = 0) {
    if (this._mode === 'single') return 1;
    if (this._mode === 'double') return 2;
    return hour < NIGHT_UNTIL ? 2 : 1;
  }
  /** True only for a manual double outside the night hours: auto and single are always lawful. */
  unlawful(hour = 0) {
    return this._mode === 'double' && hour >= NIGHT_UNTIL;
  }
  /** Whether a passenger catches an unlawful double tariff. Never draws from rng when lawful. */
  caught(hour = 0, rng = Math.random) {
    return this.unlawful(hour) && rng() < CATCH;
  }
  reset() {
    this._mode = 'auto';
    this.save();
    return this._mode;
  }
  save() {
    try {
      this._storage?.setItem(STORE, this._mode);
    } catch {
      // broken storage: the shift still works
    }
  }
}

export const tariff = new Tariff();

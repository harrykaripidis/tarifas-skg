// The hidden teleport: first the password, then the paper map where one picks a place, and the way back to the game.
import { CITY } from '#here';
import { checkPassword, screenToWorld, snapToRoad } from '../game/teleport.js';
import { el } from './bits.js';
import { chart, folds, LEAST, openZoom, SMALL } from './hud.js';
import { hold } from './touch.js';

const TAP = 7; // pixels a finger may slip on the map and still be a tap
const PIN = '#1d3fae', HERE = '#da2e1c';
const HTML = `<div class="tp-pass">
    <form>
      <h2>Κωδικός</h2>
      <p>Γράψτε τον κωδικό για να διαλέξετε πού θα πάει το ταξί.</p>
      <div class="row"><input name="password" type="password" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Κωδικός" required><button type="submit">Συνέχεια</button></div>
      <p class="tp-wrong" role="status"></p>
    </form>
    <button type="button" class="tp-exit">Άκυρο</button>
  </div>
  <div class="tp-pick" hidden>
    <div class="tp-top"><h2>Πού θέλετε να πάτε;</h2><p>Πατήστε στον χάρτη για να διαλέξετε δρόμο. Σύρετε για μετακίνηση, ροδέλα ή δύο δάχτυλα για μεγέθυνση.</p></div>
    <canvas class="tp-map" aria-label="Χάρτης"></canvas>
    <div class="tp-foot"><p class="tp-where" role="status"></p><button type="button" class="tp-go" disabled>Μετάβαση</button><button type="button" class="tp-exit">Άκυρο</button></div>
  </div>`;

/** The marker of the chosen place on the map: a pin and an arrow the way the cab will face. */
function pin(g, a, b, h) {
  g.save();
  g.translate(a, b);
  g.fillStyle = 'rgba(29,63,174,.18)';
  g.beginPath();
  g.arc(0, 0, 28, 0, 7);
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,.85)';
  g.lineWidth = 1.5;
  g.stroke();
  g.rotate(h || 0);
  g.beginPath();
  g.moveTo(21, 0), g.lineTo(-13, 14), g.lineTo(-7, 0), g.lineTo(-13, -14);
  g.closePath();
  g.lineJoin = 'round';
  g.strokeStyle = 'rgba(22,21,15,.55)';
  g.lineWidth = 8;
  g.stroke();
  g.strokeStyle = '#fff';
  g.lineWidth = 5;
  g.stroke();
  g.fillStyle = PIN;
  g.fill();
  g.restore();
}

/** A dialog over the street: the password, then the map of the whole city to pick where the cab goes.
    nav, pieces, car, map: those of the game. coast(): the sea, as CITY.coast. onPick(spot): called with where the cab should stand. */
export class Teleport {
  constructor(root, { nav, pieces = null, car, map = null, coast = null, onPick } = {}) {
    Object.assign(this, { nav, pieces, car, map, coast, onPick });
    this.open = false;
    this.step = '';
    this.view = null;
    this.picked = null;
    this.raw = null;
    this.asked = 0;
    this.sea = map?.sea || null;
    this.e = el('div', 'teleport', HTML);
    this.e.setAttribute('role', 'dialog');
    this.e.setAttribute('aria-modal', 'true');
    this.e.setAttribute('aria-label', 'Μετάβαση');
    root.append(this.e);
    this.pass = this.e.querySelector('.tp-pass');
    this.form = this.pass.querySelector('form');
    this.input = this.pass.querySelector('input');
    this.wrong = this.pass.querySelector('.tp-wrong');
    this.pick = this.e.querySelector('.tp-pick');
    this.c = this.pick.querySelector('.tp-map');
    this.g = this.c.getContext('2d');
    this.where = this.pick.querySelector('.tp-where');
    this.go = this.pick.querySelector('.tp-go');
    for (const b of this.e.querySelectorAll('.tp-exit')) b.onclick = () => this.close();
    this.form.onsubmit = (e) => {
      e.preventDefault();
      if (!checkPassword(this.input.value)) {
        this.wrong.textContent = 'Λάθος κωδικός.';
        this.input.select();
        return;
      }
      this.input.value = ''; // it goes no further than this
      this.wrong.textContent = '';
      this.pickMap();
    };
    this.input.oninput = () => {
      if (this.wrong.textContent) this.wrong.textContent = '';
    };
    this.go.onclick = () => this.confirm();
    this.e.addEventListener('pointerdown', (e) => {
      if (e.target === this.e) e.preventDefault(), this.close();
    });
    const down = (this.fingers = new Map());
    let tap = null;
    this.c.addEventListener('pointerdown', (e) => {
      if (this.step !== 'pick' || !this.view) return;
      down.set(e.pointerId, [e.clientX, e.clientY]);
      tap = down.size > 1 ? null : [e.clientX, e.clientY];
      hold(this.c, e);
    });
    this.c.addEventListener('pointerup', (e) => {
      if (this.step === 'pick' && tap && down.has(e.pointerId)) this.pickAt(e.clientX, e.clientY);
    });
    this.c.addEventListener('pointermove', (e) => {
      if (!down.has(e.pointerId) || !this.view) return;
      if (tap && Math.hypot(e.clientX - tap[0], e.clientY - tap[1]) > TAP) tap = null;
      const [x, y, far] = this.grip(down);
      down.set(e.pointerId, [e.clientX, e.clientY]);
      const [u, v, now] = this.grip(down), { view } = this, box = this.c.getBoundingClientRect(), cx = box.x + box.width / 2, cy = box.y + box.height / 2;
      // what was under the fingers stays under them
      const wx = view.x + (x - cx) / view.k, wz = view.z + (y - cy) / view.k;
      if (far > 20 && now > 20) view.k = Math.min(1.6, Math.max(LEAST, (view.k * now) / far));
      view.x = wx - (u - cx) / view.k;
      view.z = wz - (v - cy) / view.k;
      this.moved();
    });
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) this.c.addEventListener(n, (e) => down.delete(e.pointerId));
    this.c.addEventListener('wheel', (e) => {
      if (this.step !== 'pick' || !this.view) return;
      e.preventDefault();
      this.zoomAt(Math.exp(-e.deltaY * 0.0014), e.clientX, e.clientY);
      this.moved();
    }, { passive: false });
    addEventListener('keydown', (e) => {
      if (!this.open) return;
      if (e.key === 'Escape') e.preventDefault(), this.close();
    });
  }
  grip(down) {
    const [a, b = a] = [...down.values()];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1])];
  }
  /** Opens the password first. */
  ask() {
    if (this.open) return;
    this.open = true;
    this.step = 'pass';
    this.raw = this.picked = null;
    this.e.classList.add('on');
    this.pass.hidden = false;
    this.pick.hidden = true;
    this.input.value = '';
    this.wrong.textContent = '';
    this.input.focus({ preventScroll: true });
  }
  /** After the password: the map, around the cab. */
  pickMap() {
    this.step = 'pick';
    this.pass.hidden = true;
    this.pick.hidden = false;
    const { car } = this, H = this.c.clientHeight || innerHeight * 0.86;
    this.view = { x: car.x, z: car.z, k: openZoom(H) };
    this.raw = this.picked = null;
    this.foot();
    this.shore();
    this.draw();
  }
  close() {
    if (!this.open) return;
    this.open = false;
    this.step = '';
    cancelAnimationFrame(this.asked), (this.asked = 0);
    this.fingers.clear();
    this.e.classList.remove('on');
    this.pass.hidden = true;
    this.pick.hidden = true;
    if (document.activeElement && this.e.contains(document.activeElement)) document.activeElement.blur();
    if (this.pieces) this.pieces.hold('map', null); // the picker no longer keeps streets of its own
  }
  /** The sea, as the map draws it. */
  shore() {
    if (this.sea || this.shoring) return;
    this.shoring = true;
    const coast = this.coast || CITY.coast;
    void Promise.resolve().then(() => coast?.()).then(({ SEA } = {}) => {
      if (SEA && !this.sea) this.sea = SEA;
      if (this.open && this.step === 'pick') this.draw();
    }).catch(() => {}).finally(() => (this.shoring = false));
  }
  moved() {
    if (this.asked) return;
    this.asked = requestAnimationFrame(() => {
      this.asked = 0;
      if (this.open && this.step === 'pick') this.draw();
    });
  }
  /** Zooms with the wheel about the place under the mouse. */
  zoomAt(by, u, v) {
    const { view } = this;
    if (!view) return;
    const box = this.c.getBoundingClientRect(), at = screenToWorld(view, box, u, v);
    view.k = Math.min(1.6, Math.max(LEAST, view.k * by));
    const now = screenToWorld(view, box, u, v);
    this.view.x += at.x - now.x;
    this.view.z += at.z - now.z;
  }
  pickAt(u, v) {
    const { view } = this;
    if (!view) return;
    this.raw = screenToWorld(view, this.c.getBoundingClientRect(), u, v);
    this.snap();
  }
  /** Snaps the last click to the nearest street where a cab can stand. */
  snap() {
    const { raw } = this;
    this.picked = raw ? snapToRoad(this.nav, raw.x, raw.z) : null;
    this.foot();
    this.draw();
  }
  recheck() {
    if (this.step === 'pick' && this.raw) this.snap();
  }
  foot() {
    const { picked, raw } = this;
    this.go.disabled = !picked;
    this.where.textContent = picked
      ? picked.street ? `Δρόμος: ${picked.street}` : 'Έτοιμο'
      : raw ? 'Εκεί δεν βρήκα δρόμο. Πατήστε πιο κοντά σε δρόμο.' : 'Πατήστε στον χάρτη για να διαλέξετε σημείο.';
  }
  confirm() {
    if (this.step !== 'pick' || !this.picked) return;
    const spot = this.picked;
    this.close();
    this.onPick?.(spot);
  }
  known() {
    const on = this.map?.known?.on;
    return on ? [...on.values()] : [];
  }
  draw() {
    if (!this.view || this.step !== 'pick') return;
    const began = performance.now(), W = this.c.clientWidth || innerWidth * 0.86, H = this.c.clientHeight || innerHeight * 0.86, pr = Math.min(devicePixelRatio || 1, 2);
    this.c.width = Math.round(W * pr);
    this.c.height = Math.round(H * pr);
    const { g } = this, { x, z } = this.view;
    g.scale(pr, pr);
    const { X, Z } = chart(g, this.nav, this.view, [W, H], { sea: this.sea, known: this.known(), shut: this.nav.shut?.on || [] });
    if (this.car) {
      const a = X(this.car.x), b = Z(this.car.z);
      g.fillStyle = HERE;
      g.strokeStyle = '#fff';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(a, b, 5, 0, 7);
      g.fill();
      g.stroke();
    }
    if (this.picked) pin(g, X(this.picked.x), Z(this.picked.z), this.picked.h);
    folds(g, W, H);
    this.cost = performance.now() - began;
    void this.load();
  }
  /** Brings the streets of what the map shows, and draws again once they are here. */
  async load() {
    const { pieces, nav } = this;
    if (!pieces || !this.view) return;
    const { x, z, k } = this.view, W = this.c.clientWidth || innerWidth * 0.86, H = this.c.clientHeight || innerHeight * 0.86, was = nav.grown;
    try {
      await pieces.hold('map', [{ x, z, w: W / 2 / k, h: H / 2 / k, wide: 60, ...(k > SMALL && { side: 60 }) }]);
    } catch {}
    if (!this.open || this.step !== 'pick') return;
    const now = this.view;
    if (now.x !== x || now.z !== z || now.k !== k) return void this.draw(); // moved meanwhile
    if (nav.grown !== was) this.raw ? this.recheck() : this.draw();
  }
}

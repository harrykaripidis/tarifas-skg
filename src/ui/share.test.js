// The page with the receipt on a phone, with a stand-in for the page and one for the phone's own list of apps.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const part = () => ({ children: {}, buttons: [], firstChild: { focus() {} }, append(b) { this.buttons.push(b); }, replaceChildren() {}, remove() { this.gone = true; }, querySelector(s) { return (this.children[s] ??= part()); } });
const on = {}, asked = [], copies = [];
let list, back;
Object.assign(globalThis, {
  document: { createElement: part, body: { classList: { add() {} } }, head: { appendChild: (e) => e }, exitFullscreen: async () => void (document.fullscreenElement = null), documentElement: { requestFullscreen: async () => void (document.fullscreenElement = {}) } },
  matchMedia: () => ({ matches: true }), location: new URL('http://localhost/'), Image: class { set src(_) { queueMicrotask(this.onload); } },
  addEventListener: (is, f) => (on[is] = f), removeEventListener: (is, f) => on[is] === f && delete on[is],
  history: { state: null, pushState(s) { this.state = s; } }, fetch: async (at) => (at === 'play/share' ? Response.json({ code: 'abc' }) : new Response('picture')),
});
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { canShare: () => true, clipboard: { writeText: async (t) => void copies.push(t) }, share: (what) => (asked.push([what, !!document.fullscreenElement]), new Promise((ok, no) => (list = { ok, no: (is) => no(new DOMException('', is)) }))) } });
const { receipt } = await import('./share.js');
back = on.popstate;

const soon = (ms = 5) => new Promise((ok) => setTimeout(ok, ms));
/** One receipt, ready to be sent. full: the game fills the screen. */
async function opened({ full = false } = {}) {
  document.fullscreenElement = full ? {} : null;
  asked.length = copies.length = 0;
  const notes = [], hud = { root: { append() {} } };
  await receipt(hud, { ride: 'r', line: 0 }, (...n) => notes.push(n));
  const { card } = hud, [friend, story] = card.box.buttons;
  return { hud, card, notes, friend, story, shut: card.e.children['.shut'] };
}

test('a list of apps that never answers holds nothing up: a touch brings the picture back, and the page closes', async () => {
  const v = await opened();
  void v.friend.onclick();
  assert.deepEqual(asked, [[{ text: 'Η απόδειξη από την τελευταία μου κούρσα.', url: 'http://localhost/r/abc' }, false]], 'in the same moment as the tap, or iPhones refuse');
  assert.equal(v.card.away, true);
  on.pointerdown();
  assert.equal(v.card.away, false);
  v.shut.onclick();
  assert.deepEqual([v.hud.card, v.card.e.gone], [null, true]);
});
test('a game that fills the screen gets smaller before the list comes, and larger once the page is closed', async () => {
  const v = await opened({ full: true });
  void v.friend.onclick();
  assert.equal(asked.length, 0);
  await soon(350);
  assert.equal(asked[0][1], false);
  v.shut.onclick();
  await soon();
  assert.ok(document.fullscreenElement);
});
test('the page closes by itself once the receipt or its picture is sent, and stays when they shut the list', async () => {
  for (const which of ['friend', 'story']) {
    const v = await opened(), over = v[which].onclick();
    list.ok();
    await over;
    assert.deepEqual([v.hud.card, v.notes.at(-1)[1].how], [null, 'sent']);
  }
  const v = await opened(), over = v.friend.onclick();
  list.no('AbortError');
  await over;
  assert.deepEqual([v.hud.card, v.card.away, copies], [v.card, false, []]);
});
test('where the phone refuses, the address is copied', async () => {
  const v = await opened(), over = v.friend.onclick();
  list.no('InvalidStateError');
  await over;
  assert.deepEqual([copies, v.friend.firstChild.textContent, v.hud.card], [['http://localhost/r/abc'], 'Αντιγράφηκε', v.card]);
});
test('refused on the way out of the whole screen, it asks for the same tap again, which goes at once', async () => {
  for (const which of ['friend', 'story']) {
    const v = await opened({ full: true }), over = v[which].onclick();
    await soon(350);
    list.no('NotAllowedError');
    await over;
    assert.deepEqual([v[which].firstChild.textContent, copies, v.hud.card, v.notes.at(-1)[1].full], ['Πατήστε ξανά', [], v.card, true]);
    const next = v[which].onclick();
    assert.equal(asked.length, 2, 'without a wait');
    list.ok();
    await next;
    assert.equal(v.hud.card, null);
  }
  const v = await opened(), over = v.friend.onclick();
  list.no('NotAllowedError');
  await over;
  assert.deepEqual(copies, ['http://localhost/r/abc'], 'refused without that: the address');
});
test("the phone's own way back closes the page, every time", async () => {
  for (let i = 0; i < 2; i++) {
    const v = await opened();
    assert.ok(history.state.card);
    history.state = null;
    back();
    assert.equal(v.hud.card, null);
  }
});
test('a page that is busy closes by its button, by the way back and by a foot that stays on the gas, not by a tap beside it', async () => {
  const { lay } = await import('./share.js'), by = [], hud = { root: { append() {} } }, now = performance.now;
  let t = 1000;
  performance.now = () => t;
  const open = () => {
    const card = lay(hud, { head: '', says: '', alt: '', shape: '', todo: [] }, () => {});
    card.onClose = (how) => by.push(how);
    card.free(false);
    return card;
  };
  try {
    let card = open();
    card.busy = true;
    card.e.onclick({ target: card.e });
    card.free(true), (t += 300), card.free(true), card.free(false), (t += 600), card.free(true), (t += 300), card.free(true);
    assert.equal(hud.card, card);
    (t += 500), card.free(true);
    assert.deepEqual([hud.card, by], [null, ['gas']]);
    card = open();
    card.busy = true;
    card.e.children['.shut'].onclick({});
    card = open(), card.e.onclick({ target: card.e });
    card = open(), card.free(true);
    assert.deepEqual([hud.card, by], [null, ['gas', 'x', 'beside', 'gas']]);
  } finally {
    performance.now = now;
  }
});

test('nothing in the receipt has the name of the page that sends it, whose looks stay for good and would lay it over the whole paper', () => {
  const source = (file) => readFileSync(new URL(file, import.meta.url), 'utf8'), paper = /this\.rc\.innerHTML = `([\s\S]*?)<\/section>`;/.exec(source('./hud.js'))[1];
  const names = new Set([...paper.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(' '))), page = /el\('div', '(\w+)', `<div role="dialog"/.exec(source('./share.js'))[1];
  assert.ok(names.has('share') && names.has('onward') && !names.has(page), page);
});

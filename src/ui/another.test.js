import assert from 'node:assert/strict';
import { test } from 'node:test';

const asked = [];
let answer;
globalThis.fetch = async (url, { body }) => (asked.push([url, JSON.parse(body)]), answer());
const part = () => ({ textContent: '', value: '', on: {}, focus() {}, select() { this.selected = true; }, addEventListener(t, f) { this.on[t] = f; } });
globalThis.document = { createElement: () => {
  const field = part(), b = part(), says = part(), form = Object.assign(part(), { querySelector: (s) => ({ input: field, button: b, p: says })[s] });
  return { querySelector: () => form, form, field, b, says };
} };
const { another } = await import('./another.js');
const press = async (e, to) => ((e.field.value = to), e.form.onsubmit({ preventDefault() {} }));

test('it says what became of the letter, and keeps an address that was wrong', async () => {
  const e = another();
  for (const [is, says, left] of [['bad', /δεν μοιάζει/, 'a@b'], ['enough', /μεσάνυχτα/, 'a@b'], ['sent', /^Στάλθηκε\./, '']]) {
    answer = () => Response.json({ is });
    await press(e, 'a@b');
    assert.match(e.says.textContent, says);
    assert.deepEqual([e.field.value, e.b.disabled], [left, false]);
  }
  assert.deepEqual(asked[0], ['pay/mail', { to: 'a@b' }]);
  for (const bad of [() => Promise.reject(new Error('offline')), () => new Response('<html>', { status: 502 }), () => Response.json({ error: 'failed' }, { status: 502 })]) {
    answer = bad;
    await press(e, 'a@b');
    assert.match(e.says.textContent, /^Δεν στάλθηκε/);
  }
});
test('what is typed does not drive the cab, but Escape still closes the page', () => {
  const e = another();
  let kept = 0;
  for (const key of ['w', 'Escape']) e.form.on.keydown({ key, stopPropagation: () => kept++ });
  assert.equal(kept, 1);
});

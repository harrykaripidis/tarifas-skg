import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { before, beforeEach, test } from 'node:test';
import type Stripe from 'stripe';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '', SESSION_SECRET: 'x'.repeat(40), STRIPE_SECRET_KEY: 'sk_test_none', STRIPE_WEBHOOK_SECRET: 'whsec_none', STRIPE_PUBLISHABLE_KEY: 'pk_test_abc' });
const { grant, revoke, wallet } = await import('./pay'), { picked, picks } = await import('./pick'), { settle } = await import('./settings'), { arm } = await import('./trials');

before(async () => void (await fresh()));
let n = 0;
const buys = (who: string, cents: number) => grant({ id: `cs_test_picked${++n}`, payment_status: 'paid', client_reference_id: who, metadata: { what: 'tarifas-24h', hours: '168' }, amount_total: cents, payment_intent: `pi_k${n}` } as unknown as Stripe.Checkout.Session);

const now = Date.now;
let later = 0;
Date.now = () => now() + later;
const wait = () => void (later += 15e3); // the settings are read anew after some seconds
beforeEach(wait);
test('nobody is drawn before it is switched on, and once it is over nobody new is', async () => {
  const [a, b] = [randomUUID(), randomUUID()];
  assert.deepEqual([await picks(a), await arm('pick', a)], [null, null]);
  await settle({ pick: 'all' }), wait();
  assert.deepEqual([await picks(b), await arm('pick', b)], ['on', null], 'everybody has it, and nobody is counted');
  await settle({ pick: 'trial' });
});
test('what each half buys after it saw the queue is counted, and not what went back', async () => {
  const all = await Promise.all(Array.from({ length: 40 }, async () => { const id = randomUUID(); return { id, arm: await picks(id) }; })), [on, off] = ['on', 'off'].map((h) => all.filter((p) => p.arm === h).map((p) => p.id));
  assert.ok(on.length > 2 && off.length > 2 && on.length + off.length === 40);
  assert.equal(await picks(on[0]), 'on', 'they stay where they are');
  await buys(on[0], 990), await buys(on[0], 490), await buys(on[1], 490), await buys(off[0], 890), await buys(randomUUID(), 990);
  await revoke('pi_k3');
  const is = await picked();
  assert.deepEqual([is.on, is.off, is.says], [{ people: on.length, buyers: 1, passes: 2, cents: 1480 }, { people: off.length, buyers: 1, passes: 1, cents: 890 }, 'early']);
});
test('Apple Pay is only promised once Stripe says that it is there, and nobody waits for that', async () => {
  let asked = 0;
  const stripe = (status: string) => () => ({ paymentMethodDomains: { list: async () => (asked++, { data: [{ apple_pay: { status } }] }) } }) as unknown as Stripe, soon = () => new Promise((ok) => setTimeout(ok, 5)), T = Date.now();
  assert.equal(wallet(T, stripe('active')), false), await soon();
  assert.deepEqual([wallet(T + 1000, stripe('active')), asked], [true, 1]);
  wallet(T + 3700e3, stripe('inactive')), await soon();
  assert.deepEqual([wallet(T + 3701e3, stripe('inactive')), asked], [false, 2]);
});

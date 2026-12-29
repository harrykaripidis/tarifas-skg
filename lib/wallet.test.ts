import assert from 'node:assert/strict';
import { test } from 'node:test';
import type Stripe from 'stripe';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '', SESSION_SECRET: 'x'.repeat(40), STRIPE_SECRET_KEY: 'sk_test_none', STRIPE_WEBHOOK_SECRET: 'whsec_none', STRIPE_PUBLISHABLE_KEY: 'pk_test_abc' });
const { wallet } = await import('./pay');

test('Apple Pay is only promised once Stripe says that it is there, and nobody waits for that', async () => {
  let asked = 0;
  const stripe = (status: string) => () => ({ paymentMethodDomains: { list: async () => (asked++, { data: [{ apple_pay: { status } }] }) } }) as unknown as Stripe, soon = () => new Promise((ok) => setTimeout(ok, 5)), T = Date.now();
  assert.equal(wallet(T, stripe('active')), false), await soon();
  assert.deepEqual([wallet(T + 1000, stripe('active')), asked], [true, 1]);
  wallet(T + 3700e3, stripe('inactive')), await soon();
  assert.deepEqual([wallet(T + 3701e3, stripe('inactive')), asked], [false, 2]);
});

// A player's own keys for the conversations. They live in the player's browser, in a cookie that only this server can open;
// here they are used for the one request that brings them, and never written down.
import type { cookies } from 'next/headers';
import { z } from 'zod';
import { speaks } from './dry';
import { cookie } from './guard';
import { key } from './keys';
import { seal, unseal } from './seal';
import { DRY, services } from './talk/services';

export const Keys = z.object({ anthropic: z.string().trim().regex(/^sk-ant-[\w-]{20,300}$/), eleven: z.string().trim().regex(/^[\w-]{20,200}$/) });
export type Keys = z.infer<typeof Keys>;
type Jar = Awaited<ReturnType<typeof cookies>>;

const NAME = 'tarifas-keys', WHERE = { ...cookie, sameSite: 'strict', path: '/talk' } as const;
const USE = 'keys of players';

export const put = (jar: Jar, keys: Keys) => void jar.set(NAME, seal(keys, USE), { ...WHERE, maxAge: 30 * 86400 });
export const drop = (jar: Jar) => void jar.set(NAME, '', { ...WHERE, maxAge: 0 });

/** The keys that came with this request, or null. */
const take = (jar: Jar): Keys | null => Keys.safeParse(unseal(jar.get(NAME)?.value || '', USE)).data ?? null;
/** Services of this player's own, made for one request. The quick reactions cost next to nothing and stay with us. */
const mine = (k: Keys) => services((name) => ({ ANTHROPIC_API_KEY: k.anthropic, ELEVENLABS_API_KEY: k.eleven })[name] ?? key(name));
export function own(jar: Jar) {
  const k = take(jar);
  return k && mine(k);
}

export type Wrong = { error: keyof Keys; why: 'key' | 'credit' | 'plan' };
function reason({ message }: Error): Wrong['why'] {
  if (DRY.test(message)) return 'credit';
  return /upgrade|subscription|paid|library/i.test(message) ? 'plan' : 'key';
}
/** Uses each key once, for next to nothing, because an account without credits looks fine until it is asked for something. */
export async function wrong(k: Keys): Promise<Wrong | null> {
  const S = mine(k);
  const [think, speak] = await Promise.allSettled([S.hello(), speaks(S, 'Ναι.')]);
  if (think.status === 'rejected') return { error: 'anthropic', why: reason(think.reason) };
  if (speak.status === 'rejected') return { error: 'eleven', why: reason(speak.reason) };
  return null;
}

// Which cities there are for whoever asks: the first one, those that an admin has opened, and for the admin also those that are still being built.
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE, FIRST, SIGNS, mapOf } from '../src/cities/signs.js';
import { type Me, bearer, lock, pass } from './admin';
import { IDS, type Id, built, cityOf } from './city';
import { type Doors, doors, leads } from './doors';
import { PLAYER, cookie, signed } from './guard';
import { handy } from './handy';
import { held } from './hours';
import { settled } from './settings';

// The admin's own cookie is only for /admin. This one says no more than that its owner may look at a city before it opens, for as long as they are an admin.
const NAME = 'tarifas_scout', DAYS = 30, PATIENCE = 1000; // milliseconds
/** who: the admin whose request it is, as it was checked. Asked for a second time they could be gone by now, and a cookie without an account is that of the password. */
export async function letIn(who: Me) {
  (await cookies()).set(NAME, pass(who.id, { days: DAYS, what: lock('scout') }), { ...cookie, maxAge: DAYS * 86400 });
}
/** Whether that cookie is still an admin's. Every page of the game asks, so it never fails and keeps nobody waiting: when the database is silent there are only the cities that all can see. */
export const scouts = (cookie: string | undefined, look = bearer): Promise<boolean> =>
  cookie ? Promise.race([look(cookie, lock('scout')).then((who) => who?.role === 'admin', () => false), new Promise<boolean>((ok) => setTimeout(ok, PATIENCE, false))]) : Promise.resolve(false);
export async function cities(): Promise<Id[]> {
  return [...IDS];
}
/** Who may drive in each of the others. */
const ways = handy('doors', async () => new Map(await Promise.all(built().filter((id) => id !== FIRST).map(async (id) => [id, doors(id, await settled(id))] as const))), new Map<Id, Doors>());
/** Those in which everybody may drive, besides the first one: search engines and the guide (/odigos) speak of them. This fork keeps every built city open, and the second Athens and second Thessaloniki are not among them. */
export const opened = async () => built().filter((id) => id !== FIRST && mapOf(id) === id);
/** All city servers on which everybody may drive, the first one first: this fork keeps every built city open, and the twins are not among them. */
export const running = async (): Promise<Id[]> => [FIRST, ...(await opened())];
/** Whether somebody may drive there who has a pass, or has none. For an admin: cities(). */
export const lets = async (id: Id, paid: boolean) => { const is = id === FIRST ? 'all' : (await ways()).get(id); return is === 'all' || (is === 'pass' && paid); };
export type Asked = Promise<Record<string, string | string[] | undefined>>;
/** From the start page of one city to that of another, with whatever else the address says, such as a code. */
export async function leadTo(id: Id, asked: Asked): Promise<never> {
  const said = new URLSearchParams(Object.entries(await asked).flatMap(([k, v]) => [v ?? []].flat().map((one) => [k, one]))).toString();
  redirect(SIGNS[id].path + (said && `?${said}`));
}
/** Whoever last drove in another city goes on there, if they can. But an advertiser's passenger is tried here (src/trying.js). */
export async function goOn(asked: Asked) {
  if ((await asked).guest) return;
  const jar = await cookies(), at = cityOf(jar.get(COOKIE)?.value);
  if (at === FIRST || !(await cities()).includes(at)) return;
  if (await leads((await ways()).get(at) || 'off', await asked, () => held(signed(jar.get(PLAYER)?.value, 'player')))) await leadTo(at, asked);
}

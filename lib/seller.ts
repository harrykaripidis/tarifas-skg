// Who makes the game, for the two pages where the law wants it (/oroi, /aporrito). None of it stands in the code, because this repository is public and never forgets: name and tax number are the key
// SELLER of the server, with | for a new line, and the address of the business is a row among the settings, which the owner's Claude can change (change_settings). It is not in lib/settings.ts: the
// city server is made of that file, and has nothing to do with this.
import { eq, sql } from 'drizzle-orm';
import { settings } from '../db/schema';
import { db } from './db';
import { key } from './keys';

const ROW = 'address';
export async function address(): Promise<string> {
  const [row] = await (await db()).select({ value: settings.value }).from(settings).where(eq(settings.key, ROW));
  return typeof row?.value === 'string' ? row.value : '';
}
export async function moveTo(value: string) {
  await (await db()).insert(settings).values({ key: ROW, value }).onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: sql`now()` } });
}
/** Line by line, and without the address when the database is silent. */
export const seller = async () => [...key('SELLER').split('|'), await address().catch(() => '')].filter(Boolean);

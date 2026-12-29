import { connection } from 'next/server';
import { opened } from '@/lib/cities';
import { headcount, room } from '@/lib/city';
import { handy } from '@/lib/handy';
import { FIRST } from '@/src/cities/signs.js';

/** How many more could drive for nothing at once, in each city that is open to everybody, and under `queue` how many wait there. Whoever waits there already comes first. A city that does not answer has no room, and we do not speak of its queue. */
const free = handy('free seats', async () => {
  const all = await Promise.all([FIRST, ...(await opened())].map(async (id) => {
    const c = await headcount(id);
    return { id, free: c ? room(c) : 0, waiting: c?.waiting };
  }));
  return { ...Object.fromEntries(all.map((c) => [c.id, c.free])), queue: Object.fromEntries(all.flatMap((c) => (c.waiting === undefined ? [] : [[c.id, c.waiting]]))) };
}, {} as Record<string, number | Record<string, number>>);

/** For those who wait in the queue of one city, whose page asks every ten seconds (src/game/towns.js). The same answer serves everybody for a while. */
export async function GET() {
  await connection();
  return Response.json(await free(), { headers: { 'cache-control': 'no-store' } });
}

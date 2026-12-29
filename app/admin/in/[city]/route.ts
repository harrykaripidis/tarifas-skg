import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { me } from '@/lib/admin';
import { built, cityOf } from '@/lib/city';
import { letIn } from '@/lib/cities';
import { COOKIE, FIRST, SIGNS, mapOf } from '@/src/cities/signs.js';

/** Into the game in a city, also before it opens for everybody. */
export async function GET(_: Request, { params }: { params: Promise<{ city: string }> }) {
  const who = await me();
  if (who?.role !== 'admin') redirect('/admin/login');
  const said = cityOf((await params).city), id = built().includes(said) ? said : cityOf(null);
  await letIn(who);
  (await cookies()).set(COOKIE, mapOf(id) === FIRST ? FIRST : id, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  redirect(SIGNS[id].path + (mapOf(id) === id ? '' : `?room=${id}`)); // to that server of Athens: src/game/room.js
}

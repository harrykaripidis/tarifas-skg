import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cities } from '@/lib/cities';
import { type Id, built } from '@/lib/city';
import { COOKIE, FIRST, SIGNS, isCity } from '@/src/cities/signs.js';

/** The short address of a city, /ath or /skg (next.config.ts): the game opens there, wherever they drove last, with whatever else the address says, such as a code. A city that they may not see yet is the ordinary start page, which says nothing about it. */
export async function GET(req: Request, { params }: { params: Promise<{ city: string }> }) {
  const said = (await params).city, id = isCity(said) && (said === FIRST || (built().includes(said as Id) && (await cities()).includes(said as Id))) ? (said as Id) : null, jar = await cookies();
  // this city opens next time too: /skg clears a stale athens cookie, and /ath lands in Athens even on a first visit
  if (id) jar.set(COOKIE, id, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  redirect(SIGNS[id || FIRST].path + new URL(req.url).search);
}

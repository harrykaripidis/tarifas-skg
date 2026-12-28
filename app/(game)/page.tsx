import type { Metadata } from 'next';
import { type Asked, leadTo, opened } from '@/lib/cities';
import { friendly } from '@/lib/friends';
import { NAME } from '@/lib/site';
import { PICTURES, shared } from '@/app/shared';
import { SIGNS } from '@/src/cities/signs.js';

/** The link that somebody sends to friends (app/f) ends here, and a chat shows it as an invitation. Search engines see the same page as ever. */
export async function generateMetadata({ searchParams }: { searchParams: Asked }): Promise<Metadata> {
  const { f } = await searchParams, code = typeof f === 'string' && friendly(f);
  if (!code) return {};
  const where = ['Αθήνα', ...(await opened()).map((id) => SIGNS[id].is)].join(' ή ');
  const { openGraph, twitter } = shared(`${NAME}: οδηγείτε ταξί στην αληθινή ${where}`, 'Ένας φίλος σάς περιμένει στην πιάτσα. Δωρεάν, χωρίς κατέβασμα και χωρίς λογαριασμό.', `/?f=${code}`, PICTURES.called);
  return { openGraph, twitter };
}

/** Thessaloniki is the front door of this fork: whatever the address says (a payment, a code, an invitation) goes with it. */
export default async function Page({ searchParams }: { searchParams: Asked }) {
  await leadTo('thessaloniki', searchParams);
}

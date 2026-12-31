import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { type Asked, goOn, leadTo, opened } from '@/lib/cities';
import { friendly } from '@/lib/friends';
import { NAME, about } from '@/lib/site';
import { PICTURES, shared } from '@/app/shared';
import { COOKIE, FIRST, SIGNS, where } from '@/src/cities/signs.js';
import { Game } from './game';
import { Old } from './old';
import { Still } from './still';
import behindTall from './behind-tall.png';
import behindWide from './behind-wide.png';
import tall from './street-tall.avif';
import wide from './street-wide.avif';
import festiveTall from './xmas-tall.avif';
import festiveWide from './xmas-wide.avif';

const ABOUT_ATHENS = about('athens');

/** The link that somebody sends to friends (app/f) ends here, and a chat shows it as an invitation. Search engines see the same page as ever. */
export async function generateMetadata({ searchParams }: { searchParams: Asked }): Promise<Metadata> {
  const { f } = await searchParams, code = typeof f === 'string' && friendly(f);
  if (code) {
    const towns = ['Αθήνα', ...(await opened()).map((id) => ('him' in SIGNS[id] ? where(id) : SIGNS[id].is))].join(' ή ');
    const { openGraph, twitter } = shared(`${NAME}: οδηγείτε ταξί στην αληθινή ${towns}`, 'Ένας φίλος σάς περιμένει στην πιάτσα. Δωρεάν, χωρίς κατέβασμα και χωρίς λογαριασμό.', `/?f=${code}`, PICTURES.called);
    return { openGraph, twitter };
  }
  if ((await cookies()).get(COOKIE)?.value === FIRST) return shared('Ταρίφας: το παιχνίδι που σας κάνει ταξιτζή στην Αθήνα', ABOUT_ATHENS, '/');
  return {};
}

/** Thessaloniki is the front door of this fork: first-time visitors to `/` go there (with whatever the address says). Whoever has switched to Athens from the city signs has the cookie `tarifas_city=athens`, and gets Athens here. */
export default async function Page({ searchParams }: { searchParams: Asked }) {
  if ((await cookies()).get(COOKIE)?.value !== FIRST) await leadTo('thessaloniki', searchParams);
  await goOn(searchParams);
  return (
    <>
      <canvas id="view" />
      <Still street={{ wide, tall }} feast={{ wide: festiveWide, tall: festiveTall }} behind={{ wide: behindWide, tall: behindTall }} alt="Ταρίφας: πίσω από το τιμόνι ενός ταξί, στο Σύνταγμα" />
      <div id="ui">
        <main className="early">
          <h1>{NAME}</h1>
          <p>{ABOUT_ATHENS}</p>
          <p><a href="/odigos">Πώς παίζεται</a> <a href="/nea">Τα νέα του παιχνιδιού</a></p>
          <Old />
          <p className="made">Forked from <a href="https://github.com/christosporios/tarifas" target="_blank" rel="noopener noreferrer">christosporios/tarifas</a></p>
          <p className="made">Made by <a href="https://github.com/harrykaripidis" target="_blank" rel="noopener noreferrer">Harris Karipidis</a></p>
        </main>
      </div>
      <Game city="athens" />
    </>
  );
}

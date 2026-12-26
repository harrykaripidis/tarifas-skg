import { redirect } from 'next/navigation';
import { cities, last } from '@/lib/cities';
import { ABOUT, NAME, SITE } from '@/lib/site';
import { PAGE } from '@/src/game/follow.js';
import { FIRST, SIGNS } from '@/src/cities/signs.js';
import { christmas } from '@/src/game/season.js';
import { Game } from './game';
import tall from './street-tall.avif';
import wide from './street-wide.avif';
import festiveTall from './xmas-tall.avif';
import festiveWide from './xmas-wide.avif';

/** For search engines. */
const CARD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: NAME, alternateName: ['Tarifas', 'tarifas.cab'], url: `${SITE}/`, inLanguage: 'el' }, // the name that Google writes over a result
    {
      '@type': ['VideoGame', 'WebApplication'], name: NAME, alternateName: 'Tarifas', description: `Παιχνίδι οδήγησης στον browser. ${ABOUT}`, url: `${SITE}/`, image: `${SITE}/icons/share.jpg`, inLanguage: 'el', sameAs: [PAGE],
      genre: 'Προσομοίωση οδήγησης', gamePlatform: 'Web browser', applicationCategory: 'GameApplication', operatingSystem: 'Any', playMode: 'MultiPlayer',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
    },
  ],
};

/** Whoever last drove in another city goes on there, with whatever the address says: a payment comes back to this one, and a letter with a code. */
export default async function Page() {
  redirect('/thessaloniki');
}

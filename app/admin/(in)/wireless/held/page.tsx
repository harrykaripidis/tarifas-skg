import type { Metadata } from 'next';
import { requireAdmin } from '@/lib/admin';
import { built, cityOf } from '@/lib/city';
import { KEEP, wireless } from '@/lib/moderate';
import { MOST, allHeld } from '@/lib/tapes';
import { SIGNS } from '@/src/cities/signs.js';
import { release } from '../../../actions';
import { Head } from '../../head';
import { CLOCK, at, long } from '../../say';
import { Sure } from '../../stories/sure';
import { when } from '../lines';
import { Play } from '../play';
import { one } from '../to';
import { Keep } from './form';

export const metadata: Metadata = { title: 'Φυλαγμένα από τον ασύρματο' };
const AROUND = 5 * 60e3; // this much before and after the moment that somebody comes from

/** The stretches of the wireless that are kept for longer than the rest, for a report to the police, and the form that keeps another one. Not for readers. at, city: what the form begins with. */
export default async function Page({ searchParams }: PageProps<'/admin/wireless/held'>) {
  await requireAdmin();
  const p = await searchParams, ids = built(), then = +one(p.at) > 0 && +one(p.at) < 1e14 ? +one(p.at) : 0, [all, w] = await Promise.all([allHeld(), wireless()]);
  const field = (t: number) => (then ? new Date(t).toLocaleString('sv', { timeZone: 'Europe/Athens' }).slice(0, 16).replace(' ', 'T') : '');
  return (
    <>
      <Head title="Ασύρματος" />
      <div className="board">
        <section className="c5">
          <Keep key={then} cities={ids.map((id) => [id, SIGNS[id].is])} city={ids.includes(cityOf(one(p.city))) ? cityOf(one(p.city)) : ids[0]} since={field(then - AROUND)} till={field(then + AROUND)} hours={{ keep: KEEP, most: MOST }} sound={w.tape} />
        </section>
        <section className="c7">
          <header><h2>Φυλαγμένα</h2><span className="soft">{all.length || 'κανένα'}</span></header>
          {all.length ? <ul className="list">{all.map((h) => (
            <li key={h.id} className="item">
              <div>
                <p className="q">{h.why}</p>
                <p className="soft">{SIGNS[cityOf(h.city)].is}, {when(h.since)} ως {at(h.till, CLOCK)}. {h.lines === 1 ? '1 γραμμή' : `${h.lines} γραμμές`}, {h.taped ? `με ήχο ${h.taped === h.lines ? '' : `οι ${h.taped}, `}${h.secs < 60 ? `${Math.max(1, Math.round(h.secs))}″` : long(h.secs)}` : 'χωρίς ήχο'}. Κρατήθηκε {when(h.at)}.</p>
              </div>
              <div className="act">
                {h.taped > 0 && <Play of={`held=${h.id}`} />}
                {h.taped > 0 && <a className="plain" href={`/admin/tape?held=${h.id}`} download>Ήχος</a>}
                <a className="plain" href={`/admin/tape?held=${h.id}&as=text`} download>Κείμενο</a>
                <form action={release}><input type="hidden" name="id" value={h.id} /><Sure ask="Να διαγραφεί οριστικά αυτό το κομμάτι; Δεν γυρίζει πίσω.">Διαγραφή</Sure></form>
              </div>
            </li>
          ))}</ul> : <p className="soft">Δεν κρατάτε τίποτα. Όλα σβήνονται σε {KEEP} ώρες.</p>}
        </section>
      </div>
    </>
  );
}

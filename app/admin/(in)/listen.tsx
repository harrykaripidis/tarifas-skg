'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Desk } from '@/src/game/desk.js';
import type { BASE } from '@/src/game/wire.js';
import { type N, onAsked, plays } from './hears';
import { useEdits } from './only';
import { Who } from './player';
import { CHANNEL } from './say';

type Now = { on: boolean; up: boolean; silent: boolean; opening: boolean; asking: boolean; theirs: number | typeof BASE | null; channel: N; two: boolean; three: boolean; why?: string; mine: number | false; all: boolean; wide: boolean; far: { name: string; mine: boolean; ears: number; deaf: string }[]; ears: number; note: string; lost: string };
type Town = { id: string; name: string };
const FIRST: Now = { on: false, up: false, silent: false, opening: false, asking: false, theirs: null, channel: 1, two: false, three: false, mine: false, all: false, wide: false, far: [], ears: 0, note: '', lost: '' }; // until its code is here
const FIELD = 'input:not([type=checkbox], [type=radio]), textarea, select'; // where a C is a letter
const READ = 8000; // milliseconds for a note: after that it says again who speaks
const LATELY = 120_000; // milliseconds: a number goes on to another driver, so after a while it may not be who spoke any more
const AT = 'tarifas-air'; // which city's drivers, kept from one visit to the next
const voice = async () => {
  const r = await fetch('/admin/voice', { cache: 'no-store' });
  return r.ok ? r.text() : null;
};

/** What the drivers of one city say to each other, live, and it goes on from one page of /admin to the next, also where the browser loads that one anew. Nothing of it is kept. An admin who holds the button, or C as in the game, speaks to those on the channel that is on in that city. For an announcement they ask for all channels, or for all cities, or for both, each time anew.
    Every city has channels of its own, of which the second is only there while the first is full. Which one this is on does not follow the page: it is chosen here, or on the page of the wireless, and stays. */
export function Listen({ cities }: { cities: Town[] }) {
  const [city, be] = useState<string | null>(null), go = useRef<N | 0>(0); // go: the channel to begin with, because it was on in the city before, or 0
  useEffect(() => be(cities.find((c) => c.id === localStorage.getItem(AT))?.id || cities[0].id), [cities]); // not before the page is there: the server does not know
  const move = (to: string, n: N | 0) => ((go.current = n), localStorage.setItem(AT, to), be(to));
  useEffect(() => onAsked((c, n) => void (c && c !== city && move(c, n)))); // from a button on the page. The one for the city that is on is heard below
  return city && <Air key={city} city={city} cities={cities} go={go}>{(on) => cities.length > 1 && <select aria-label="Ο ασύρματος ποιας πόλης" value={city} onChange={(e) => move(e.target.value, on ? 1 : 0)}>{cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>}</Air>;
}
function Air({ city, cities, go, children }: { city: string; cities: Town[]; go: { current: N | 0 }; children: (on: boolean) => React.ReactNode }) {
  const edits = useEdits(), router = useRouter(), set = useRef<Desk>(null), towns = useRef(cities), [now, tell] = useState<Now | null>(null), [last, keep] = useState<number | null>(null), [fell, fall] = useState(false), theirs = now?.theirs;
  useEffect(() => {
    let left = false;
    void import('@/src/game/desk.js').then(({ Desk }) => { // not above: it wants the address of the page, and the server has none
      if (left) return;
      const l = (set.current ??= new Desk(voice, city, towns.current.filter((c) => c.id !== city))) as Desk & Now;
      l.show = () => (tell({ on: l.on, up: l.up, silent: l.silent, opening: l.opening, asking: l.asking, theirs: l.theirs, channel: l.channel || 1, two: !!l.two, three: !!l.three, why: l.why, mine: l.mine, all: l.all, wide: l.wide, far: l.far.map(({ name, mine, ears, deaf }) => ({ name, mine, ears, deaf })), ears: l.ears, note: l.note, lost: l.on ? l.lost : '' }), typeof l.theirs === 'number' && keep(l.theirs), plays(l.on ? city : '', l.channel || 1));
      l.gone = () => router.refresh(); // somebody has switched it off
      if (go.current) l.to(go.current), (go.current = 0);
      else l.back();
      l.show();
    }).catch((e) => (console.error(e), fall(true)));
    let c = false; // is down
    const let_go = () => ((c = false), void set.current?.release()); // of the button, wherever the finger is by then
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return void (c && let_go()); // ⌘C copies. And as long as ⌘ is down a Mac does not say that another key was let go
      if (!edits || e.code !== 'KeyC' || (e.target as Element).closest?.(FIELD)) return;
      e.preventDefault();
      if (!e.repeat) (c = true), void set.current?.press();
    };
    const up = (e: KeyboardEvent) => e.code === 'KeyC' && c && let_go();
    const wake = () => set.current?.wake(), leave = () => set.current?.leave();
    addEventListener('blur', let_go);
    addEventListener('keydown', key), addEventListener('keyup', up);
    addEventListener('click', wake, true), addEventListener('keydown', wake, true);
    addEventListener('pagehide', leave);
    const deaf = onAsked((c, n) => void (!c ? set.current?.turn(false) : c === city && set.current?.to(n)));
    return () => {
      left = true;
      deaf();
      removeEventListener('blur', let_go);
      removeEventListener('keydown', key), removeEventListener('keyup', up);
      removeEventListener('click', wake, true), removeEventListener('keydown', wake, true);
      removeEventListener('pagehide', leave);
      set.current?.turn(false);
    };
  }, [router, city, go]);
  useEffect(() => {
    if (theirs || !last) return;
    const t = setTimeout(() => keep(null), LATELY);
    return () => clearTimeout(t);
  }, [theirs, last]);
  const note = now?.note;
  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => set.current?.say(''), READ);
    return () => clearTimeout(t);
  }, [note]);
  if (fell) return <div className="listen" data-now="off"><p role="alert">Ο ασύρματος δεν φόρτωσε</p><button type="button" onClick={() => location.reload()}>Φορτώστε ξανά τη σελίδα</button></div>;
  const { on, up, silent, opening, asking, channel, two, three, why, mine, all, wide, far, ears } = now || FIRST, name = cities.find((c) => c.id === city)!.name;
  const where = `${all ? 'σε όλα τα κανάλια' : `στο ${channel}`}${cities.length > 1 ? `, ${wide ? 'όλες οι πόλεις' : name}` : ''}`, many = ears + far.reduce((n, f) => n + f.ears, 0);
  const each = wide ? `: ${[`${name} ${ears}`, ...far.map((f) => `${f.name} ${f.deaf || (f.mine ? f.ears : '…')}`)].join(', ')}` : '';
  const speak = asking && up, press = () => void set.current?.press(), release = () => void set.current?.release();
  const says = !now ? 'Φορτώνει…' : mine ? (many ? `Σας ${many === 1 ? 'ακούει' : 'ακούν'} ${many} ${where}` : `Δεν σας ακούει κανείς ${where}`) + each : speak ? `Μιλήστε ${where}` : opening ? 'Ανοίγει το μικρόφωνο…' : note || (!on ? why : !up ? 'Συνδεόμαστε…' : silent ? 'Πατήστε οπουδήποτε για να ακούσετε' : typeof theirs === 'string' ? 'Μιλάει το κέντρο' : last ? <>{theirs ? 'Μιλάει' : 'Τελευταίο μίλησε'} το <Who licence={last} city={city}>ταξί {last}</Who></> : 'Τώρα δεν μιλάει κανείς');
  const shut = (n: N) => (n === 2 && !two) || (n === 3 && !three);
  return (
    <div className="listen" data-now={mine || speak ? 'mine' : !on ? 'off' : theirs ? 'theirs' : 'on'}>
      {now?.lost && <p className="lost" role="status">{now.lost}</p>}
      {says && <p role="status">{says}</p>}
      {children(on)}
      <span className="ways" role="group" aria-label="Κανάλι">{([1, 2, 3] as const).map((n) => <button key={n} type="button" aria-pressed={on && n === channel} data-shut={on && shut(n) ? '' : undefined} aria-label={`Κανάλι ${n}, ${CHANNEL[n]}`} title={on && shut(n) ? 'Κλειστό τώρα' : CHANNEL[n]} disabled={!now || asking || !!mine} onClick={() => set.current?.to(n)}>{n}</button>)}</span>
      <button type="button" disabled={!now} onClick={() => set.current?.turn(!on)}>{on ? 'Σταματήστε' : <>Ακούστε<i> τον ασύρματο</i></>}</button>
      {edits && <button type="button" className="every" aria-pressed={all} disabled={!now || asking || !!mine} title="Για ανακοινώσεις: την επόμενη φορά που θα μιλήσετε θα σας ακούσουν σε όλα τα κανάλια. Μετά γυρίζει μόνο του στο ένα." onClick={() => set.current?.every(!all)}>Όλα τα κανάλια</button>}
      {edits && cities.length > 1 && <button type="button" className="every" aria-pressed={wide} disabled={!now || asking || !!mine} title="Για ανακοινώσεις: την επόμενη φορά που θα μιλήσετε θα σας ακούσουν σε όλες τις πόλεις. Μετά γυρίζει μόνο του στη μία." onClick={() => set.current?.widen(!wide)}>Όλες οι πόλεις</button>}
      {edits && <button
        type="button" className="hold" disabled={!now} aria-keyshortcuts="C" title={`Σας ακούν όσοι έχουν ανοιχτό τον ασύρματο ${where}. Στο παιχνίδι γράφει «Κέντρο».`}
        onPointerDown={(e) => e.button || (e.currentTarget.setPointerCapture(e.pointerId), press())} onPointerUp={release} onPointerCancel={release} onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), e.repeat || press())} onKeyUp={(e) => (e.key === ' ' || e.key === 'Enter') && release()} onBlur={release}
      ><kbd>C</kbd><span>Κρατήστε και μιλήστε <b>{where}</b></span></button>}
    </div>
  );
}

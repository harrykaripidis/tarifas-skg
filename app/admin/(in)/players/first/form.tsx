'use client';
import { useActionState } from 'react';
import type { Settings } from '@/lib/settings';
import { greet } from '../../../actions';
import { useEdits } from '../../only';

const TO: Record<Settings['tutorial'], [name: string, means: string]> = {
  off: ['Κλειστή', 'Ο πρώτος πελάτης είναι σαν όλους τους άλλους.'],
  trial: ['Δοκιμή', 'Οι μισοί από όσους μπαίνουν στη δοκιμή τη βλέπουν, οι άλλοι μισοί παίζουν όπως πριν.'],
  all: ['Για όλους', 'Τη βλέπουν όλοι οι νέοι, και η δοκιμή δεν παίρνει άλλους.'],
};
/** Whether the first passenger of those who are new says how the game goes, to how many, and how many answers they give in a day. A reader is only told. */
export function Greet({ now, share, answers, most, each, link }: { now: Settings['tutorial']; share: number; answers: number; most: number; each: string; link: string }) {
  const edits = useEdits(), [told, act, busy] = useActionState(greet, null), head = <h2>Διακόπτης <span className="soft">{TO[now][0].toLowerCase()}</span></h2>;
  const test = <p className="soft"><a href={link} target="_blank" rel="noreferrer">Δείτε την σαν νέος παίκτης</a>, και σε κινητό. Δεν μετράει πουθενά και δεν αγγίζει τη δική σας πρόοδο. Ο σύνδεσμος ισχύει μία εβδομάδα.</p>;
  if (!edits) return (
    <section className="c5">
      {head}
      <p>{TO[now][1]}</p>
      <p className="soft">Στη δοκιμή μπαίνουν {share} στους 100 νέους. Απαντήσεις την ημέρα, για όλους μαζί: {answers.toLocaleString('el')}.</p>
      {test}
    </section>
  );
  return (
    <form action={act} className="form c5">
      {head}
      {Object.entries(TO).map(([to, [name, means]]) => <label key={to} className="check"><input type="radio" name="to" value={to} defaultChecked={to === now} /> <span><b>{name}.</b> {means}</span></label>)}
      <div className="row">
        <label>Στη δοκιμή, στους 100 νέους <input type="number" name="share" min={1} max={100} required defaultValue={share} /></label>
        <label>Απαντήσεις την ημέρα <input type="number" name="answers" min={0} max={most} required defaultValue={answers} /></label>
      </div>
      <p className="soft">{each} Όταν τελειώσουν, οι επόμενοι νέοι παίζουν όπως πριν ως τα μεσάνυχτα.</p>
      <button className="go" disabled={busy}>Αποθήκευση</button>
      <small className={told?.error ? 'bad' : undefined} role="status">{told?.error || told?.ok}</small>
      {test}
    </form>
  );
}

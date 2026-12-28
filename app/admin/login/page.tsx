import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { able, anybody } from '@/lib/accounts';
import { closed, me, onward, opens } from '@/lib/admin';
import { Ask, Login } from './form';

export const metadata: Metadata = { title: 'Είσοδος' };

/** With an account one asks for a link. The password is there only for the first who comes: see opens() in lib/admin.ts. */
export default async function Page({ searchParams }: PageProps<'/admin/login'>) {
  const to = onward((await searchParams).to);
  if (await me()) redirect(to);
  const shut = closed(), password = await opens(), letters = !password || (able() && (await anybody()));
  return (
    <main className="login">
      <h1>ΤΑΡΙΦΑΣ</h1>
      {shut ? (
        <p style={{ maxWidth: '42ch' }}>
          Η διαχείριση είναι κλειστή. Βάλτε έναν κωδικό με 10 χαρακτήρες και πάνω στο <code>ADMIN_PASSWORD</code>
          {process.env.VERCEL ? <>, και ένα <code>SESSION_SECRET</code> με 32 και πάνω, στις ρυθμίσεις του Vercel.</> : <>, στο αρχείο <code>.env.keys</code>, και φορτώστε ξανά τη σελίδα.</>}
        </p>
      ) : letters ? <><Ask to={to} />{password && <details><summary>Με κωδικό</summary><Login to={to} /></details>}</> : <Login to={to} focus />}
    </main>
  );
}

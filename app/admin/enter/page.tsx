import type { Metadata } from 'next';
import { Open } from './open';

export const metadata: Metadata = { title: 'Είσοδος' };

/** Where the link of a letter leads. It is good once, and programs that check mail open links before people do: so it counts only when somebody presses the button. */
export default function Page() {
  return (
    <main className="login">
      <h1>ΤΑΡΙΦΑΣ</h1>
      <Open />
    </main>
  );
}

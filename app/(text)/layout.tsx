import { CONTACT } from '@/lib/site';
import './text.css';

export default function TextLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el">
      <body>
        {children}
        <footer><a href="/">Ταρίφας, το παιχνίδι</a> <a href="/odigos">Πώς παίζεται</a> <a href="/nea">Τα νέα του παιχνιδιού</a> <a href="/tarifes">Ταρίφες ταξί</a> <a href="/app">Η εφαρμογή</a> <a href="/filoi">Φέρτε φίλους</a> <a href="/diafimistite">Διαφημιστείτε</a> <a href="/aporrito">Τι κρατάμε</a> <a href="/oroi">Όροι</a> <a href={CONTACT} target="_blank" rel="noopener noreferrer">GitHub</a> <span className="made">Made by <a href="https://github.com/harrykaripidis" target="_blank" rel="noopener noreferrer">Harris Karipidis</a></span> <a href="https://github.com/christosporios/tarifas" target="_blank" rel="noopener noreferrer">Forked from christosporios/tarifas</a></footer>
      </body>
    </html>
  );
}

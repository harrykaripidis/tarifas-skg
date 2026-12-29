// What a real cab costs in Greece and in Thessaloniki, in euros with VAT: ΦΕΚ Β΄ 5674/18.09.2026, amending ΦΕΚ Β΄ 3136/21.06.2022. When it changes, or has been looked up again, CHECKED gets the new day.
export const CHECKED = '2026-12-29', SINCE = '2026-09-18';
export const GAZETTE = 'https://media.aia.gr/assets/aiaportal/media/root/traveller/transportation-airport/taxi-fares-09_2026.pdf';
export const ZONE = 'https://media.aia.gr/assets/aiaportal/media/root/traveller/transportation-airport/yakomistro2022.pdf';
export const MINISTRY = 'https://www.poeiata.gr/athina-15-dekemvriou-2026-plirofories-peri-komistrou-epivatigon-dimosias-chrisis-taxi-e-d-ch-taxi-aftokiniton/';
export const FLAG = 1.8, DAY = 0.9, NIGHT = 1.25, LEAST = 4, WAIT = 20, STATION = 1.07, AIRPORT = 4;
export const FLAT = { day: 28, night: 38 }; // between Makedonia airport and the centre zone of Thessaloniki

/** What the meter says at the end, without waiting. */
export const ride = (km: number, perKm: number) => Math.max(LEAST, FLAG + km * perKm);

/** From Πλατεία Αριστοτέλους (0, 0 on the map), in km: the fastest legal way on the game's own map (Nav.route in src/game/nav.js), the centre and the outskirts. Measured 29 Dec 2026. */
export const PORT = 0.7; // from the port to the centre
export const KTEL = 5.1; // from KTEL Makedonia to the centre
export const WAYS: [string, number][] = [
  ['Λευκός Πύργος', 1.1], ['Ροτόντα', 1.2], ['Καμάρα', 1.5], ['Λαδάδικα', 1.5], ['ΔΕΘ', 1.6], ['Αρχαία Αγορά', 1.9],
  ['Αριστοτέλειο', 2.8], ['Σταθμός τρένων', 3.1], ['Κάστρα', 3.4], ['Τούμπα, γήπεδο', 4.5], ['Χαριλάου', 4.9], ['Μέγαρο Μουσικής', 4.9],
  ['ΚΤΕΛ Μακεδονία', 5.8], ['Καλαμαριά, πλατεία Σκρα', 7.9], ['Αρετσού', 8.1], ['Καλοχώρι', 10.1], ['Νέα Ραιδεστός', 17.9], ['Περαία', 22.7], ['Νέα Μηχανιώνα', 32.4],
];

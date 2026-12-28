// What photographs show along the whole of an avenue of Athens, away from the corners of athens-ground.json, for tools/lines.mjs. Later entries win over earlier ones, and what is noted near a corner wins over all of them.
// names, box: [least x, least z, most x, most z] in metres, for many towns round Athens have a street of the same name. way: only the carriageway that goes there.
// paving: red, pale or banded (red with pale strips); without it the grey squares of the map stay. island: the kerbs in the middle are painted yellow. solid: the line of the bus lane is not broken. green: the bus lane is painted.
// blue: the line of the Marathon, which ends at the stadium.
const HOW = [
  ['Αχαρνών', [-780, -4500, -250, -1200], { paving: 'red' }],
  ['Πατησίων', [-540, -5380, 170, -870], { paving: 'red', guide: 1 }],
  ['3ης Σεπτεμβρίου', [-640, -2810, -180, -930], { paving: 'red' }],
  ['Αγίου Κωνσταντίνου', [-1200, -1170, -590, -900], { paving: 'red', edge: 'rail' }],
  ['Ακαδημίας', [-420, -1210, 330, 0], { paving: 'banded', solid: true, edge: 'rail' }],
  ['Σταδίου', [-610, -960, 30, -20], { paving: 'banded', solid: true }],
  ['Πανεπιστημίου', [-600, -1010, 160, 0], { paving: 'red', blue: true }],
  ['Φιλελλήνων', [-330, -120, 150, 690], { paving: 'red', edge: 'rail' }],
  ['Βασιλίσσης Αμαλίας', [-330, -120, 150, 690], { paving: 'red', edge: 'rail' }],
  ['Βασιλίσσης Σοφίας', [30, -1280, 2400, 80], { paving: 'red', solid: true, edge: 'rail' }],
  ['Παναγή Τσαλδάρη', [-1650, -980, -590, -330], { paving: 'red', edge: 'rail' }],
  ['Αλεξάνδρας', [-360, -1880, 2400, -1150], { island: true, edge: 'rail' }],
  ['Αλεξάνδρας', [1000, -1880, 2400, -1150], { solid: true }],
  ['Αλεξάνδρας', [-150, -1880, 130, -1150], { green: true, paving: 'pale' }, 'W'],
  ['Κηφισίας', [2270, -3030, 3470, -1150], { paving: 'banded', edge: 'rail' }],
  ['Ανδρέα Συγγρού', [-1500, 560, -200, 1400], { paving: 'red', island: true, edge: 'rail' }],
  ['Βασιλέως Κωνσταντίνου', [230, -150, 1340, 790], { paving: 'pale', edge: 'rail' }],
  ['Καλλιρρόης', [-2560, 800, -60, 1690], { paving: 'pale' }],
  ['Ιερά Οδός', [-2440, -830, -1530, -330], { paving: 'pale' }],
  ['Βουλιαγμένης', [-220, 860, 920, 2400], { island: true, edge: 'rail' }],
  ['Ποσειδώνος', [-4250, 4730, -1250, 8210], { paving: 'pale' }],
  ['Θησέως', [-4450, 1320, -1320, 3710], { island: true }],
  ['Ελευθερίου Βενιζέλου', [-4450, 1320, -1320, 3710], { island: true }],
  ['Πειραιώς', [-3600, -460, -1530, 1200], { island: true }],
  ['Αθηνάς', [-820, -980, -540, -70], { edge: 'posts' }],
  ['Σόλωνος', [-300, -1240, 460, -110], { edge: 'posts' }],
  ['Αμερικής', [-150, -440, 210, -290], { paving: 'red', guide: 1 }],
  ['Υμηττού', [130, 350, 2090, 1770], { paving: 'red' }],
  ['Ούλωφ Πάλμε', [1960, -520, 2570, 470], { paving: 'red' }],
];
export const AVENUES = HOW.map(([name, box, what, way]) => ({ names: [name], box, way, ...what }));

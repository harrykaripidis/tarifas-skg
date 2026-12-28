// The forks of the airport's roads and what their boards say. There are three ways to the terminal: up to the departures, and two to the arrivals below them, where the taxis wait; all of them end at the same roundabout.
// Fields as in FORKS of tools/delta-signs.mjs. slow: a board without a cushion before it. tools/airport.mjs makes airport-map.js of it.
const ARRIVALS = ['Αφίξεις', 'Arrivals'], DEPARTURES = ['Αναχωρήσεις', 'Departures'], TAXI = ['ΤΑΞΙ', 'Taxi'], CITY = ['Θεσσαλονίκη', 'Thessaloniki'], PARKING = ['Πάρκινγκ', 'Parking'];

export const FORKS = [
  { at: [3361, 11802], left: [ARRIVALS, TAXI], right: [DEPARTURES], boards: [156, 68], slow: true }, // where Αεροδρομίου ends: to the right is the ramp
  { at: [3295, 11815], left: [ARRIVALS], right: [DEPARTURES], boards: [], slow: true }, // and once more to the ramp, out of the roundabout
  { at: [3255, 11821], left: [ARRIVALS], right: [PARKING], boards: [], slow: true }, // the long way, past the car parks
  { at: [3238, 11858], left: [CITY], right: [ARRIVALS], boards: [], slow: true },
  { at: [3303, 11852], left: [ARRIVALS], right: [CITY], boards: [], slow: true },
  { at: [3147, 11977], left: [ARRIVALS], right: [CITY], boards: [], slow: true }, // behind the taxis: back to the terminal, or out
];
/** Boards where no road leaves: [x, z, straight on, to the right]. */
export const ALONG = [
  [3018, 11778, [DEPARTURES]], // at the top of the ramp
  [3288, 11905, [ARRIVALS, TAXI], [CITY]], // down from the departures, before the roundabout
  [3044, 11993, [TAXI]], // before the doors of the arrivals
];

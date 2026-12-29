// End-to-end check for friends mode, run against the local proxy or the public tunnel URL:
//   node friends/selftest.mjs https://xxxx.trycloudflare.com
// It checks the web routes, the city server's public status endpoint, and simulates two new players joining
// over /talk/join + WebSocket /city/thessaloniki (join -> offer -> take -> seat), then leaving cleanly.
// Note: right after the city server starts it holds licences back for 20 seconds (grace period after a
// restart), so the simulated players may sit in the queue for a few seconds before they get an offer.
// With EXPECT_RADIO=1 (or 0) it also checks that the city's `set` message advertises the walkie-talkie radio
// (or does not). friends/start-friends.ps1 sets this for the check it runs (1 unless -NoRadio).
import WebSocket from 'ws';

const base = (process.argv[2] || 'http://127.0.0.1:8080').replace(/\/+$/, '');
const origin = new URL(base).origin;
const wsUrl = `${base.replace(/^http/, 'ws')}/city/thessaloniki`;
let failed = 0;
function check(ok, name, detail = '') {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(path, opts = {}) {
  return fetch(`${base}${path}`, { redirect: 'manual', signal: AbortSignal.timeout(20_000), ...opts });
}
async function json(path) {
  const r = await get(path);
  const text = await r.text();
  let body = null;
  try { body = JSON.parse(text); } catch {}
  return { status: r.status, body, text };
}

console.log(`friends selftest against ${base}`);

// 1. Web routes
try {
  const r = await get('/');
  const loc = r.headers.get('location') || '';
  check([301, 302, 303, 307, 308].includes(r.status) && /\/thessaloniki$/.test(loc), 'GET / redirects to /thessaloniki', `${r.status} -> ${loc}`);
} catch (e) { check(false, 'GET / redirects to /thessaloniki', e.message); }
try {
  const r = await get('/thessaloniki');
  const html = await r.text();
  const real = /_next\//.test(html) && !/Serveo - Warning/i.test(html);
  check(r.status === 200 && /text\/html/.test(r.headers.get('content-type') || '') && html.length > 5000 && real, 'GET /thessaloniki returns 200 HTML', `${r.status}, ${html.length} bytes${real ? '' : ' (not the game page?)'}`);
} catch (e) { check(false, 'GET /thessaloniki returns 200 HTML', e.message); }

// 1b. Sensitive routes are blocked at the friends proxy (never reach the web app)
const closedPaths = [
  '/admin', '/admin/login', '/mcp', '/oauth/authorize', '/.well-known/openid-configuration',
  '/pay', '/pay/start', '/pay/hook', '/ADMIN', '/%61dmin', '//admin', '/x/../pay',
];
for (const path of closedPaths) {
  try {
    const r = await get(path);
    const text = await r.text();
    const type = r.headers.get('content-type') || '';
    const ok = (r.status === 403 || r.status === 404) && /text\/plain/i.test(type) && !/text\/html/i.test(type) && /^Not found$/i.test(text.trim());
    check(ok, `blocked route stays closed: GET ${path}`, `status ${r.status}${type ? `, ${type}` : ''}`);
  } catch (e) { check(false, `blocked route stays closed: GET ${path}`, e.message); }
}

// 1c. Routes friends still need stay open (talk, terms)
try {
  const r = await get('/talk/status');
  const text = await r.text();
  check(r.status === 200 && /application\/json/i.test(r.headers.get('content-type') || ''), 'GET /talk/status is allowed and answers JSON', `${r.status}, ${text.slice(0, 60)}`);
} catch (e) { check(false, 'GET /talk/status is allowed and answers JSON', e.message); }
try {
  const r = await get('/oroi');
  const html = await r.text();
  check(r.status === 200 && /text\/html/i.test(r.headers.get('content-type') || ''), 'GET /oroi is allowed and returns 200 HTML', `${r.status}, ${html.length} bytes`);
} catch (e) { check(false, 'GET /oroi is allowed and returns 200 HTML', e.message); }

// 2. City server status (GET /city is the city's public endpoint; /city/drivers is internal to the web app and needs a signed stamp)
let before = null;
try {
  const r = await json('/city');
  before = r.body;
  const ok = r.status === 200 && r.body?.open === true && typeof r.body?.driving === 'number';
  check(ok, 'GET /city answers from the city server (open: true)', r.status === 200 ? `licences=${r.body?.licences} driving=${r.body?.driving} offered=${r.body?.offered} waiting=${r.body?.waiting} open=${r.body?.open}` : `status ${r.status}`);
} catch (e) { check(false, 'GET /city answers from the city server', e.message); }

// 3. Two new players: cookie from /talk/join, then WebSocket join -> (queue) -> offer -> take -> seat
async function player(n) {
  const jr = await get('/talk/join', { method: 'POST', headers: { 'content-type': 'application/json', origin }, body: '{}' });
  const cookies = jr.headers.getSetCookie?.() || [];
  const cookie = cookies.map((c) => c.split(';')[0]).find((c) => c.startsWith('tarifas='));
  check(jr.status === 200 && Boolean(cookie), `player ${n}: POST /talk/join issues a signed player cookie`, `status ${jr.status}, cookies=${cookies.length}`);
  if (!cookie) return null;
  const ws = new WebSocket(wsUrl, { headers: { Cookie: cookie, Origin: origin }, handshakeTimeout: 10_000, perMessageDeflate: false });
  const seen = [];
  const state = { seat: null, wait: null, offer: null, took: false, error: null, opened: false, set: null };
  ws.on('open', () => {
    state.opened = true;
    ws.send(JSON.stringify({ t: 'join', near: true, stands: true, top: true, ticket: null, paid: null, first: null }));
  });
  ws.on('message', (data, binary) => {
    if (binary) return;
    let m;
    try { m = JSON.parse(data.toString()); } catch { return; }
    if (m.t && !seen.includes(m.t)) seen.push(m.t);
    if (m.t === 'set') state.set = m;
    else if (m.t === 'offer' && !state.took) {
      state.offer = m.licence;
      state.took = true;
      ws.send(JSON.stringify({ t: 'take' }));
    } else if (m.t === 'seat') state.seat = m.licence;
    else if (m.t === 'wait') state.wait = m.place;
    else if (m.t === 'out') state.error = `out:${m.why}`;
  });
  ws.on('error', (e) => { state.error = `ws:${e.message}`; });
  ws.on('close', (code) => { state.closed = code; });
  const started = Date.now();
  while (Date.now() - started < 32_000) {
    if (state.seat !== null || state.error) break;
    if (ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) break;
    await sleep(50);
  }
  const joined = state.seat !== null && !state.error;
  const queued = !joined && !state.error && state.wait !== null;
  const detail = `offer=${state.offer ?? '-'} seat=${state.seat ?? '-'} wait=${state.wait ?? '-'} after=${((Date.now() - started) / 1000).toFixed(1)}s${state.error ? ` error=${state.error}` : ''} messages=${seen.slice(0, 12).join(',')}`;
  if (joined) check(true, `player ${n}: WebSocket joined the city and got licence #${state.seat}`, detail);
  else if (queued) check(true, `player ${n}: WebSocket reached the city and is queued (place ${state.wait}; all licences busy)`, detail);
  else check(false, `player ${n}: WebSocket joined the city`, detail);
  const expectRadio = process.env.EXPECT_RADIO;
  if (expectRadio === '1' || expectRadio === '0') {
    const want = expectRadio === '1';
    const has = Boolean(state.set && state.set.radio);
    const extra = state.set ? `radio=${state.set.radio ?? '-'}${state.set.channel !== undefined ? ` channel=${state.set.channel}` : ''}${state.set.third !== undefined ? ` third=${state.set.third}` : ''}` : 'no set message';
    check(has === want, `player ${n}: city ${want ? 'advertises' : 'does not advertise'} the walkie-talkie radio in its set message`, extra);
  }
  return { ws, state, joined, queued };
}

let p1 = null, p2 = null;
try {
  p1 = await player(1);
  p2 = await player(2);
  await sleep(400);
  const after = await json('/city');
  const b = before || {};
  const a = after.body || {};
  const expected = [p1, p2].filter((p) => p?.joined).length;
  const gained = (a.driving ?? 0) - (b.driving ?? 0);
  check(after.status === 200 && gained >= expected && expected > 0, 'city server has both players driving in the same city',
    `driving ${b.driving ?? '?'} -> ${a.driving ?? '?'}, offered ${b.offered ?? '?'} -> ${a.offered ?? '?'}, licences=${a.licences}`);
} catch (e) {
  check(false, 'city server has both players driving in the same city', e.message);
}
for (const p of [p1, p2]) {
  if (!p) continue;
  try { if (p.ws.readyState === WebSocket.OPEN) p.ws.send(JSON.stringify({ t: 'leave' })); } catch {}
}
await sleep(150);
for (const p of [p1, p2]) {
  if (!p) continue;
  try { p.ws.close(); } catch {}
}
await sleep(700);
try {
  const after = await json('/city');
  const baseDriving = before?.driving ?? 0;
  const baseWaiting = before?.waiting ?? 0;
  const driving = after.body?.driving ?? -1, waiting = after.body?.waiting ?? -1;
  // A real player may be driving or waiting while the launcher checks (the host reloads then): allow for one more
  // overall as well as per counter, so a live session does not fail the check or stop friends mode, while two
  // leaked simulated players (even one driving + one waiting) still fail it.
  const extra = (driving - baseDriving) + (waiting - baseWaiting);
  const ok = driving >= 0 && waiting >= 0 && driving <= baseDriving + 1 && waiting <= baseWaiting + 1 && extra <= 1;
  check(ok, 'players left cleanly (licences released)', `driving=${driving} (base ${baseDriving}), waiting=${waiting} (base ${baseWaiting})${baseDriving + baseWaiting ? ' (other players were online)' : ''}`);
} catch (e) { check(false, 'players left cleanly', e.message); }

console.log(failed ? `\n${failed} check(s) FAILED` : '\nAll friends checks passed.');
process.exit(failed ? 1 : 0);

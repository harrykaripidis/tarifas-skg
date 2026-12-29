// Friends-mode reverse proxy: one local HTTP origin in front of the web app and the city server.
//
//   /city, /city/*   -> city server (HTTP + WebSocket upgrade)   e.g. 127.0.0.1:5191
//   everything else  -> web app (Next.js)                        e.g. 127.0.0.1:5180
//
// It exists so that a single public HTTPS tunnel (Cloudflare quick tunnel or serveo.net) can expose both
// servers under one origin. The browser then opens wss://<public-host>/city/thessaloniki and /talk/join on the
// same origin, and both the city server and Next.js see the public hostname in Host / X-Forwarded-Host, which
// their Origin checks require. Bound to 127.0.0.1 only. No dependencies beyond Node's standard library.
import http from 'node:http';
import net from 'node:net';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.PROXY_PORT || 8080);
const WEB_PORT = Number(process.env.WEB_PORT || 5180);
const CITY_PORT = Number(process.env.CITY_PORT || 5191);
const PUBLIC_HOST = (process.env.PUBLIC_HOST || '').split(',')[0].trim(); // e.g. xxxx.trycloudflare.com
const HOST = '127.0.0.1';

const isCity = (url = '') => url === '/city' || url.startsWith('/city/') || url.startsWith('/city?');
const first = (v) => (typeof v === 'string' ? v.split(',')[0].trim() : '');
const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;

// Route prefixes that must never be reachable through friends mode (HTTP or WebSocket): admin, MCP, OAuth,
// discovery and payments. The public tunnel ends at this proxy, so refuse them here as well as keeping their
// keys blank in start-friends.ps1.
const BLOCKED_PREFIXES = ['/admin', '/mcp', '/oauth', '/.well-known', '/pay'];

/**
 * True when a request target resolves to a blocked route. Fails closed on an unparseable/undecodable target.
 * Handles origin-form and absolute-form URLs, repeated percent-encoding, backslashes, repeated slashes,
 * dot segments, letter case and trailing slashes.
 * @param {string} rawUrl
 * @returns {boolean}
 */
export function blocked(rawUrl = '') {
  const raw = String(rawUrl || '/');
  let u;
  try {
    const absolute = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw);
    // Prefix a base explicitly instead of passing a base to new URL(): "//admin" must stay a path, not a host.
    u = absolute ? new URL(raw) : new URL(`http://friends.local${raw.startsWith('/') ? '' : '/'}${raw}`);
  } catch {
    return true;
  }
  let path = u.pathname;
  for (let i = 0; i < 5; i++) {
    let next;
    try {
      next = decodeURIComponent(path);
    } catch {
      return true;
    }
    if (next === path) break;
    path = next;
  }
  path = path.replace(/\\/g, '/');
  const segments = [];
  for (const segment of path.split('/')) {
    if (!segment || segment === '.') continue;
    if (segment === '..') {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  const norm = ('/' + segments.join('/')).toLowerCase();
  return BLOCKED_PREFIXES.some((prefix) => norm === prefix || norm.startsWith(prefix + '/'));
}

// Hop-by-hop headers (RFC 9110): never forwarded end to end.
const HOP = new Set(['connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization', 'proxy-connection', 'te', 'trailer', 'transfer-encoding', 'upgrade']);

/**
 * Builds the headers sent upstream. The important part is Host: the browser's Origin is the public
 * https://<public-host>, so the city server (ours() in server/index.ts) and Next.js (Server Actions,
 * ours() in lib/guard.ts) must see that same hostname. Tunnels that preserve Host (serveo.net) need
 * nothing; Cloudflare may rewrite Host to the local origin, in which case PUBLIC_HOST puts it back.
 */
function upstreamHeaders(req, { upgrade = false } = {}) {
  const out = {};
  for (const [rawKey, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    const k = rawKey.toLowerCase();
    if (HOP.has(k) || k.startsWith('proxy-')) continue;
    out[k] = value;
  }
  const incoming = first(req.headers['x-forwarded-host']) || first(req.headers.host);
  const viaCloudflare = Boolean(req.headers['cf-ray'] || req.headers['cf-connecting-ip'] || req.headers['cdn-loop']);
  let host = incoming;
  if (incoming && !LOCAL_HOST.test(incoming)) host = incoming; // tunnel preserved the public hostname
  else if (PUBLIC_HOST && viaCloudflare) host = PUBLIC_HOST; // Cloudflare rewrote Host: restore the public one
  else if (PUBLIC_HOST && !incoming) host = PUBLIC_HOST;
  if (host) {
    out.host = host;
    out['x-forwarded-host'] = host;
  }
  const tunnelProto = first(req.headers['x-forwarded-proto']);
  out['x-forwarded-proto'] = tunnelProto || (host && !LOCAL_HOST.test(host) ? 'https' : 'http');
  const remote = req.socket.remoteAddress || '';
  const xff = typeof req.headers['x-forwarded-for'] === 'string' ? req.headers['x-forwarded-for'].trim() : '';
  out['x-forwarded-for'] = xff ? (remote ? `${xff}, ${remote}` : xff) : remote;
  if (upgrade) {
    out.connection = 'Upgrade';
    out.upgrade = req.headers.upgrade || 'websocket';
  }
  return out;
}

function responseHeaders(upstream) {
  const out = {};
  for (const [rawKey, value] of Object.entries(upstream.headers)) {
    if (value === undefined) continue;
    const k = rawKey.toLowerCase();
    if (HOP.has(k) || k.startsWith('proxy-')) continue;
    out[k] = value;
  }
  return out;
}

const log = (...args) => console.log(new Date().toISOString(), '[proxy]', ...args);

const server = http.createServer((req, res) => {
  const url = req.url || '/';
  if (url === '/__friends/ping') {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    res.end(JSON.stringify({ ok: true, service: 'friends-proxy', public: PUBLIC_HOST || null, webPort: WEB_PORT, cityPort: CITY_PORT }));
    return;
  }
  if (blocked(url)) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
    res.end('Not found');
    return;
  }
  const city = isCity(url);
  const port = city ? CITY_PORT : WEB_PORT;
  let headers;
  try {
    headers = upstreamHeaders(req);
  } catch (e) {
    res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('bad request');
    return;
  }
  const up = http.request({ host: HOST, port, method: req.method, path: url, headers, setHost: false, agent: false }, (ur) => {
    res.writeHead(ur.statusCode || 502, responseHeaders(ur));
    ur.pipe(res);
    ur.on('error', () => res.destroy());
  });
  up.on('error', (e) => {
    if (!res.headersSent) {
      res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
      res.end(`friends proxy: ${city ? 'city server' : 'web app'} on 127.0.0.1:${port} is not reachable (${e.code || e.message})`);
    } else {
      res.destroy();
    }
  });
  req.on('error', () => up.destroy());
  res.on('close', () => {
    if (!res.writableEnded) up.destroy();
  });
  req.pipe(up);
});

// WebSocket upgrades (the city line): raw TCP pipe after writing the HTTP/1.1 upgrade request upstream.
server.on('upgrade', (req, socket, head) => {
  socket.on('error', () => socket.destroy());
  const url = req.url || '/';
  if (blocked(url) || !isCity(url)) {
    socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\nContent-Length: 0\r\n\r\n');
    return;
  }
  let headers;
  try {
    headers = upstreamHeaders(req, { upgrade: true });
  } catch {
    socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\nContent-Length: 0\r\n\r\n');
    return;
  }
  const up = net.connect(CITY_PORT, HOST, () => {
    const lines = [`${req.method || 'GET'} ${url} HTTP/1.1`];
    for (const [k, v] of Object.entries(headers)) {
      if (Array.isArray(v)) for (const item of v) lines.push(`${k}: ${item}`);
      else lines.push(`${k}: ${v}`);
    }
    up.write(`${lines.join('\r\n')}\r\n\r\n`);
    if (head && head.length) up.write(head);
    up.pipe(socket);
    socket.pipe(up);
  });
  up.on('error', () => {
    if (socket.writable) socket.end('HTTP/1.1 502 Bad Gateway\r\nConnection: close\r\nContent-Length: 0\r\n\r\n');
    socket.destroy();
  });
  socket.on('close', () => up.destroy());
  up.on('close', () => socket.destroy());
});

server.on('clientError', (err, socket) => {
  if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
  else socket.destroy();
});
server.keepAliveTimeout = 65_000;
server.headersTimeout = 70_000;
server.requestTimeout = 0; // let long uploads/downloads and streams finish; the city server has its own limits

const isMain = (() => {
  try {
    return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();

if (isMain) {
  server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') console.error(`[proxy] port ${PORT} is already in use`);
    else console.error('[proxy] error:', e.message);
    process.exit(1);
  });
  server.listen(PORT, HOST, () => {
    log(`listening on http://${HOST}:${PORT} -> web :${WEB_PORT}, city :${CITY_PORT}, public host: ${PUBLIC_HOST || '(from Host header)'}`);
  });
  for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(0));
}

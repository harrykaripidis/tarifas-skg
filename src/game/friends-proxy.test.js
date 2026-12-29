// Tests for the friends-mode proxy denylist: pure helper checks plus a spawn of proxy.mjs with fake upstreams.
//   npx tsx --no-wasm-code-gc --test src/game/friends-proxy.test.js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { blocked } from '../../friends/proxy.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const PROXY = join(HERE, '../../friends/proxy.mjs');

test('blocked() refuses admin, mcp, oauth, well-known and pay routes in all encodings', () => {
  const refused = [
    '/admin', '/admin/', '/admin/login', '/admin/live?x=1',
    '/ADMIN', '/Admin/Login', '/mcp', '/mcp/', '/MCP',
    '/oauth', '/oauth/authorize', '/OAUTH/token',
    '/.well-known/openid-configuration', '/.well-known/oauth-protected-resource',
    '/pay', '/pay/', '/pay/start', '/pay/hook', '/PAY/Back?x=1',
    '//admin', '///admin/login', '/./admin', '/foo/../admin', '/foo/%2e%2e/admin',
    '/%61dmin', '/%61%64%6d%69%6e/login', '/%252fadmin', '/%2fadmin', '/admin%2f',
    '/admin%2Flogin', '/%2e%2e/admin', '/x/%2e%2e/%2e%2e/pay',
    'http://example.test/admin/login', 'https://example.test/pay/start?x=1',
    '/\\admin', '/%5cadmin', '/admin?next=/thessaloniki', '/admin#fragment',
  ];
  for (const url of refused) assert.equal(blocked(url), true, `should block ${url}`);
  for (const url of ['/%', '/%zz', '/admin%']) assert.equal(blocked(url), true, `should fail closed on ${url}`);
});

test('blocked() allows game, city, talk and public pages', () => {
  const allowed = [
    '/', '/thessaloniki', '/thessaloniki?serveo-skip-browser-warning=true',
    '/thessaloniki/pieces/first.json', '/thessaloniki/map/graph.json', '/thessaloniki/c',
    '/city', '/city?x=1', '/city/', '/city/thessaloniki',
    '/talk/join', '/talk/status', '/talk/keys', '/talk/turn', '/filoi', '/odigos', '/aporrito', '/oroi',
    '/_next/static/chunks/app.js', '/favicon.ico', '/__friends/ping',
    '/administrator', '/mcp-other', '/payday', '/oauth2', '/.well-known-other', '/not-admin',
    '/f/ABC-1234', '/prompts?city=thessaloniki', '/live?city=thessaloniki',
  ];
  for (const url of allowed) assert.equal(blocked(url), false, `should allow ${url}`);
});

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const port = s.address().port;
      s.close((e) => (e ? reject(e) : resolve(port)));
    });
  });
}

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
  });
}

function closeServer(server) {
  return new Promise((resolve) => {
    server.close(() => resolve());
    server.closeAllConnections?.();
  });
}

function upgradeStatus(port, path) {
  return new Promise((resolve, reject) => {
    const sock = net.connect(port, '127.0.0.1', () => {
      sock.write(
        `GET ${path} HTTP/1.1\r\nHost: 127.0.0.1:${port}\r\nConnection: Upgrade\r\nUpgrade: websocket\r\n` +
        'Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n',
      );
    });
    let data = '';
    sock.setTimeout(3000, () => { sock.destroy(); reject(new Error(`timeout waiting for ${path}`)); });
    sock.on('data', (chunk) => {
      data += chunk.toString('latin1');
      const match = data.match(/^HTTP\/1\.1 (\d+)/);
      if (match) { sock.destroy(); resolve(Number(match[1])); }
    });
    sock.on('error', reject);
  });
}

test('proxy blocks HTTP and WebSocket upgrades without forwarding, and still forwards allowed routes', async (t) => {
  const hits = { web: [], city: [] };
  const web = http.createServer((req, res) => {
    hits.web.push(req.url);
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end(`web:${req.url}`);
  });
  const city = http.createServer((req, res) => {
    hits.city.push(req.url);
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ open: true, url: req.url }));
  });
  city.on('upgrade', (req, socket) => {
    hits.city.push(`upgrade:${req.url}`);
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n\r\n');
    socket.end();
  });
  const webPort = await listen(web);
  const cityPort = await listen(city);
  const proxyPort = await freePort();

  const child = spawn(process.execPath, [PROXY], {
    cwd: join(HERE, '..'),
    env: { ...process.env, PROXY_PORT: String(proxyPort), WEB_PORT: String(webPort), CITY_PORT: String(cityPort), PUBLIC_HOST: '' },
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  let stderr = '';
  child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });

  t.after(async () => {
    child.kill();
    await Promise.all([closeServer(web), closeServer(city)]);
  });

  const base = `http://127.0.0.1:${proxyPort}`;
  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) {
    try {
      const r = await fetch(`${base}/__friends/ping`);
      ready = r.ok;
    } catch {}
    if (!ready) await new Promise((r) => setTimeout(r, 50));
  }
  assert.ok(ready, `proxy did not start: ${stderr}`);

  for (const path of ['/admin', '/admin/login', '/mcp', '/oauth/authorize', '/.well-known/openid-configuration', '/pay', '/pay/start', '/ADMIN', '/%61dmin', '//admin']) {
    const r = await fetch(`${base}${path}`);
    assert.equal(r.status, 404, `HTTP ${path}`);
    assert.equal(await r.text(), 'Not found', `HTTP body ${path}`);
    assert.doesNotMatch(r.headers.get('content-type') || '', /text\/html/i, `HTTP type ${path}`);
  }
  assert.deepEqual(hits.web, [], 'blocked HTTP requests must not reach the web app');
  for (const path of ['/admin', '/admin/login', '/mcp', '/oauth/authorize', '/.well-known/openid-configuration', '/pay/hook', '/%61dmin', '/PAY/start']) {
    assert.equal(await upgradeStatus(proxyPort, path), 404, `WebSocket ${path}`);
  }
  assert.deepEqual(hits.web, [], 'blocked WebSocket requests must not reach the web app');

  const game = await fetch(`${base}/thessaloniki`);
  assert.equal(game.status, 200);
  assert.equal(await game.text(), 'web:/thessaloniki');
  const cityRes = await fetch(`${base}/city?x=1`);
  assert.equal(cityRes.status, 200);
  assert.deepEqual(await cityRes.json(), { open: true, url: '/city?x=1' });
  assert.equal(await upgradeStatus(proxyPort, '/city/thessaloniki'), 101);
  assert.deepEqual(hits.web, ['/thessaloniki']);
  assert.deepEqual(hits.city, ['/city?x=1', 'upgrade:/city/thessaloniki']);
});


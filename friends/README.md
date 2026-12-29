# Friends mode (free multiplayer over the internet)

Play Tarifas Thessaloniki together with friends: everyone drives in the **same city** (you see each other's cabs,
share the traffic, the queue and the licences). Free, no accounts, no paid plans. Everything runs on this PC and
is shared through a free temporary HTTPS tunnel.

## Start it

Double-click **`start-friends.bat`** in the repository root (or run it from a terminal).

It will:

1. Check Node.js 24 and install dependencies if missing. Generate the map pieces and build the web app when
   missing **or stale** (if the map or source files changed since the last build, e.g. after a pull/merge); later
   runs are quick.
2. Bring two small local databases up to date with the app's migrations (safe to run every start):
   `.data\db` (web app) and `.data\city-db` (city server). PGlite only allows one process per folder, so they are
   kept apart. `.data\db` is never opened by the city server. The radio switch is then stored in `.data\db`
   (`friends/seed-radio.mjs`) so the web app's `/talk/status` matches the city server (`on` by default, `off`
   with `-NoRadio`).
3. Start a free public tunnel (no paid plan):
   - **Tailscale Funnel** (recommended, stable): if Tailscale is installed and logged in, the script runs
     `tailscale funnel --yes --bg 8080` and uses the fixed address `https://<pc>.<tailnet>.ts.net` (here
     `https://tarifas-skg.tailbe926f.ts.net`). It does not expire and does not change between runs. One-time setup:
     install Tailscale, `tailscale up --hostname=tarifas-skg --unattended`, sign in in the browser, and enable Funnel
     for the tailnet at the printed `https://login.tailscale.com/f/funnel?...` link. When friends mode stops it resets
     the Funnel config.
   - **Cloudflare quick tunnel** via `cloudflared.exe` (downloaded once into `friends\.cache\`, about 55 MB, from
     Cloudflare's official GitHub release) if Tailscale is not available. The `https://<random>.trycloudflare.com`
     address is temporary.
   - **serveo.net** over SSH (`https://<random>.serveousercontent.com`) as the last fallback. Anonymous serveo tunnels
     **expire after 10 minutes** (serveo's documented policy), so only use `-Tunnel serveo` for a quick test.
     (localhost.run was tested and rejected: it worked for plain pages but stalled the 10-per-second city WebSocket
     stream, so it is not used.)
4. Start the local pieces:
   - web app (Next.js production server, `127.0.0.1:5180`, `SITE_URL=https://<tunnel>`)
   - Thessaloniki city server (`127.0.0.1:5191`, `CITY_ID=thessaloniki`, `LOCAL_DB=.data/city-db`)
   - local reverse proxy (`127.0.0.1:8080`, `friends/proxy.mjs`): `/city` and `/city/*` (HTTP + WebSocket) go to the
     city server, everything else goes to the web app, so one HTTPS origin serves both.
5. Check the public link end to end (`friends/selftest.mjs`: `/` -> 307 `/thessaloniki`, page 200, city open,
   `/admin`, `/mcp`, `/oauth`, `/.well-known` and `/pay` refused with 404, `/talk/status` and `/oroi` still allowed,
   two simulated players get a cookie from `/talk/join`, join over `wss://<tunnel>/city/thessaloniki`, get a
   licence, see the walkie-talkie radio advertised in the city's `set` message (unless `-NoRadio`), and leave again).
6. Print the link to share, e.g. `https://<random>.trycloudflare.com/thessaloniki`, and open it in your browser.

**Keep the window open while you play.** Press **Ctrl+C** to stop everything (web, city, proxy, tunnel).

## What friends need

Nothing to install. They open the shared `https://.../thessaloniki` link in any modern browser (phone or PC) and
drive. No account, no signup, no app. The link works for people outside your Wi-Fi.

## Options

```
start-friends.bat                          auto: Tailscale Funnel if logged in, else Cloudflare/serveo
start-friends.bat -Tunnel tailscale        stable https://<pc>.<tailnet>.ts.net URL via Tailscale Funnel (recommended)
start-friends.bat -Tunnel cloudflared      force Cloudflare quick tunnel (wait up to 10 minutes for its DNS)
start-friends.bat -Tunnel serveo           force serveo.net over SSH (anonymous tunnels expire after 10 minutes)
start-friends.bat -Tunnel none             local only: http://localhost:8080/thessaloniki
start-friends.bat -Licences 40             more than the default 20 drivers at once (max 150 in the game)
start-friends.bat -NoRadio                 turn the walkie-talkie radio off (local play without voice)
start-friends.bat -NoOpen                  do not open the browser automatically
start-friends.bat -SkipCheck               skip the end-to-end self-check before printing the link
start-friends.bat -Stop                    stop a leftover session (e.g. after its window was closed by force)
```

Ports can be changed with `-ProxyPort`, `-WebPort`, `-CityPort` (defaults 8080, 5180, 5191).

The script uses PowerShell (`pwsh` if installed, otherwise Windows PowerShell 5.1) and Node.js 24+.

## Limits to know

- **Your PC must stay on** with the friends window open; it is the server. If it sleeps or closes, the link dies.
- **The link depends on the tunnel.** With Tailscale Funnel the address is fixed (`https://tarifas-skg.tailbe926f.ts.net`)
  and does not change between runs; it only works while this PC is on with friends mode running. Cloudflare quick
  tunnels and serveo get a new random address every run, and anonymous serveo tunnels expire after 10 minutes.
  Free tunnels have no uptime guarantee.
- **Tailscale Funnel is in beta and is free on the Personal plan.** One-time setup is needed (install, log in, enable
  Funnel for the tailnet). If Funnel is not enabled the script falls back to Cloudflare/serveo automatically.
- **Cloudflare quick tunnels are having DNS delays right now** (new `trycloudflare.com` names can take minutes to
  appear, see [cloudflared#1835](https://github.com/cloudflare/cloudflared/issues/1835)). The script waits 45 s for
  Cloudflare and then uses serveo.net instead, so you still get a working link in under a minute. Use
  `-Tunnel serveo` to skip the Cloudflare wait, or `-Tunnel cloudflared` to insist on Cloudflare.
- **serveo.net links carry `?serveo-skip-browser-warning=true`** at the end. Serveo shows a "Continue to Site"
  warning page to browsers on free tunnels; that parameter is exactly what its button sends, so the first visit sets
  a cookie and goes straight to `/thessaloniki` without the warning page. Keep the parameter when you share the link.
  Cloudflare links have no such parameter.
- **Only the Thessaloniki city is exposed** (the fork's front door). The Vercel deployment
  (`https://tarifas-skg.vercel.app`) is unchanged and stays solo-only, because Vercel cannot host the WebSocket city
  server.
- **Core multiplayer works**: shared city, seeing other cabs, traffic, licences/queue, taxi ranks, bump/fault,
  saved player progress in the local database. Extras that depend on the production Postgres or paid AI keys
  (paid passes/codes, leaderboard sync, admin settings) are off or limited in friends mode.
- **Sensitive keys and routes are off in friends mode.** The launcher blanks `ANTHROPIC_API_KEY`,
  `ELEVENLABS_API_KEY`, `TYPESAFE_API_KEY`, `TWITCH_CLIENT_ID`, `TWITCH_CLIENT_SECRET`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `STRIPE_SECRET_KEY`,
  `STRIPE_WEBHOOK_SECRET`, `STRIPE_PUBLISHABLE_KEY`, `RESEND_API_KEY`, `INSTAGRAM_TOKEN` and `SELLER` (plus
  `ANTHROPIC_AUTH_TOKEN` and other Anthropic credential variables, with `ANTHROPIC_CONFIG_DIR` pointed at the
  empty `.data\friends-empty` folder) in the web app, city server and build, even when `.env.keys` on this PC
  has them. `lib/keys.ts` treats an environment variable that is set to an empty string as authoritative, so
  `.env.keys` is ignored for friends mode: paid AI passengers/voice/moderation, admin login, emails, Instagram,
  payments and seller details stay disabled. `SESSION_SECRET` is blank too, so web and city use only the generated
  `.data\secret` and production signing secrets/cookies are not reused. (Players may still use the game's own-key
  option with their own keys, which live only in their browser's sealed cookie.)
- **The friends proxy blocks `/admin`, `/mcp`, `/oauth`, `/.well-known` and `/pay` (and everything under them)
  with 404, for both HTTP requests and WebSocket upgrades.** The check normalises letter case, duplicate slashes,
  dot segments and percent-encoding, so mixed-case or encoded variants are refused too and never reach Next.js.
  The routes friends need (`/thessaloniki`, `/talk/*` for join/status, `/filoi`, `/odigos`, `/aporrito`, `/oroi`,
  `/city*`, map pieces and static files) stay open. `start-friends.bat -Tunnel none` still uses the same proxy,
  so these routes are blocked there too. Local development with `npm run dev` does not use this proxy or the
  blanked env, so `.env.keys` and `/admin` keep working normally for the developer.
- **Walkie-talkie radio («ασύρματος») is ON by default** in friends mode: live push-to-talk voice between drivers
  in the same city. Hold **C** (or the touch button on phones) to talk, **L** switches the radio on/off, **Tab**
  (or the on-screen switch) cycles channels. The script starts the city with `CITY_RADIO=1`, `CITY_SECOND=on`
  (Channel 2 «Κουβέντα» always available) and `CITY_VETERANS=1` (Channel 3 open to every driver, since there is no
  database to earn veteran status). It also seeds the radio timestamp into the web database so the menu's
  listen-only «Ear» button and the radio privacy text appear. There is **no AI moderation, recording or transcript**
  in friends mode (`moderate`/`tape` stay off; no paid keys are needed). Browsers only allow microphone access on
  HTTPS links (`https://...`) or on `http://localhost`; on plain `http://` other than localhost the push-to-talk
  button is not usable. Pass `-NoRadio` to turn the radio off (local play without voice); the in-game city is
  then started with radio off and `/talk/status` hides the radio. The city otherwise runs with its default
  settings (20 licences).
- The web app's `SITE_URL` is set to the https tunnel, so the player cookie is marked `Secure`; it works on the
  https link (and on `http://localhost` in Chromium-based browsers). If you use `-Tunnel none`, `SITE_URL` is
  `http://localhost:8080` and the cookie is a normal one.
- Friends mode always forces `DATABASE_URL=""` for its processes, so a real Postgres in `.env.keys` is ignored and
  the local PGlite folders are used. `SESSION_SECRET` is blanked as well, so web and city server both use the
  generated `.data\secret` (created on first start), which is what makes player cookies valid in the city.
- First run of `cloudflared.exe` may trigger a Windows SmartScreen/antivirus prompt (it is Cloudflare's official
  binary). Nothing else is downloaded.

## Files

| File | What it is |
| --- | --- |
| `start-friends.bat` | double-click launcher (calls `friends\start-friends.ps1`) |
| `friends/start-friends.ps1` | the orchestrator: checks, tunnel, services, readiness checks, link, cleanup |
| `friends/proxy.mjs` | local reverse proxy (HTTP + WebSocket upgrade) in front of web and city servers; refuses `/admin`, `/mcp`, `/oauth`, `/.well-known` and `/pay` |
| `src/game/friends-proxy.test.js` | tests for the proxy route denylist and forwarding (`npx tsx --no-wasm-code-gc --test src/game/friends-proxy.test.js`) |
| `friends/selftest.mjs` | end-to-end check through the local proxy or the public tunnel URL (blocked routes, allowed routes, radio advertisement when `EXPECT_RADIO=1`) |
| `friends/seed-radio.mjs` | writes the `radio` setting (`on`/`off`) into the web database `.data\db` before the web app starts |
| `friends/watch.mjs` | detached watchdog: if the friends window is closed by force, stops the children and turns the tunnel off |
| `friends/with-env.mjs` | tiny launcher so empty env vars (like `DATABASE_URL=""` and the disabled keys) reach the child processes |
| `friends/.cache/` | downloaded `cloudflared.exe`, SSH known_hosts files, `run.json` (ignored by git) |
| `friends/.logs/` | logs of web, city, proxy and tunnel for the current/last run (ignored by git) |

## If something goes wrong

- Logs are in `friends\.logs\` (`web.out.log`, `web.err.log`, `city.*.log`, `proxy.*.log`, `tunnel.*.log`).
- "Port already in use": close the other program on 5180/5191/8080, or run `start-friends.bat -Stop` to stop a
  leftover friends session.
- Test the current stack manually: `node friends\selftest.mjs http://127.0.0.1:8080` (local) or
  `node friends\selftest.mjs https://<tunnel>`.
- The public link can be reused locally on this PC as `http://localhost:8080/thessaloniki`.

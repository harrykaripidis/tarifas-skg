#requires -Version 5.1
<#
  Tarifas Thessaloniki - Friends mode (free multiplayer over the internet)

  Starts everything on this PC:
    - the web app            (Next.js, 127.0.0.1:5180, its own PGlite DB in .data\db)
    - the Thessaloniki city  (127.0.0.1:5191, its own PGlite DB in .data\city-db)
    - a small local proxy    (127.0.0.1:8080): /city* -> city server, everything else -> web app
    - a free public tunnel   (Cloudflare quick tunnel via cloudflared.exe, or serveo.net over SSH as fallback)

  and prints one https link to send to friends. No accounts, no paid plans. Keep the window open while
  playing; press Ctrl+C to stop everything. Run with -Stop to clean up a previous session whose window was
  closed by force.

  The walkie-talkie radio («ασύρματος», push-to-talk voice between drivers) is ON by default in friends mode:
  hold C to talk, L turns it on/off, Tab switches channels (Channel 2 «Κουβέντα» and Channel 3 for veterans
  are open to everybody). Use -NoRadio for local play without it.

  Examples:
    start-friends.bat                          (auto: Tailscale Funnel if logged in, else Cloudflare/serveo)
    start-friends.bat -Tunnel tailscale        (stable https://<pc>.<tailnet>.ts.net URL via Tailscale Funnel, free)
    start-friends.bat -Tunnel serveo           (force serveo.net over SSH; anonymous tunnels expire after 10 min!)
    start-friends.bat -Tunnel cloudflared      (force Cloudflare quick tunnel, wait as long as needed)
    start-friends.bat -Tunnel none             (local only: http://localhost:8080/thessaloniki)
    start-friends.bat -NoRadio                 (no walkie-talkie radio; local play without voice)
    start-friends.bat -NoOpen                  (do not open the browser automatically)
    start-friends.bat -Stop                    (stop a leftover session)
#>
[CmdletBinding()]
param(
  [int]$ProxyPort = 8080,
  [int]$WebPort = 5180,
  [int]$CityPort = 5191,
  [ValidateSet('auto', 'tailscale', 'cloudflared', 'serveo', 'none')]
  [string]$Tunnel = 'auto',
  [int]$TunnelWait = 45,
  [int]$Licences = 0,
  [switch]$NoTunnel,
  [switch]$NoRadio,
  [switch]$NoOpen,
  [switch]$SkipCheck,
  [switch]$Stop
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
try { [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12 } catch {}

$FriendsDir = $PSScriptRoot
$Root = Split-Path -Parent $FriendsDir
$CacheDir = Join-Path $FriendsDir '.cache'
$LogDir = Join-Path $FriendsDir '.logs'
$RunFile = Join-Path $CacheDir 'run.json'
$LockFile = Join-Path $CacheDir 'start.lock'
$CloudflaredExe = Join-Path $CacheDir 'cloudflared.exe'
$CloudflaredUrl = 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe'
$Launcher = Join-Path $FriendsDir 'with-env.mjs'
$Selftest = Join-Path $FriendsDir 'selftest.mjs'
$NoKeysDir = Join-Path $Root '.data\friends-empty' # empty ANTHROPIC_CONFIG_DIR: no host Claude login in friends mode

Set-Location -LiteralPath $Root
New-Item -ItemType Directory -Force -Path $CacheDir, $LogDir, $NoKeysDir | Out-Null

# Secret/personal environment variables that must be present but empty in friends-mode services. lib/keys.ts
# treats a variable that is set but empty as authoritative, so .env.keys on this PC cannot leak into the public
# tunnel: no paid AI, admin login, Stripe, email, Instagram or seller details. SESSION_SECRET is cleared too, so
# web and city use only the generated .data\secret. ANTHROPIC_CONFIG_DIR points at an empty folder so the Anthropic
# SDK cannot pick up a Claude login from the host either.
$FriendsBlankEnv = @(
  'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN', 'ANTHROPIC_BASE_URL',
  'ANTHROPIC_FEDERATION_RULE_ID', 'ANTHROPIC_IDENTITY_TOKEN', 'ANTHROPIC_IDENTITY_TOKEN_FILE',
  'ANTHROPIC_ORGANIZATION_ID', 'ANTHROPIC_PROFILE',
  'ELEVENLABS_API_KEY', 'TYPESAFE_API_KEY', 'TWITCH_CLIENT_ID', 'TWITCH_CLIENT_SECRET',
  'ADMIN_PASSWORD', 'SESSION_SECRET',
  'STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET', 'STRIPE_PUBLISHABLE_KEY',
  'RESEND_API_KEY', 'INSTAGRAM_TOKEN', 'SELLER'
)
function Set-FriendsSafeEnv {
  param([hashtable]$EnvVars)
  foreach ($name in $FriendsBlankEnv) { $EnvVars[$name] = '' }
  $EnvVars['ANTHROPIC_CONFIG_DIR'] = $NoKeysDir
  return $EnvVars
}

$script:Children = New-Object System.Collections.Generic.List[hashtable]
$script:SessionId = [guid]::NewGuid().ToString('N')
$script:StartLock = $null

function Say([string]$Message, [string]$Color = 'Gray') { Write-Host $Message -ForegroundColor $Color }
function Step([string]$Message) { Write-Host "==> $Message" -ForegroundColor Cyan }

# One launcher per checkout at a time, before anything touches the databases or map files. The lock is an open
# file handle (FileShare.Read): Windows releases it automatically if the process dies, so a stale start.lock
# left by a killed window never blocks the next try. Two simultaneous starts cannot pass this point.
function Enter-StartLock {
  $stream = $null
  try {
    $stream = [System.IO.File]::Open($LockFile, [System.IO.FileMode]::OpenOrCreate, [System.IO.FileAccess]::ReadWrite, [System.IO.FileShare]::Read)
  } catch {
    $who = ''
    try {
      $fs = [System.IO.File]::Open($LockFile, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
      try {
        $sr = New-Object System.IO.StreamReader($fs)
        $txt = $sr.ReadToEnd()
        $sr.Dispose()
      } finally { $fs.Dispose() }
      if ($txt) { $who = ($txt.Trim() -replace '\s+', ' ') }
    } catch {}
    $message = 'Another friends mode start is already in progress'
    if ($who) { $message += " ($who)" }
    throw "$message. Wait for it to finish, then try again."
  }
  $script:StartLock = $stream
  try {
    $info = "pid=$PID session=$($script:SessionId) started=$((Get-Date).ToString('o'))`n"
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($info)
    $stream.SetLength(0)
    $stream.Write($bytes, 0, $bytes.Length)
    $stream.Flush()
  } catch {}
}

function Exit-StartLock {
  if ($script:StartLock) {
    try { $script:StartLock.Dispose() } catch {}
    $script:StartLock = $null
    try { Remove-Item -LiteralPath $LockFile -Force -ErrorAction SilentlyContinue } catch {}
  }
}

function Test-PortBusy([int]$Port) {
  foreach ($addr in @('127.0.0.1', '::1')) {
    $client = New-Object System.Net.Sockets.TcpClient
    try {
      $task = $client.ConnectAsync($addr, $Port)
      if ($task.Wait(300) -and $client.Connected) { return $true }
    } catch {
    } finally {
      try { $client.Close() } catch {}
    }
  }
  return $false
}

function Save-RunState {
  $pids = [ordered]@{}
  foreach ($c in $script:Children) {
    if ($c.Process -and -not $c.Process.HasExited) { $pids[$c.Name] = $c.Process.Id }
  }
  $state = [ordered]@{ sessionId = $script:SessionId; startedAt = (Get-Date).ToString('o'); root = $Root; owner = $PID; pids = $pids }
  $tmp = "$RunFile.$PID.tmp"
  try {
    $json = $state | ConvertTo-Json -Depth 5
    [System.IO.File]::WriteAllText($tmp, $json, (New-Object System.Text.UTF8Encoding($false)))
    for ($i = 0; $i -lt 3; $i++) {
      try { Move-Item -LiteralPath $tmp -Destination $RunFile -Force -ErrorAction Stop; break }
      catch { if ($i -eq 2) { throw }; Start-Sleep -Milliseconds 50 }
    }
  } catch {
    try { Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue } catch {}
  }
}

function Test-RunStateOwned {
  if (-not (Test-Path -LiteralPath $RunFile)) { return $false }
  try {
    $st = Get-Content -LiteralPath $RunFile -Raw -ErrorAction Stop | ConvertFrom-Json
    return [bool]($st -and $st.sessionId -and $st.sessionId -eq $script:SessionId)
  } catch { return $false }
}

function Remove-RunStateIfOwned {
  if (Test-RunStateOwned) { Remove-Item -LiteralPath $RunFile -Force -ErrorAction SilentlyContinue }
}

function Stop-ChildProcess($child) {
  if (-not $child) { return }
  try { [void]$script:Children.Remove($child) } catch {}
  $p = $child.Process
  if ($p) {
    $exited = $false
    try { $exited = $p.HasExited } catch { $exited = $true }
    if (-not $exited) {
      try { & taskkill.exe /PID $p.Id /T /F *> $null } catch {}
      try { if (-not $p.HasExited) { & taskkill.exe /PID $p.Id /T /F *> $null } } catch {}
      try { $null = $p.WaitForExit(3000) } catch {}
    }
  }
  Save-RunState
}

function Stop-AllChildren {
  for ($i = $script:Children.Count - 1; $i -ge 0; $i--) {
    $child = $script:Children[$i]
    $p = $child.Process
    if ($p) {
      $exited = $false
      try { $exited = $p.HasExited } catch { $exited = $true }
      if (-not $exited) {
        try { & taskkill.exe /PID $p.Id /T /F *> $null } catch {}
      }
    }
  }
  $script:Children.Clear()
}

function Invoke-Stop {
  $ts = $null
  $cmd = Get-Command tailscale -ErrorAction SilentlyContinue
  if ($cmd) { $ts = $cmd.Source } elseif (Test-Path -LiteralPath 'C:\Program Files\Tailscale\tailscale.exe') { $ts = 'C:\Program Files\Tailscale\tailscale.exe' }
  $funnelOn = $false
  if ($ts) { try { $funnelOn = ((& $ts funnel status 2>&1 | Out-String) -match 'Funnel on') } catch {} }
  $stopFunnel = {
    if ($funnelOn) {
      try { & $ts funnel reset *> $null } catch {}
      Say 'Turned off the Tailscale Funnel (the public link no longer answers).' 'Green'
    }
  }
  if (-not (Test-Path -LiteralPath $RunFile)) {
    & $stopFunnel
    Say "No friends session is recorded as running." 'Yellow'
    return
  }
  $state = Get-Content -LiteralPath $RunFile -Raw | ConvertFrom-Json
  $killed = 0
  $pids = @()
  foreach ($prop in $state.pids.PSObject.Properties) { $pids += @{ Name = $prop.Name; Id = [int]$prop.Value } }
  Remove-Item -LiteralPath $RunFile -Force -ErrorAction SilentlyContinue
  foreach ($entry in $pids) {
    $p = Get-Process -Id $entry.Id -ErrorAction SilentlyContinue
    if ($p -and ($p.ProcessName -in @('node', 'cloudflared', 'ssh', 'cloudflared.exe'))) {
      try { & taskkill.exe /PID $entry.Id /T /F *> $null } catch {}
      $killed++
    }
  }
  & $stopFunnel
  Say "Stopped $killed friends-mode process(es)." 'Green'
}

if ($Stop) {
  Invoke-Stop
  exit 0
}

function Start-Child {
  param(
    [string]$Name,
    [string]$FilePath,
    [string[]]$ArgumentList,
    [string]$LogBase = $Name,
    [string]$StdinFile = ''
  )
  $out = Join-Path $LogDir "$LogBase.out.log"
  $err = Join-Path $LogDir "$LogBase.err.log"
  Remove-Item -LiteralPath $out, $err -Force -ErrorAction SilentlyContinue
  $sp = @{
    FilePath = $FilePath; ArgumentList = $ArgumentList; WorkingDirectory = $Root; PassThru = $true
    WindowStyle = 'Hidden'; RedirectStandardOutput = $out; RedirectStandardError = $err
  }
  if ($StdinFile) { $sp.RedirectStandardInput = $StdinFile }
  $p = Start-Process @sp
  $child = @{ Name = $Name; Process = $p; Out = $out; Err = $err }
  $script:Children.Add($child)
  Save-RunState
  return $child
}

function ConvertTo-Spec([string]$Cmd, [string[]]$CmdArgs, [hashtable]$EnvVars, [bool]$UseShell = $false) {
  $spec = @{ cmd = $Cmd; args = @($CmdArgs); env = $EnvVars; shell = $UseShell } | ConvertTo-Json -Depth 6 -Compress
  return [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes($spec))
}

# Runs a command in the foreground with extra env vars (including empty ones), output on this console.
function Invoke-WithEnv {
  param([string]$Cmd, [string[]]$CmdArgs, [hashtable]$EnvVars, [bool]$UseShell = $false)
  $b64 = ConvertTo-Spec $Cmd $CmdArgs $EnvVars $UseShell
  & node $Launcher $b64 2>&1 | Out-Host
  return $LASTEXITCODE
}

# Starts a Node service in the background; the PID recorded is the wrapper node process, its child is killed with the tree.
function Start-NodeService {
  param([string]$Name, [string[]]$NodeArgs, [hashtable]$EnvVars)
  $b64 = ConvertTo-Spec 'node' $NodeArgs $EnvVars $false
  # relative launcher path: Start-Process joins arguments with spaces and the repo path may contain spaces
  return Start-Child -Name $Name -FilePath 'node' -ArgumentList @('friends/with-env.mjs', $b64) -LogBase $Name
}

function Read-LogText($child) {
  $text = ''
  foreach ($f in @($child.Out, $child.Err)) {
    if (Test-Path -LiteralPath $f) {
      try { $text += "`n" + (Get-Content -LiteralPath $f -Raw -ErrorAction SilentlyContinue) } catch {}
    }
  }
  return $text
}

function Get-ChildExitTail($child) {
  $lines = @()
  foreach ($f in @($child.Err, $child.Out)) {
    if (Test-Path -LiteralPath $f) {
      $t = Get-Content -LiteralPath $f -Tail 6 -ErrorAction SilentlyContinue
      if ($t) { $lines += $t }
    }
  }
  return ($lines -join ' | ')
}

function Wait-TunnelUrl($child, [string]$Pattern, [int]$TimeoutSec) {
  $deadline = (Get-Date).AddSeconds($TimeoutSec)
  while ((Get-Date) -lt $deadline) {
    if ($child.Process.HasExited) {
      throw "The tunnel process exited (code $($child.Process.ExitCode)). $(Get-ChildExitTail $child)"
    }
    foreach ($f in @($child.Out, $child.Err)) {
      if (Test-Path -LiteralPath $f) {
        try {
          $m = Select-String -LiteralPath $f -Pattern $Pattern -AllMatches -ErrorAction SilentlyContinue | Select-Object -First 1
          if ($m) { return $m.Matches[0].Value.Trim().TrimEnd('.', ',', ')') }
        } catch {}
      }
    }
    Start-Sleep -Milliseconds 400
  }
  return $null
}

function Test-DohPublished([string]$HostName) {
  foreach ($endpoint in @("https://dns.google/resolve?name=$HostName&type=A", "https://cloudflare-dns.com/dns-query?name=$HostName&type=A")) {
    try {
      $r = Invoke-RestMethod -Uri $endpoint -Headers @{ accept = 'application/dns-json' } -TimeoutSec 6 -ErrorAction Stop
      if ($r.Status -eq 0 -and $r.Answer) {
        $answers = @($r.Answer) | Where-Object { $_.type -in 1, 5, 28 }
        if ($answers) { return $true }
      }
    } catch {}
  }
  return $false
}

function Wait-Published($tunnel, [int]$TimeoutSec) {
  $deadline = (Get-Date).AddSeconds($TimeoutSec)
  $shown = Get-Date
  while ((Get-Date) -lt $deadline) {
    if ($tunnel.Provider -ne 'cloudflared') { return $true }
    if ($tunnel.Process.HasExited) { return $false }
    if (Test-DohPublished $tunnel.Host) { return $true }
    if (((Get-Date) - $shown).TotalSeconds -ge 10) {
      $shown = Get-Date
      Say "    still waiting for Cloudflare to publish $($tunnel.Host) in DNS..." 'DarkGray'
    }
    Start-Sleep -Milliseconds 1500
  }
  return $false
}

function Ensure-Cloudflared {
  if (-not (Test-Path -LiteralPath $CloudflaredExe)) {
    Step "Downloading cloudflared.exe (one time, about 55 MB) from Cloudflare's official GitHub release..."
    $tmp = "$CloudflaredExe.download"
    try {
      Invoke-WebRequest -Uri $CloudflaredUrl -OutFile $tmp -UseBasicParsing -TimeoutSec 300 -ErrorAction Stop
      Move-Item -LiteralPath $tmp -Destination $CloudflaredExe -Force
    } catch {
      Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue
      throw "Could not download cloudflared: $($_.Exception.Message)"
    }
  }
  try { & $CloudflaredExe --version *> $null } catch {}
  if ($LASTEXITCODE -ne 0) {
    Remove-Item -LiteralPath $CloudflaredExe -Force -ErrorAction SilentlyContinue
    throw "cloudflared.exe could not run (it was removed, so the next run downloads it again)."
  }
}

function Start-CloudflaredTunnel {
  Ensure-Cloudflared
  Step "Starting Cloudflare quick tunnel (free, no account)..."
  $c = Start-Child -Name 'tunnel' -FilePath $CloudflaredExe -ArgumentList @('tunnel', '--url', "http://127.0.0.1:$ProxyPort", '--no-autoupdate') -LogBase 'tunnel'
  $url = Wait-TunnelUrl -Child $c -Pattern 'https://[a-z0-9-]+\.trycloudflare\.com' -TimeoutSec 40
  if (-not $url) {
    Stop-ChildProcess $c
    throw "cloudflared did not print a trycloudflare.com address within 40 seconds. $(Get-ChildExitTail $c)"
  }
  $c['Url'] = $url
  $c['Host'] = ([uri]$url).Host
  $c['Provider'] = 'cloudflared'
  return $c
}

function Get-TailscaleExe {
  $cmd = Get-Command tailscale -ErrorAction SilentlyContinue
  if ($cmd) { return $cmd.Source }
  $p = 'C:\Program Files\Tailscale\tailscale.exe'
  if (Test-Path -LiteralPath $p) { return $p }
  return $null
}

function Start-TailscaleTunnel {
  $ts = Get-TailscaleExe
  if (-not $ts) { throw "Tailscale is not installed. Install it from https://tailscale.com/download/windows, sign in, then run: tailscale up --hostname=tarifas-skg --unattended" }
  $raw = ''
  try { $raw = (& $ts status --json 2>$null | Out-String) } catch {}
  $st = $null
  try { $st = $raw | ConvertFrom-Json } catch {}
  if (-not $st -or $st.BackendState -ne 'Running') {
    throw "Tailscale is not logged in. Run in a terminal: tailscale up --hostname=tarifas-skg --unattended (sign in at the printed link), then try again."
  }
  $hostName = ([string]$st.Self.DNSName).TrimEnd('.')
  if (-not $hostName) { throw "Tailscale did not report a DNS name for this PC." }
  Step "Enabling Tailscale Funnel for local port $ProxyPort (stable https://$hostName)..."
  $out = (& $ts funnel --yes --bg "$ProxyPort" 2>&1 | Out-String).Trim()
  if ($LASTEXITCODE -ne 0) {
    if ($out -match 'access denied|permission|elevat|admin|administrator') {
      throw "Tailscale Funnel needs an Administrator console on Windows. Run start-friends.bat from a terminal opened as Administrator (right-click Start > Terminal (Admin)), or enable it once in the Tailscale admin console. Details: $out"
    }
    if ($out -match 'funnel.*(not enabled|disabled)|enable.*funnel') {
      $approve = [regex]::Match($out, 'https://login\.tailscale\.com/[^\s]+')
      if ($approve.Success) { try { Start-Process $approve.Value } catch {} }
      throw "Tailscale Funnel is not enabled on your tailnet yet. Approve it at $($approve.Value) (a browser tab was opened), then run start-friends again. Details: $out"
    }
    throw "tailscale funnel failed: $out"
  }
  $script:FunnelEnabled = $true
  $url = "https://$hostName"
  return @{ Name = 'tailscale'; Process = $null; Url = $url; Host = $hostName; Provider = 'tailscale' }
}

function Start-ServeoTunnel {
  $ssh = Get-Command ssh -ErrorAction SilentlyContinue
  if (-not $ssh) { return $null }
  Step "Starting serveo.net tunnel over SSH (free, no account)..."
  $empty = Join-Path $CacheDir 'empty.txt'
  if (-not (Test-Path -LiteralPath $empty)) { [System.IO.File]::WriteAllText($empty, '') }
  # No BatchMode: serveo.net lets anonymous users in through keyboard-interactive with an empty answer; stdin is an
  # empty file, so it cannot hang waiting for a person. ServerAlive* + ExitOnForwardFailure keep the tunnel honest.
  $sshArgs = @(
    '-o', 'StrictHostKeyChecking=accept-new', '-o', 'UserKnownHostsFile=friends/.cache/known_hosts_serveo',
    '-o', 'ServerAliveInterval=30', '-o', 'ServerAliveCountMax=3', '-o', 'ExitOnForwardFailure=yes',
    '-o', 'ConnectTimeout=20', '-R', "80:127.0.0.1:$ProxyPort", 'serveo.net'
  )
  $c = Start-Child -Name 'tunnel' -FilePath $ssh.Source -ArgumentList $sshArgs -LogBase 'tunnel' -StdinFile $empty
  $url = Wait-TunnelUrl -Child $c -Pattern 'https://[a-z0-9-]+(\.[a-z0-9-]+)*\.serveousercontent\.com' -TimeoutSec 30
  if (-not $url) {
    Stop-ChildProcess $c
    return $null
  }
  $c['Url'] = $url
  $c['Host'] = ([uri]$url).Host
  $c['Provider'] = 'serveo'
  return $c
}

function Test-ProxyReady {
  try {
    $r = Invoke-RestMethod -Uri "http://127.0.0.1:$ProxyPort/__friends/ping" -TimeoutSec 5 -ErrorAction Stop
    return ($r.ok -eq $true)
  } catch { return $false }
}
function Test-WebReady {
  try {
    $r = Invoke-WebRequest -Uri "http://127.0.0.1:$ProxyPort/thessaloniki" -UseBasicParsing -TimeoutSec 15 -ErrorAction Stop
    return ($r.StatusCode -eq 200)
  } catch { return $false }
}
function Test-CityReady {
  try {
    $r = Invoke-RestMethod -Uri "http://127.0.0.1:$ProxyPort/city" -TimeoutSec 10 -ErrorAction Stop
    return ($r.open -eq $true)
  } catch { return $false }
}
function Test-PublicReady([string]$Url) {
  try {
    $r = Invoke-RestMethod -Uri "$Url/city" -UserAgent 'tarifas-friends-check' -Headers @{ accept = 'application/json' } -TimeoutSec 12 -ErrorAction Stop
    return ($r.open -eq $true)
  } catch { return $false }
}

function Wait-For {
  param([string]$What, [int]$TimeoutSec, [scriptblock]$Condition)
  $deadline = (Get-Date).AddSeconds($TimeoutSec)
  $shown = Get-Date
  while ((Get-Date) -lt $deadline) {
    foreach ($c in @($script:Children)) {
      if ($c.Process.HasExited) {
        throw "The $($c.Name) process stopped unexpectedly (exit code $($c.Process.ExitCode)). $(Get-ChildExitTail $c)"
      }
    }
    try { if (& $Condition) { return $true } } catch {}
    if (((Get-Date) - $shown).TotalSeconds -ge 15) {
      $shown = Get-Date
      Say "    still waiting for $What..." 'DarkGray'
    }
    Start-Sleep -Milliseconds 600
  }
  return $false
}

# Newest LastWriteTimeUtc among files and folders (folders searched recursively). Fast enough for src/app/lib/server.
function Get-NewestWriteUtc {
  param([string[]]$Paths)
  $newest = [DateTime]::MinValue
  foreach ($path in $Paths) {
    if (-not (Test-Path -LiteralPath $path)) { continue }
    $item = Get-Item -LiteralPath $path -ErrorAction SilentlyContinue
    if (-not $item) { continue }
    if ($item.PSIsContainer) {
      $files = Get-ChildItem -LiteralPath $path -Recurse -File -ErrorAction SilentlyContinue
    } else {
      $files = @($item)
    }
    foreach ($f in $files) {
      if ($f.LastWriteTimeUtc -gt $newest) { $newest = $f.LastWriteTimeUtc }
    }
  }
  return $newest
}

# Newest LastWriteTimeUtc among the files directly inside each folder (not recursive).
function Get-TopFilesNewestWriteUtc {
  param([string[]]$Dirs)
  $newest = [DateTime]::MinValue
  foreach ($dir in $Dirs) {
    if (-not (Test-Path -LiteralPath $dir)) { continue }
    foreach ($f in (Get-ChildItem -LiteralPath $dir -File -ErrorAction SilentlyContinue)) {
      if ($f.LastWriteTimeUtc -gt $newest) { $newest = $f.LastWriteTimeUtc }
    }
  }
  return $newest
}

# Runs selftest.mjs with EXPECT_RADIO telling it whether the city must advertise the walkie-talkie.
function Invoke-Selftest([string]$Url) {
  $previous = $env:EXPECT_RADIO
  if ($NoRadio) { $env:EXPECT_RADIO = '0' } else { $env:EXPECT_RADIO = '1' }
  try {
    & node $Selftest $Url | Out-Host
    $code = $LASTEXITCODE
    return $code
  } finally {
    if ($null -eq $previous) { Remove-Item Env:EXPECT_RADIO -ErrorAction SilentlyContinue }
    else { $env:EXPECT_RADIO = $previous }
  }
}

# ---------------------------------------------------------------------------------------------------------
$exitCode = 0
try {
  # 0. One start at a time (before leftover check, ports, map pieces or databases are touched)
  Enter-StartLock

  # 1. Basics: Node 24+, no leftover session, free ports, dependencies, map pieces, build, secrets, DBs
  $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
  if (-not $nodeCmd) { throw "Node.js is not installed. Install Node.js 24 from https://nodejs.org/ and run this again." }
  $nodeVersion = (& node --version).Trim()
  $nodeMajor = [int](($nodeVersion -replace '^v', '').Split('.')[0])
  if ($nodeMajor -lt 24) { throw "Node.js 24 or newer is required (found $nodeVersion)." }

  # No leftover session from a forcibly closed window (check before touching databases or rebuilding)
  if (Test-Path -LiteralPath $RunFile) {
    $prev = $null
    try { $prev = Get-Content -LiteralPath $RunFile -Raw | ConvertFrom-Json } catch {}
    $alive = @()
    if ($prev -and $prev.pids) {
      foreach ($prop in $prev.pids.PSObject.Properties) {
        $p = Get-Process -Id ([int]$prop.Value) -ErrorAction SilentlyContinue
        if ($p -and ($p.ProcessName -in @('node', 'cloudflared', 'ssh', 'cloudflared.exe'))) { $alive += "$($prop.Name) (PID $($prop.Value))" }
      }
    }
    if ($alive.Count -gt 0) {
      throw "A friends session is still running: $($alive -join ', '). Close its window, or run: start-friends.bat -Stop"
    }
    Remove-Item -LiteralPath $RunFile -Force -ErrorAction SilentlyContinue
  }

  # Ports must be free
  $busy = @()
  foreach ($pair in @(@('web app', $WebPort), @('city server', $CityPort), @('proxy', $ProxyPort))) {
    if (Test-PortBusy ([int]$pair[1])) { $busy += "$($pair[0]) port $($pair[1])" }
  }
  if ($busy.Count -gt 0) {
    throw "Port already in use: $($busy -join ', '). Close the program using it (or stop an old friends session with: start-friends.bat -Stop) and try again."
  }

  if (-not (Test-Path -LiteralPath (Join-Path $Root 'node_modules\next\package.json'))) {
    Step "Installing dependencies with npm ci (one time)..."
    $code = Invoke-WithEnv -Cmd 'npm' -CmdArgs @('ci') -EnvVars @{} -UseShell $true
    if ($code -ne 0) { throw "npm ci failed (exit code $code)." }
  }

  # Map pieces: missing on first run, or stale after a pull/merge changed the map or the game code
  $pieceAthens = Join-Path $Root 'public\pieces\first.json'
  $pieceThess = Join-Path $Root 'public\thessaloniki\pieces\first.json'
  $piecesStale = $false
  if (-not (Test-Path -LiteralPath $pieceAthens) -or -not (Test-Path -LiteralPath $pieceThess)) {
    $piecesStale = $true
  } elseif (-not (Test-Path -LiteralPath (Join-Path $Root '.data\pieces\athens.json')) -or -not (Test-Path -LiteralPath (Join-Path $Root '.data\pieces\thessaloniki.json'))) {
    $piecesStale = $true
  } else {
    $piecesAt = (Get-Item -LiteralPath $pieceAthens).LastWriteTimeUtc
    $thessAt = (Get-Item -LiteralPath $pieceThess).LastWriteTimeUtc
    if ($thessAt -lt $piecesAt) { $piecesAt = $thessAt }
    $newestGame = Get-NewestWriteUtc -Paths @(
      (Join-Path $Root 'src'), (Join-Path $Root 'tools'), (Join-Path $Root 'lib\asked-made.json')
    )
    $newestMap = Get-TopFilesNewestWriteUtc -Dirs @(
      (Join-Path $Root 'public\map'), (Join-Path $Root 'public\thessaloniki\map'),
      (Join-Path $Root 'public\dytika'), (Join-Path $Root 'public\south')
    )
    if ($newestGame -gt $piecesAt -or $newestMap -gt $piecesAt) { $piecesStale = $true }
  }
  if ($piecesStale) {
    Step "Updating map pieces (first run, or the map or game code changed)..."
    $code = Invoke-WithEnv -Cmd 'node' -CmdArgs @('tools/pieces.mjs', 'all') -EnvVars @{}
    if ($code -ne 0) { throw "Generating map pieces failed (exit code $code)." }
  }

  # Production build: missing on first run, or stale after a pull/merge changed the app source
  $buildId = Join-Path $Root '.next\BUILD_ID'
  $needBuild = $false
  $buildWhy = ''
  if (-not (Test-Path -LiteralPath $buildId)) {
    $needBuild = $true
    $buildWhy = 'first run'
  } else {
    $builtAt = (Get-Item -LiteralPath $buildId).LastWriteTimeUtc
    $buildInputs = @()
    foreach ($dir in @('src', 'app', 'lib', 'server', 'db')) { $buildInputs += (Join-Path $Root $dir) }
    foreach ($f in (Get-ChildItem -LiteralPath $Root -File -ErrorAction SilentlyContinue)) {
      if ($f.Name -match '^(next\.config\.|postcss\.config\.|tailwind\.config\.|drizzle\.config\.|instrumentation\.ts$|package\.json$|package-lock\.json$|tsconfig\.json$)') {
        $buildInputs += $f.FullName
      }
    }
    $newestSource = Get-NewestWriteUtc -Paths $buildInputs
    if ($newestSource -gt $builtAt) {
      $needBuild = $true
      $buildWhy = 'source files changed since the last build'
    }
  }
  if ($needBuild) {
    if ($buildWhy -eq 'first run') {
      Step "Building the web app for production (first run, this can take a few minutes)..."
    } else {
      Step "Rebuilding the web app for production ($buildWhy, this can take a few minutes)..."
    }
    $buildEnv = Set-FriendsSafeEnv @{ DATABASE_URL = ''; VERCEL = ''; NEXT_TELEMETRY_DISABLED = '1' }
    $code = Invoke-WithEnv -Cmd 'npm' -CmdArgs @('run', 'build') -EnvVars $buildEnv -UseShell $true
    if ($code -ne 0 -or -not (Test-Path -LiteralPath $buildId)) { throw "The production build failed (npm run build exited with $code)." }
  }

  # Shared cookie signing secret: .data\secret (created once, used by web and city server alike)
  $dataDir = Join-Path $Root '.data'
  New-Item -ItemType Directory -Force -Path $dataDir | Out-Null
  $secretFile = Join-Path $dataDir 'secret'
  if (-not (Test-Path -LiteralPath $secretFile)) {
    Step "Creating .data\secret (shared by web and city server)..."
    $hex = (& node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))").Trim()
    [System.IO.File]::WriteAllText($secretFile, $hex)
  }

  # Two separate PGlite databases: web uses .data\db, city server uses .data\city-db (PGlite allows one process per folder).
  # Migrations are idempotent and always run, so a newer version of the game never starts on an old schema.
  Step "Updating the web database (.data\db)..."
  $code = Invoke-WithEnv -Cmd 'node' -CmdArgs @('tools/db.mjs') -EnvVars @{ DATABASE_URL = ''; LOCAL_DB = '.data/db' }
  if ($code -ne 0) { throw "Could not prepare .data\db (tools/db.mjs exited with $code)." }

  # The web app reads the radio switch from its own database (/talk/status, menu ear button); keep it in step with CITY_RADIO.
  $radioMode = 'on'
  if ($NoRadio) { $radioMode = 'off' }
  Step "Setting the walkie-talkie radio in the web database: $radioMode..."
  $code = Invoke-WithEnv -Cmd 'node' -CmdArgs @('friends/seed-radio.mjs', $radioMode) -EnvVars @{ DATABASE_URL = ''; LOCAL_DB = '.data/db' }
  if ($code -ne 0) { throw "Could not set the radio in .data\db (friends/seed-radio.mjs exited with $code)." }

  Step "Updating the city database (.data\city-db)..."
  $code = Invoke-WithEnv -Cmd 'node' -CmdArgs @('tools/db.mjs') -EnvVars @{ DATABASE_URL = ''; LOCAL_DB = '.data/city-db' }
  if ($code -ne 0) { throw "Could not prepare .data\city-db (tools/db.mjs exited with $code)." }

  # 2. Public tunnel first, so SITE_URL and the proxy know the public hostname.
  # Watchdog: if the window is closed by force the script's finally never runs. This detached watcher then stops
  # the recorded child processes and turns the public tunnel off, so nothing is left running or reachable.
  $null = Start-Child -Name 'watch' -FilePath 'node' -ArgumentList @('friends/watch.mjs', "$PID", 'friends/.cache/run.json', $script:SessionId) -LogBase 'watch'

  $public = $null
  if ($NoTunnel -or $Tunnel -eq 'none') {
    Step "Local-only mode: no public tunnel (http://localhost:$ProxyPort/thessaloniki)"
  } elseif ($Tunnel -eq 'tailscale') {
    $public = Start-TailscaleTunnel
  } elseif ($Tunnel -eq 'serveo') {
    $public = Start-ServeoTunnel
    if (-not $public) { throw "Could not start a serveo.net tunnel. Check your internet connection and that OpenSSH (ssh) is installed." }
  } elseif ($Tunnel -eq 'cloudflared') {
    $public = Start-CloudflaredTunnel
    Say "    Waiting for Cloudflare to publish $($public.Host) in DNS..." 'DarkGray'
    $wait = [Math]::Max($TunnelWait, 600)
    if (-not (Wait-Published -Tunnel $public -TimeoutSec $wait)) {
      throw "Cloudflare assigned $($public.Host) but its DNS record did not become visible. Try again, or run: start-friends.bat -Tunnel serveo"
    }
  } else {
    try { $public = Start-TailscaleTunnel } catch { Say "    Tailscale Funnel not used: $($_.Exception.Message)" 'DarkGray' }
    if (-not $public) {
      $cf = $null
      try { $cf = Start-CloudflaredTunnel } catch { Say "    Cloudflare quick tunnel failed: $($_.Exception.Message)" 'Yellow' }
      if ($cf) {
        Say "    Waiting for Cloudflare to publish $($cf.Host) in DNS..." 'DarkGray'
        $published = Wait-Published -Tunnel $cf -TimeoutSec $TunnelWait
        if ($published) {
          $public = $cf
        } elseif ($cf.Process.HasExited) {
          Stop-ChildProcess $cf
        } else {
          Say "    Cloudflare's quick-tunnel DNS is slow right now (known Cloudflare issue: new trycloudflare.com names can take minutes to appear)." 'Yellow'
          $sv = $null
          try { $sv = Start-ServeoTunnel } catch { Say "    serveo.net tunnel failed: $($_.Exception.Message)" 'Yellow' }
          if ($sv) {
            Stop-ChildProcess $cf
            $public = $sv
            Say "    Using serveo.net for this session instead." 'Yellow'
          } else {
            Say "    serveo.net fallback is not available (ssh not found); continuing to wait for Cloudflare (up to 10 minutes)..." 'Yellow'
            if (-not (Wait-Published -Tunnel $cf -TimeoutSec 600)) { throw "Cloudflare did not publish $($cf.Host) in DNS. Check your internet connection, or try again." }
            $public = $cf
          }
        }
      }
      if (-not $public) {
        $sv = $null
        try { $sv = Start-ServeoTunnel } catch { Say "    serveo.net tunnel failed: $($_.Exception.Message)" 'Yellow' }
        if (-not $sv) { throw "Could not start a free tunnel (Cloudflare quick tunnel and serveo.net both failed). Check your internet connection." }
        $public = $sv
      }
    }
  }

  $publicUrl = ''
  $publicHost = ''
  if ($public) {
    $publicUrl = $public.Url.TrimEnd('/')
    $publicHost = $public.Host
    Say "    Tunnel ready: $publicUrl  ($($public.Provider))" 'Green'
  } else {
    $publicUrl = "http://localhost:$ProxyPort"
  }

  # 3. Local proxy, web app and city server
  Step "Starting local proxy on 127.0.0.1:$ProxyPort..."
  $null = Start-NodeService -Name 'proxy' -NodeArgs @('friends/proxy.mjs') -EnvVars @{
    PROXY_PORT = "$ProxyPort"; WEB_PORT = "$WebPort"; CITY_PORT = "$CityPort"; PUBLIC_HOST = $publicHost
  }
  if (-not (Wait-For -What 'the proxy' -TimeoutSec 20 -Condition { Test-ProxyReady })) { throw "The local proxy did not answer on port $ProxyPort. See friends\.logs\proxy.err.log." }

  Step "Starting web app on 127.0.0.1:$WebPort..."
  $webEnv = Set-FriendsSafeEnv @{
    SITE_URL = $publicUrl; DATABASE_URL = ''; LOCAL_DB = '.data/db'; VERCEL = ''; CITY_URL = ''
    NEXT_TELEMETRY_DISABLED = '1'
  }
  $null = Start-NodeService -Name 'web' -NodeArgs @('node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', "$WebPort") -EnvVars $webEnv

  Step "Starting Thessaloniki city server on 127.0.0.1:$CityPort (it loads the map and traffic, this can take a few seconds)..."
  $cityEnv = Set-FriendsSafeEnv @{
    CITY_ID = 'thessaloniki'; CITY_PORT = "$CityPort"; CITY_HOST = '127.0.0.1'; LOCAL_DB = '.data/city-db'
    DATABASE_URL = ''; VERCEL = ''; CITY_URL = ''; CITY_FROM = ''
  }
  if (-not $NoRadio) {
    # Walkie-talkie on by default: radio enabled, channel 2 («Κουβέντα») always open, channel 3 open to every driver
    # (without a database nobody can earn the veteran channel, so CITY_VETERANS gives it to all who drive).
    $cityEnv['CITY_RADIO'] = '1'
    $cityEnv['CITY_SECOND'] = 'on'
    $cityEnv['CITY_VETERANS'] = '1'
  }
  if ($Licences -gt 0) { $cityEnv['CITY_LICENCES'] = "$Licences" }
  $null = Start-NodeService -Name 'city' -NodeArgs @('node_modules/tsx/dist/cli.mjs', 'server/index.ts') -EnvVars $cityEnv

  Step "Waiting for the web app and the city server..."
  if (-not (Wait-For -What 'the web app' -TimeoutSec 120 -Condition { Test-WebReady })) { throw "The web app did not answer at http://127.0.0.1:$ProxyPort/thessaloniki. See friends\.logs\web.err.log and web.out.log." }
  if (-not (Wait-For -What 'the city server (loading the map and traffic)' -TimeoutSec 180 -Condition { Test-CityReady })) { throw "The city server did not open on http://127.0.0.1:$ProxyPort/city. See friends\.logs\city.err.log and city.out.log." }

  # 4. Wait for the public link to reach the city, then run the end-to-end check through it
  $link = ''
  if ($public) {
    Step "Waiting for the public link to reach the game..."
    if (-not (Wait-For -What "the public link $publicUrl" -TimeoutSec 120 -Condition { Test-PublicReady $publicUrl })) {
      throw "The tunnel $publicUrl did not reach the game within 2 minutes. Stop with Ctrl+C and run again (the tunnel address may simply be slow to resolve)."
    }
    $link = "$publicUrl/thessaloniki"
    # serveo.net shows a "Continue to Site" warning page to browsers on free tunnels; this query parameter is what
    # that page's button sends. It sets a one-year skip cookie and redirects to /thessaloniki, so friends go straight in.
    if ($public.Provider -eq 'serveo') { $link = "$publicUrl/thessaloniki?serveo-skip-browser-warning=true" }
    if (-not $SkipCheck) {
      Step "Checking the public link end to end (web, city server, two simulated players over WebSocket)..."
      $checkCode = Invoke-Selftest $publicUrl
      if ($checkCode -ne 0) { throw "The end-to-end check through the public link failed. Look at the FAIL lines above and in friends\.logs\." }
    }
  } else {
    $link = "http://localhost:$ProxyPort/thessaloniki"
    if (-not $SkipCheck) {
      Step "Checking the local stack end to end..."
      $checkCode = Invoke-Selftest "http://127.0.0.1:$ProxyPort"
      if ($checkCode -ne 0) { throw "The end-to-end check failed. Look at the FAIL lines above and in friends\.logs\." }
    }
  }

  # 5. Ready
  $providerName = 'local only (no tunnel)'
  if ($public) {
    if ($public.Provider -eq 'cloudflared') { $providerName = 'Cloudflare quick tunnel (free, no account)' }
    elseif ($public.Provider -eq 'serveo') { $providerName = 'serveo.net SSH tunnel (free, no account)' }
    elseif ($public.Provider -eq 'tailscale') { $providerName = 'Tailscale Funnel (free, stable link)' }
  }
  $licencesShown = 20
  if ($Licences -gt 0) { $licencesShown = $Licences }
  Say ''
  Say '============================================================' 'Green'
  Say '  Tarifas Thessaloniki - FRIENDS MODE IS LIVE' 'Green'
  Say '============================================================' 'Green'
  Say ''
  Say '  Share this link with your friends:' 'White'
  Say "      $link" 'Yellow'
  Say ''
  if ($public) {
    Say '  Same city on this PC (local, no tunnel needed):' 'White'
    Say "      http://localhost:$ProxyPort/thessaloniki" 'Gray'
    Say ''
  }
  Say "  Tunnel:    $providerName" 'Gray'
  Say "  City:      Thessaloniki ($licencesShown licences, about $licencesShown drivers at once)" 'Gray'
  if ($NoRadio) {
    Say '  Wireless:  OFF (-NoRadio) - start without -NoRadio to talk on the walkie-talkie' 'Gray'
  } else {
    Say '  Wireless:  ON - hold C to talk, L toggles it, Tab switches channels 1/2/3 (Ch.2 chat + Ch.3 open)' 'Gray'
  }
  Say '  Friends need: nothing to install - just open the link in a browser (phone or PC).' 'Gray'
  Say ''
  Say '  KEEP THIS WINDOW OPEN while you play. Press Ctrl+C to stop the game and close the link.' 'Yellow'
  Say '  Logs: friends\.logs\     Cloudflare/serveo addresses are random and change every run; Tailscale is stable.' 'DarkGray'
  Say '============================================================' 'Green'
  Say ''

  if (-not $NoOpen) {
    try { Start-Process $link } catch {}
  }

  # 6. Supervise until Ctrl+C, a child dies, or another terminal runs -Stop
  $stateMissingSince = $null
  $stopSupervising = $false
  while (-not $stopSupervising) {
    Start-Sleep -Milliseconds 1000
    if (-not (Test-RunStateOwned)) {
      # -Stop removes run.json and then kills the children, so a dead child means a real stop. If every child
      # is still healthy, wait a little for a transient state glitch before recreating our state or exiting.
      $anyExited = $false
      foreach ($c in @($script:Children)) { if ($c.Process.HasExited) { $anyExited = $true } }
      if ($anyExited) { break }
      if (-not $stateMissingSince) {
        $stateMissingSince = Get-Date
      } elseif (((Get-Date) - $stateMissingSince).TotalSeconds -ge 3) {
        Save-RunState
        if (Test-RunStateOwned) { $stateMissingSince = $null; continue }
        break
      }
      continue
    }
    $stateMissingSince = $null
    foreach ($c in @($script:Children)) {
      if ($c.Process.HasExited) {
        if (-not (Test-RunStateOwned)) { $stopSupervising = $true; break } # stopped with -Stop
        throw "The $($c.Name) process stopped unexpectedly (exit code $($c.Process.ExitCode)). $(Get-ChildExitTail $c)"
      }
    }
  }
} catch {
  Say ''
  Say "[ERROR] $($_.Exception.Message)" 'Red'
  Say "Logs are in: $LogDir" 'DarkGray'
  $exitCode = 1
} finally {
  if ($script:Children.Count -gt 0) { Say 'Stopping friends mode...' 'DarkGray' }
  Stop-AllChildren
  if ($script:FunnelEnabled) {
    try { $ts = Get-TailscaleExe; if ($ts) { & $ts funnel reset *> $null } } catch {}
  }
  Remove-RunStateIfOwned
  Exit-StartLock
}
exit $exitCode

@echo off
setlocal
cd /d "%~dp0"
title Tarifas Thessaloniki (tarifas-skg)

echo ============================================
echo   Tarifas Thessaloniki - Local Launcher
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 goto :nonode

node -e "process.exit(parseInt(process.versions.node, 10) >= 24 ? 0 : 1)" >nul 2>nul
if errorlevel 1 goto :oldnode

if not exist "node_modules\next\package.json" (
    echo Installing dependencies with npm ci...
    call npm ci --no-audit --no-fund
    if errorlevel 1 goto :npmfail
)

rem PGlite allows only one process per database, so the city server runs only with a real Postgres from .env.keys.
node -e "import('./lib/keys.ts').then(({keyring})=>process.exit(keyring()('DATABASE_URL')?0:1))" >nul 2>nul
if errorlevel 1 goto :chosesolo
set "SOLO="
set "GAME_URL=http://localhost:5180/thessaloniki"
goto :chosen

:chosesolo
set "SOLO=1"
set "GAME_URL=http://localhost:5180/thessaloniki?alone"

:chosen
rem If the web app is already listening, just open it.
node -e "const s=require('net').connect(5180,'localhost');s.on('connect',()=>{s.destroy();process.exit(0)});s.on('error',()=>process.exit(1))" >nul 2>nul
if not errorlevel 1 (
    echo The game is already running. Opening %GAME_URL% ...
    start "" "%GAME_URL%"
    node -e "setTimeout(()=>{}, 3000)"
    exit /b 0
)

echo Preparing database...
node tools\db.mjs > "%TEMP%\tarifas-db.log" 2>&1
if not errorlevel 1 goto :dbok
findstr /C:"Stop it first" "%TEMP%\tarifas-db.log" >nul
if not errorlevel 1 (
    type "%TEMP%\tarifas-db.log"
    echo.
    echo Another copy of the game is still running on port 5180. Close it and run this launcher again.
    pause
    exit /b 1
)
echo Database error detected, resetting local .data\db ...
type "%TEMP%\tarifas-db.log"
if exist ".data\db\" rmdir /s /q ".data\db"
if exist ".data\db" del /f /q ".data\db"
node tools\db.mjs
if errorlevel 1 goto :dbfail
goto :dbok

:dbok
if not exist "public\pieces\first.json" goto :pieces
if not exist "public\thessaloniki\pieces\first.json" goto :pieces
goto :piecesok

:pieces
echo Generating map pieces for Athens and Thessaloniki. First run only, this can take a few minutes...
node tools\pieces.mjs all
if errorlevel 1 goto :piecesfail

:piecesok
set "NEXT_TELEMETRY_DISABLED=1"
node tools\build-check.mjs >nul 2>nul
if not errorlevel 1 goto :buildok
echo Building the web app for production. First run or after an update, this can take a few minutes...
call npm run build
if errorlevel 1 goto :buildfail

:buildok
if defined SOLO (
    echo No Postgres DATABASE_URL in .env.keys: starting in solo mode, without the city server.
) else (
    echo Starting Thessaloniki city server on port 5191...
    start "Tarifas City Server" /D "%~dp0" cmd /k "set CITY_ID=thessaloniki&& npm run city"
)

echo Starting web app on port 5180...
start "Tarifas Web App" /D "%~dp0" cmd /k "node node_modules\next\dist\bin\next start -H localhost -p 5180"

echo Waiting for the web app to listen on port 5180 ...
node -e "const net=require('net');const trys=()=>new Promise(r=>{const s=net.connect(5180,'localhost');s.setTimeout(1500,()=>{s.destroy();r(false)});s.on('connect',()=>{s.destroy();r(true)});s.on('error',()=>r(false))});(async()=>{for(let i=0;i<90;i++){if(await trys())process.exit(0);await new Promise(r=>setTimeout(r,1000))}process.exit(1)})()"
if errorlevel 1 goto :slow

start "" "%GAME_URL%"
echo.
echo The game is opening in your browser: %GAME_URL%
echo Keep the server window or windows open while you play. Close them to stop the game.
node -e "setTimeout(()=>{}, 8000)"
exit /b 0

:slow
echo.
echo The web app did not start listening on port 5180 within 90 seconds.
echo Check the "Tarifas Web App" window for errors.
echo Opening the browser anyway...
start "" "%GAME_URL%"
pause
exit /b 1

:nonode
echo [ERROR] Node.js is not installed!
echo Install Node.js 24 from https://nodejs.org/ and run this launcher again.
pause
exit /b 1

:oldnode
echo [ERROR] Node.js 24 or newer is required. Found:
node --version
echo Install Node.js 24 from https://nodejs.org/ and run this launcher again.
pause
exit /b 1

:npmfail
echo Failed to install dependencies. Check the error above.
pause
exit /b 1

:dbfail
echo Failed to prepare the database. Check the error above.
pause
exit /b 1

:piecesfail
echo Failed to generate map pieces. Check the error above.
pause
exit /b 1

:buildfail
echo Failed to build the web app. Check the error above.
pause
exit /b 1

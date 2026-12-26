@echo off
cd /d "%~dp0"
title Tarifas Thessaloniki (tarifas-skg)
echo ============================================
echo   Tarifas Thessaloniki - Local Launcher
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js 24 from https://nodejs.org/
    pause
    exit /b 1
)

if not exist node_modules (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        pause
        exit /b 1
    )
)

echo Preparing database...
call node tools/db.mjs
if errorlevel 1 (
    echo Database lock or error detected, resetting local .data\db...
    if exist .data\db rmdir /s /q .data\db
    call node tools/db.mjs
)

if not exist public\thessaloniki\pieces\first.json (
    echo Generating Thessaloniki map pieces...
    set "CITY_ID=thessaloniki"
    call node tools/pieces.mjs
    if errorlevel 1 (
        pause
        exit /b 1
    )
)

echo Starting Thessaloniki city server (port 5191)...
start "Tarifas City Server" cmd /k "cd /d "%~dp0" && set "CITY_ID=thessaloniki" && npm run city"

timeout /t 4 /nobreak >nul

echo Opening http://localhost:5180/thessaloniki ...
start "" "http://localhost:5180/thessaloniki"

echo Starting web app (port 5180)...
call npx next dev -H localhost -p 5180
pause

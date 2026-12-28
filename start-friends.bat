@echo off
setlocal
cd /d "%~dp0"
title Tarifas Thessaloniki - Friends Mode

where pwsh >nul 2>nul
if not errorlevel 1 (
  pwsh -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0friends\start-friends.ps1" %*
) else (
  powershell -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%~dp0friends\start-friends.ps1" %*
)

if errorlevel 1 (
  echo.
  echo Friends mode stopped. If there was an error, read the message above.
  pause
)
endlocal

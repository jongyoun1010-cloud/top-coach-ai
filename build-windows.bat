@echo off
setlocal
title Top Coach AI - Windows Installer Builder
cd /d "%~dp0"

echo ==========================================
echo       TOP COACH AI - BUILD INSTALLER
echo ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed.
  echo Install the current Node.js LTS from https://nodejs.org/
  pause
  exit /b 1
)

echo [1/3] Installing project dependencies...
call npm install
if errorlevel 1 (
  echo [ERROR] npm install failed.
  pause
  exit /b 1
)

echo.
echo [2/3] Building the Windows installer...
call npm run dist
if errorlevel 1 (
  echo [ERROR] Windows installer build failed.
  pause
  exit /b 1
)

echo.
echo [3/3] Build complete.
echo Installer output is in the release folder.
explorer "%~dp0release"
pause

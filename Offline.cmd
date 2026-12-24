@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
 echo Node.js 20+ is required.
 pause
 exit /b 1
)
node.exe "%~dp0player.cjs"
if errorlevel 1 pause

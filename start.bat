@echo off
cd /d "%~dp0"
set PORT=3003
if not exist node_modules call npm install
echo Requirement Forge -^> http://localhost:%PORT%
call npm run dev -- -p %PORT%

@echo off
title The Infusion Saga - Vite Dev
cd /d "%~dp0\client"
start http://localhost:5173/
call npm run dev
pause

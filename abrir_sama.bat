@echo off
cd /d "%~dp0"
start "" powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "%~dp0servidor_sama.ps1"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8765/"

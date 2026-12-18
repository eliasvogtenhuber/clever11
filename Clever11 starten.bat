@echo off
rem Startet Clever11 auf http://localhost:8000 und oeffnet den Browser.
rem Zum Beenden dieses Fenster schliessen.
cd /d "%~dp0"
set "PY=%LOCALAPPDATA%\Python\bin\python.exe"
if not exist "%PY%" set "PY=python"
start "" http://localhost:8000
echo Clever11 laeuft auf http://localhost:8000  -  Fenster schliessen zum Beenden.
"%PY%" -m http.server 8000 --bind 127.0.0.1
pause

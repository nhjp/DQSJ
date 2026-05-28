@echo off
set "APP_DIR=%~dp0"
set "NODE_EXE=C:\Users\naoki\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if not exist "%NODE_EXE%" (
  echo Node.js runtime was not found.
  echo Please open this app from Codex, or install Node.js and run server.mjs.
  pause
  exit /b 1
)

start "DQSJ app server" /min "%NODE_EXE%" "%APP_DIR%server.mjs"
timeout /t 2 >nul
start "" "http://127.0.0.1:4173/"

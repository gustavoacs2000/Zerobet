@echo off
cd /d "%~dp0\.."
if not exist ".codex-run" mkdir ".codex-run"
"C:\Program Files\nodejs\node.exe" node_modules\next\dist\bin\next dev --hostname 127.0.0.1 --port 3000 >> ".codex-run\dev.out.log" 2>> ".codex-run\dev.err.log"

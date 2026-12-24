@echo off
setlocal
cd /d "%~dp0"
where py.exe >nul 2>&1
if errorlevel 1 (
    python -I "local_runner.py"
) else (
    py -3 -I "local_runner.py"
)
if errorlevel 1 pause

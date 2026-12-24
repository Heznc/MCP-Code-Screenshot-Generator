@echo off
setlocal
cd /d "%~dp0"
echo PyDesk Snap - MCP setup for Codex
echo.
where codex.exe >nul 2>&1
if errorlevel 1 (
  echo Codex CLI not found. See README-AI.md for manual configuration.
  pause
  exit /b 1
)
if not exist "%~dp0python_lite_mcp.py" exit /b 1
if not exist "%~dp0Python-Demo.html" exit /b 1
if not exist "%~dp0local_runner.py" exit /b 1
codex.exe mcp get python-lite >nul 2>&1
if not errorlevel 1 (
  echo Already configured. No changes made.
  codex.exe mcp get python-lite
  echo To move the installation, see README-AI.md.
  pause
  exit /b 0
)
echo Register this folder as a global MCP server in Codex?
echo %~dp0
choice /C YN /N /M "Continue [Y/N] "
if errorlevel 2 exit /b 0
where py.exe >nul 2>&1
if errorlevel 1 (
  python.exe -I -c "import sys;sys.exit(sys.version_info < (3,9))" || goto nopy
  codex.exe mcp add python-lite -- python.exe -I "%~dp0python_lite_mcp.py"
) else (
  py.exe -3 -I -c "import sys;sys.exit(sys.version_info < (3,9))" || goto nopy
  codex.exe mcp add python-lite -- py.exe -3 -I "%~dp0python_lite_mcp.py"
)
if errorlevel 1 goto error
echo Open a new Codex chat and ask to use python-lite open_workspace.
pause
exit /b 0
:nopy
echo Python 3.9 or newer required.
:error
echo Setup failed. See README-AI.md.
pause
exit /b 1

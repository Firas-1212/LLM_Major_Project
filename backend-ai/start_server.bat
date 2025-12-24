@echo off
cd /d %~dp0
if exist "..\venv\Scripts\python.exe" (
    ..\venv\Scripts\python.exe api_server.py
) else (
    echo Error: Python virtual environment not found at ..\venv\Scripts\python.exe
    echo Please ensure the venv is created at the LegitAI root directory
    pause
    exit /b 1
)
pause


@echo off
echo Starting LegitAI Services...
echo.

echo Starting Python AI Backend (port 8001)...
start "LegitAI - Python Backend" cmd /k "cd /d %~dp0backend-ai && ..\venv\Scripts\python.exe api_server.py"

timeout /t 3 /nobreak >nul

echo Starting Node.js Backend (port 3000)...
start "LegitAI - Node Backend" cmd /k "cd /d %~dp0backend-node && npm start"

timeout /t 3 /nobreak >nul

echo Starting React Frontend (port 5173)...
start "LegitAI - Frontend" cmd /k "cd /d %~dp0frontend\legit_ai && npm run dev"

echo.
echo All services starting in separate windows...
echo Frontend will be available at: http://localhost:5173
echo.
pause


Set-Location $PSScriptRoot
if (Test-Path "..\venv\Scripts\python.exe") {
    ..\venv\Scripts\python.exe api_server.py
} else {
    Write-Host "Error: Python virtual environment not found at ..\venv\Scripts\python.exe" -ForegroundColor Red
    Write-Host "Please ensure the venv is created at the LegitAI root directory" -ForegroundColor Yellow
    pause
}


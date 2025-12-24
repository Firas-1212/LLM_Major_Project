# Start all LegitAI services
Write-Host "Starting LegitAI Services..." -ForegroundColor Cyan
Write-Host ""

# Start Python Backend
Write-Host "Starting Python AI Backend (port 8001)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-File", "$PSScriptRoot\start-backend-ai.ps1"

Start-Sleep -Seconds 2

# Start Node.js Backend
Write-Host "Starting Node.js Backend (port 3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-File", "$PSScriptRoot\start-backend-node.ps1"

Start-Sleep -Seconds 2

# Start Frontend
Write-Host "Starting React Frontend (port 5173)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-File", "$PSScriptRoot\start-frontend.ps1"

Write-Host ""
Write-Host "All services starting in separate windows..." -ForegroundColor Green
Write-Host "Frontend will be available at: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press any key to exit this window (services will continue running)..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")


# LegitAI - Legal AI Assistant

A comprehensive legal AI assistant with Explainable AI (XAI) features using SHAP and LIME.

## Quick Start

### Option 1: Start All Services (Recommended)

**Windows (Double-click):**
- Double-click `start-all.bat` to start all services in separate windows

**PowerShell:**
```powershell
.\start-all.ps1
```

### Option 2: Start Services Individually

**Python AI Backend (Port 8001):**
```powershell
.\start-backend-ai.ps1
```
or
```batch
start-backend-ai.bat
```

**Node.js Backend (Port 3000):**
```powershell
.\start-backend-node.ps1
```
or
```batch
start-backend-node.bat
```

**React Frontend (Port 5173):**
```powershell
.\start-frontend.ps1
```
or
```batch
start-frontend.bat
```

## Project Structure

```
LegitAI/
├── backend-ai/          # Python FastAPI backend (port 8001)
│   ├── api_server.py
│   └── legal_ai_assistant.py
├── backend-node/        # Node.js Express backend (port 3000)
│   ├── server.js
│   ├── database.js
│   ├── routes/
│   └── middleware/
├── frontend/legit_ai/   # React frontend (port 5173)
│   └── src/
└── venv/                # Python virtual environment (root level)
```

## Services

- **Python Backend**: http://localhost:8001
- **Node.js Backend**: http://localhost:3000
- **React Frontend**: http://localhost:5173

## Features

- Legal query analysis with semantic search
- Explainable AI (SHAP & LIME)
- User authentication (regular users & legal professionals)
- Admin approval system
- Knowledge base management
- Performance metrics and analytics

## Troubleshooting

### Python Backend Not Starting
- Ensure virtual environment exists at `LegitAI/venv/`
- Check that all Python dependencies are installed
- Verify port 8001 is not in use

### Node.js Backend Not Starting
- Run `npm install` in `backend-node/` directory
- Check that port 3000 is not in use
- Verify database file `legitai.db` is accessible

### Frontend Not Starting
- Run `npm install` in `frontend/legit_ai/` directory
- Check that port 5173 is not in use
- Verify backend services are running first

## Notes

- The Python virtual environment (`venv`) is located at the root `LegitAI/` directory
- All startup scripts use relative paths to find the venv
- Services must be started in the correct order: Python → Node → Frontend (or use start-all scripts)


@echo off
cd /d %~dp0backend-ai
..\venv\Scripts\python.exe api_server.py
pause


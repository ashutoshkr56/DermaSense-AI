@echo off
cd /d %~dp0
echo Starting DermaSense AI Backend...
echo.
venv\Scripts\python.exe -m uvicorn backend.main:app --port 8000 --reload
pause

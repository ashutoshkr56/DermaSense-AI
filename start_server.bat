@echo off
echo [DermaSense] Starting Records API server...
cd /d "%~dp0server"
npm run dev

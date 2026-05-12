@echo off
title EduPath AI
color 0A
echo.
echo  ==========================================
echo    EduPath AI — Starting Server...
echo  ==========================================
echo.

:: Check if node is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo  ERROR: Node.js is not installed!
    echo  Please download from: https://nodejs.org
    echo.
    pause
    exit /b 1
)

:: Check if .env exists
if not exist ".env" (
    echo  ERROR: .env file not found!
    echo  Please create a .env file with your API key.
    echo  See README.md for instructions.
    echo.
    pause
    exit /b 1
)

echo  Starting server on http://localhost:3000
echo  Opening browser...
echo.
echo  Press Ctrl+C to stop the server.
echo.

:: Start server and open browser after 2 seconds
start /b cmd /c "timeout /t 2 >nul && start http://localhost:3000"
node server.js

pause

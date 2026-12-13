@echo off
setlocal enabledelayedexpansion

title VELORA Launcher
cd /d "%~dp0"
set "ROOT_DIR=%~dp0"
if "%ROOT_DIR:~-1%"=="\" set "ROOT_DIR=%ROOT_DIR:~0,-1%"

echo.
echo ========================================================
echo   VELORA - Secure User Authentication Launcher
echo ========================================================
echo.

:: 1. Check Python availability
where python >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in your system PATH.
    echo         Please install Python 3.10+ from https://www.python.org/downloads/
    echo         Make sure to check "Add Python to PATH" during installation.
    echo.
    pause
    exit /b 1
)

:: 2. Check Node.js & npm availability
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in your system PATH.
    echo         Please install Node.js LTS from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

where npm.cmd >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm was not found. Please reinstall Node.js LTS from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

:: 3. Prepare backend environment file if missing
if not exist "%ROOT_DIR%\backend\.env" (
    if exist "%ROOT_DIR%\backend\.env.example" (
        copy /Y "%ROOT_DIR%\backend\.env.example" "%ROOT_DIR%\backend\.env" >nul
        echo [INFO] Created backend\.env from .env.example
    )
)

:: 4. Create Python virtual environment if missing
if not exist "%ROOT_DIR%\backend\venv\Scripts\python.exe" (
    echo [INFO] Creating Python virtual environment in backend\venv...
    python -m venv "%ROOT_DIR%\backend\venv"
    if errorlevel 1 (
        echo [ERROR] Failed to create Python virtual environment.
        pause
        exit /b 1
    )
)

:: 5. Install backend dependencies when missing
"%ROOT_DIR%\backend\venv\Scripts\python.exe" -c "import fastapi, uvicorn, sqlalchemy, bcrypt, jwt, email_validator, dotenv" >nul 2>&1
if errorlevel 1 (
    echo [INFO] Installing backend Python dependencies...
    "%ROOT_DIR%\backend\venv\Scripts\python.exe" -m pip install --upgrade pip >nul 2>&1
    "%ROOT_DIR%\backend\venv\Scripts\python.exe" -m pip install -r "%ROOT_DIR%\backend\requirements.txt"
    if errorlevel 1 (
        echo [ERROR] Failed to install backend dependencies.
        pause
        exit /b 1
    )
) else (
    echo [OK]   Backend dependencies verified.
)

:: 6. Install frontend dependencies when missing
if not exist "%ROOT_DIR%\frontend\node_modules" (
    echo [INFO] Installing frontend npm dependencies...
    pushd "%ROOT_DIR%\frontend"
    call npm.cmd install
    if errorlevel 1 (
        popd
        echo [ERROR] Failed to install frontend dependencies.
        pause
        exit /b 1
    )
    popd
) else (
    echo [OK]   Frontend dependencies verified.
)

:: 7. Start FastAPI backend if port 8000 is not already listening
netstat -ano | findstr /R /C:":8000 .*LISTENING" >nul 2>&1
if errorlevel 1 (
    echo [INFO] Starting VELORA FastAPI backend on http://127.0.0.1:8000 ...
    start "VELORA-BACKEND" /D "%ROOT_DIR%\backend" /min "%ROOT_DIR%\backend\venv\Scripts\python.exe" -m uvicorn app.main:app --host 127.0.0.1 --port 8000
) else (
    echo [OK]   VELORA backend is already running on port 8000.
)

:: 8. Start React frontend if port 5173 is not already listening
netstat -ano | findstr /R /C:":5173 .*LISTENING" >nul 2>&1
if errorlevel 1 (
    echo [INFO] Starting VELORA React frontend on http://localhost:5173 ...
    start "VELORA-FRONTEND" /D "%ROOT_DIR%\frontend" /min cmd /k npm.cmd run dev -- --port 5173
) else (
    echo [OK]   VELORA frontend is already running on port 5173.
)

:: 9. Wait briefly for servers to come online, then open browser
echo [INFO] Waiting for servers to become ready...
powershell -NoProfile -Command ^
  "$deadline = (Get-Date).AddSeconds(25); ^
   while ((Get-Date) -lt $deadline) { ^
     try { ^
       $b = Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:8000/api/health' -TimeoutSec 2; ^
       $f = Invoke-WebRequest -UseBasicParsing -Uri 'http://localhost:5173' -TimeoutSec 2; ^
       if ($b.StatusCode -eq 200 -and $f.StatusCode -eq 200) { exit 0 } ^
     } catch {} ^
     Start-Sleep -Milliseconds 600 ^
   } ^
   exit 0"

echo [OK]   Opening VELORA in your default browser...
start "" "http://localhost:5173"

echo.
echo ========================================================
echo   VELORA is running!
echo   Frontend : http://localhost:5173
echo   Backend  : http://127.0.0.1:8000
echo   API Docs : http://127.0.0.1:8000/docs
echo.
echo   Run STOP_APP.bat whenever you want to stop both servers.
echo ========================================================
echo.
exit /b 0

@echo off
setlocal enabledelayedexpansion

title VELORA Stopper
echo.
echo ========================================================
echo   Stopping VELORA Servers...
echo ========================================================
echo.

:: Stop processes listening on port 8000 (FastAPI) and 5173 (Vite)
for %%P in (8000 5173) do (
    for /f "tokens=5" %%A in ('netstat -ano ^| findstr /R /C:":%%P .*LISTENING"') do (
        if not "%%A"=="0" (
            echo [INFO] Stopping process PID %%A on port %%P...
            taskkill /PID %%A /T /F >nul 2>&1
        )
    )
)

:: Close titled launcher cmd windows if still open
taskkill /FI "WINDOWTITLE eq VELORA-BACKEND*" /T /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq VELORA-FRONTEND*" /T /F >nul 2>&1

echo.
echo [OK]   VELORA backend and frontend have been stopped.
echo.
ping -n 2 127.0.0.1 >nul
exit /b 0

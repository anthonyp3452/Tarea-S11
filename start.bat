@echo off
echo Starting REST Authentication App...
echo.

echo Starting Backend...
start "Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo Both servers are starting...
echo Backend will be available at: http://localhost:5000
echo Frontend will be available at: http://localhost:3000
echo.
echo Test credentials:
echo Email: test@example.com | Password: password123
echo Email: admin@example.com | Password: admin123
echo.
pause

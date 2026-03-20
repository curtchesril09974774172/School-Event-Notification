@echo off
echo.
echo ========================================
echo School Event Notification System
echo ========================================
echo.
echo STEP 1: Import Database (DO THIS FIRST)
echo ========================================
echo 1. Open: http://localhost/phpmyadmin
echo 2. Click "Import" tab
echo 3. Choose file: database_setup.sql
echo 4. Click "Go"
echo.
echo Press ENTER when database import is COMPLETE, then servers will start...
pause

echo.
echo STEP 2: Starting Backend Server...
start cmd /k "cd backend && npm run dev"

timeout /t 3

echo.
echo STEP 3: Starting Frontend Server...
start cmd /k "cd frontend && http-server -p 8000"

echo.
echo ========================================
echo System Starting!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:8000
echo.
echo Login with:
echo   Admin: admin@school.com / admin123
echo   Student: student@school.com / student123
echo.
echo Opening frontend in browser...
timeout /t 2
start http://localhost:8000

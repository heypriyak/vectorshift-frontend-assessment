@echo off
echo Starting VectorShift Backend...
cd backend
start cmd /k "uvicorn main:app --reload"
echo Backend started!
timeout /t 2 /nobreak > nul

echo Starting VectorShift Frontend...
cd ..\frontend
start cmd /k "npm start"
echo Frontend starting...
echo.
echo Both servers are starting in separate windows!
echo Backend: http://127.0.0.1:8000
echo Frontend: http://localhost:3000

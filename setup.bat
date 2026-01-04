@echo off
echo ================================
echo VectorShift Project Setup
echo ================================
echo.

echo [1/2] Setting up Backend...
cd backend
echo Installing Python dependencies...
pip install -r requirements.txt
echo.
echo Backend setup complete!
echo To start backend: cd backend ^&^& uvicorn main:app --reload
echo.

cd ..

echo [2/2] Setting up Frontend...
cd frontend
echo Installing Node dependencies (this may take a few minutes)...
call npm install
echo.
echo Frontend setup complete!
echo To start frontend: cd frontend ^&^& npm start
echo.

cd ..

echo ================================
echo Setup Complete! 
echo ================================
echo.
echo To run the application:
echo 1. Open terminal 1: cd backend ^&^& uvicorn main:app --reload
echo 2. Open terminal 2: cd frontend ^&^& npm start
echo.
echo The frontend will open at http://localhost:3000
echo The backend API will be at http://127.0.0.1:8000
echo.
pause

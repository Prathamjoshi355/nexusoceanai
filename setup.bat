@echo off
REM Quick Setup Script for Nexus Ocean AI Homepage (Windows)

color 0B
echo.
echo 🌊 Nexus Ocean AI - Setup Script
echo ================================
echo.

REM Check Node.js version
echo Checking Node.js...
node -v
if errorlevel 1 (
    echo ❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
)
echo ✅ Node.js found
echo.

REM Check npm version
echo Checking npm...
npm -v
echo ✅ npm found
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed
echo.

REM Create .env.local if it doesn't exist
if exist .env.local (
    echo ℹ️  .env.local already exists
) else (
    echo 📝 Creating .env.local...
    copy .env.example .env.local
    echo ✅ .env.local created (edit with your configuration)
)
echo.

REM Summary
echo ================================
echo ✅ Setup Complete!
echo.
echo Next steps:
echo 1. Edit .env.local with your configuration
echo 2. Run: npm run dev
echo 3. Open: http://localhost:3000
echo.
echo 📚 Documentation:
echo - README.md - Project overview and features
echo - CUSTOMIZATION.md - How to customize colors, content, etc
echo - DEPLOYMENT.md - How to deploy to production
echo.
echo Happy coding! 🚀
echo.
pause

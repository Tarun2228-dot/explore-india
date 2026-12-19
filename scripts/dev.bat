@echo off
REM Development startup script for Explore India (Windows)

echo 🚀 Starting Explore India development environment...

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker first.
    exit /b 1
)

echo 📦 Starting PostgreSQL + PostGIS and Redis...
docker-compose up -d

echo ⏳ Waiting for database to be ready...
timeout /t 5 /nobreak >nul

:check_db
docker-compose exec -T postgres pg_isready -U postgres >nul 2>&1
if %errorlevel% neq 0 (
    echo    Waiting for database...
    timeout /t 2 /nobreak >nul
    goto check_db
)

echo ✅ Database is ready!

echo 🔧 Generating Prisma client...
npm run db:generate

echo 🗄️ Running database migrations...
npm run db:migrate

echo 🌱 Seeding database with Telangana data...
npm run db:seed

echo.
echo ✨ Development environment ready!
echo.
echo 📋 Next steps:
echo    1. Start the dev server: npm run dev
echo    2. Open http://localhost:3000
echo    3. Admin panel: http://localhost:3000/admin
echo    4. Prisma Studio: npm run db:studio
echo.
echo 🛑 To stop: docker-compose down
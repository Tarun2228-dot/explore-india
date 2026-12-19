#!/bin/bash

# Development startup script for Explore India

set -e

echo "🚀 Starting Explore India development environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Start database and Redis
echo "📦 Starting PostgreSQL + PostGIS and Redis..."
docker-compose up -d

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 5

# Check if database is ready
until docker-compose exec -T postgres pg_isready -U postgres > /dev/null 2>&1; do
    echo "   Waiting for database..."
    sleep 2
done

echo "✅ Database is ready!"

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npm run db:generate

# Run migrations
echo "🗄️ Running database migrations..."
npm run db:migrate

# Seed database
echo "🌱 Seeding database with Telangana data..."
npm run db:seed

echo ""
echo "✨ Development environment ready!"
echo ""
echo "📋 Next steps:"
echo "   1. Start the dev server: npm run dev"
echo "   2. Open http://localhost:3000"
echo "   3. Admin panel: http://localhost:3000/admin"
echo "   4. Prisma Studio: npm run db:studio"
echo ""
echo "🛑 To stop: docker-compose down"
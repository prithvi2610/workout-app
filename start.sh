#!/usr/bin/env bash

# Workout App Startup Script

echo "🏋️  Starting Workout App..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies (first time only)..."
    npm install
fi

# Check if database exists
if [ ! -f "prisma/dev.db" ]; then
    echo "🗄️  Setting up database (first time only)..."
    npx prisma db push
fi

# Start the app
echo "🚀 Starting server at http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev

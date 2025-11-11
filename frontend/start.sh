#!/bin/bash

# Quick Start Script for Inventra Frontend
# This script helps you quickly start the Angular development server

echo "🚀 Starting Inventra Frontend..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if backend is running
echo "🔍 Checking if backend is running on http://localhost:8080..."
if curl -s http://localhost:8080/api/health > /dev/null 2>&1; then
    echo "✅ Backend is running!"
else
    echo "⚠️  Warning: Backend doesn't seem to be running on http://localhost:8080"
    echo "   Make sure to start the backend before using the frontend."
    echo ""
fi

echo "🎯 Starting Angular development server..."
echo "   Frontend will be available at: http://localhost:4200"
echo ""
echo "📝 Quick Tips:"
echo "   - Register a new user first at /register"
echo "   - Then login at /login"
echo "   - Explore the dashboard and manage inventory!"
echo ""

npm start

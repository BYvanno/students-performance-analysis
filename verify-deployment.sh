#!/bin/bash

# Quick Deployment URLs Tester
# This script helps you verify your deployed services

echo "🧪 Student Performance System - Deployment Verification"
echo "========================================================"
echo ""

# Prompt for URLs
read -p "Enter your ML Service URL (e.g., https://student-ml-service.onrender.com): " ML_URL
read -p "Enter your Backend URL (e.g., https://student-backend.onrender.com): " BACKEND_URL
read -p "Enter your Frontend URL (e.g., https://students-performance.vercel.app): " FRONTEND_URL

echo ""
echo "Testing services..."
echo ""

# Test ML Service
echo "1️⃣  Testing ML Service..."
ML_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "$ML_URL/")
if [ "$ML_RESPONSE" -eq 200 ]; then
    echo "   ✅ ML Service is UP (HTTP $ML_RESPONSE)"
else
    echo "   ❌ ML Service is DOWN (HTTP $ML_RESPONSE)"
fi

# Test Backend
echo "2️⃣  Testing Backend..."
BACKEND_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "$BACKEND_URL/")
if [ "$BACKEND_RESPONSE" -eq 200 ]; then
    echo "   ✅ Backend is UP (HTTP $BACKEND_RESPONSE)"
else
    echo "   ❌ Backend is DOWN (HTTP $BACKEND_RESPONSE)"
fi

# Test Frontend
echo "3️⃣  Testing Frontend..."
FRONTEND_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "$FRONTEND_URL/")
if [ "$FRONTEND_RESPONSE" -eq 200 ]; then
    echo "   ✅ Frontend is UP (HTTP $FRONTEND_RESPONSE)"
else
    echo "   ❌ Frontend is DOWN (HTTP $FRONTEND_RESPONSE)"
fi

echo ""
echo "========================================================"
echo "✨ Verification Complete!"
echo ""
echo "📝 Your Deployment URLs:"
echo "   ML Service: $ML_URL"
echo "   Backend:    $BACKEND_URL"
echo "   Frontend:   $FRONTEND_URL"
echo ""
echo "🌐 Open your frontend URL in a browser to test the full application!"

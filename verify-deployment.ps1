# Quick Deployment URLs Tester (Windows PowerShell Version)
# This script helps you verify your deployed services

Write-Host "🧪 Student Performance System - Deployment Verification" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host ""

# Prompt for URLs
$ML_URL = Read-Host "Enter your ML Service URL (e.g., https://student-ml-service.onrender.com)"
$BACKEND_URL = Read-Host "Enter your Backend URL (e.g., https://student-backend.onrender.com)"
$FRONTEND_URL = Read-Host "Enter your Frontend URL (e.g., https://students-performance.vercel.app)"

Write-Host ""
Write-Host "Testing services..." -ForegroundColor Yellow
Write-Host ""

# Test ML Service
Write-Host "1️⃣  Testing ML Service..."
try {
    $ml_response = Invoke-WebRequest -Uri "$ML_URL/" -Method Get -UseBasicParsing -TimeoutSec 10
    if ($ml_response.StatusCode -eq 200) {
        Write-Host "   ✅ ML Service is UP (HTTP $($ml_response.StatusCode))" -ForegroundColor Green
    }
} catch {
    Write-Host "   ❌ ML Service is DOWN or unreachable" -ForegroundColor Red
    Write-Host "      Error: $($_.Exception.Message)" -ForegroundColor Red
}

# Test Backend
Write-Host "2️⃣  Testing Backend..."
try {
    $backend_response = Invoke-WebRequest -Uri "$BACKEND_URL/" -Method Get -UseBasicParsing -TimeoutSec 10
    if ($backend_response.StatusCode -eq 200) {
        Write-Host "   ✅ Backend is UP (HTTP $($backend_response.StatusCode))" -ForegroundColor Green
    }
} catch {
    Write-Host "   ❌ Backend is DOWN or unreachable" -ForegroundColor Red
    Write-Host "      Error: $($_.Exception.Message)" -ForegroundColor Red
}

# Test Frontend
Write-Host "3️⃣  Testing Frontend..."
try {
    $frontend_response = Invoke-WebRequest -Uri "$FRONTEND_URL/" -Method Get -UseBasicParsing -TimeoutSec 10
    if ($frontend_response.StatusCode -eq 200) {
        Write-Host "   ✅ Frontend is UP (HTTP $($frontend_response.StatusCode))" -ForegroundColor Green
    }
} catch {
    Write-Host "   ❌ Frontend is DOWN or unreachable" -ForegroundColor Red
    Write-Host "      Error: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "✨ Verification Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Your Deployment URLs:" -ForegroundColor Yellow
Write-Host "   ML Service: $ML_URL"
Write-Host "   Backend:    $BACKEND_URL"
Write-Host "   Frontend:   $FRONTEND_URL"
Write-Host ""
Write-Host "🌐 Open your frontend URL in a browser to test the full application!" -ForegroundColor Cyan

# 🎓 Student Performance Prediction System

A full-stack web application that predicts student performance using machine learning, built with React, Node.js, and FastAPI.

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development](#local-development)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)

## ✨ Features

- 🔐 **User Authentication** - Secure registration and login
- 📊 **Student Management** - Add, view, and manage student records
- 🤖 **ML Predictions** - Predict student performance using machine learning
- 📈 **Analytics Dashboard** - Visualize student data and trends
- 🎨 **Modern UI** - Beautiful, responsive interface built with React
- 🔄 **Real-time Updates** - Dynamic data updates

## 🛠 Tech Stack

### Frontend
- **React** 19.2.0 - UI framework
- **Vite** - Build tool
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **React Router** - Navigation
- **Lucide React** - Icons

### Backend
- **Node.js** with Express - REST API server
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### ML Service
- **Python** 3.9
- **FastAPI** - ML API framework
- **scikit-learn** - Machine learning
- **pandas** - Data processing
- **uvicorn** - ASGI server

## 📁 Project Structure

```
students-performance-analysis/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   └── App.jsx          # Main app component
│   ├── Dockerfile
│   └── package.json
│
├── web-backend/             # Node.js backend
│   ├── src/
│   │   ├── config/          # Database config
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Auth middleware
│   │   └── routes/          # API routes
│   ├── Dockerfile
│   ├── server.js            # Entry point
│   └── package.json
│
├── ml-service/              # Python ML service
│   ├── app/
│   │   ├── main.py          # FastAPI app
│   │   ├── model.py         # ML model
│   │   └── schemas.py       # Data schemas
│   ├── models/              # Trained models
│   ├── Dockerfile
│   ├── requirements.txt
│   └── run.py
│
└── database/
    └── schema.sql           # Database schema

```

## 🚀 Local Development

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- MySQL 8.0+
- Git

### 1. Clone Repository

```bash
git clone https://github.com/BYvanno/students-performance-analysis.git
cd students-performance-analysis
```

### 2. Setup Database

```bash
# Login to MySQL
mysql -u root -p

# Create database and import schema
CREATE DATABASE student_performance_db;
USE student_performance_db;
SOURCE database/schema.sql;
```

### 3. Setup Backend

```bash
cd web-backend

# Install dependencies
npm install

# Create .env file
cp ../.env.example .env

# Edit .env with your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=student_performance_db

# Start server
npm run dev
```

Backend runs on: http://localhost:5000

### 4. Setup ML Service

```bash
cd ml-service

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start ML service
python run.py
```

ML Service runs on: http://localhost:8000

### 5. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start development server
npm run dev
```

Frontend runs on: http://localhost:5173

### 🧪 Testing Locally

1. Open http://localhost:5173
2. Register a new account
3. Login with your credentials
4. Add student data
5. View predictions and analytics

## 🌐 Deployment

For detailed deployment instructions, see [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)

### Quick Deployment Overview

1. **Database**: Railway/PlanetScale (MySQL)
2. **Backend & ML Service**: Render (Docker)
3. **Frontend**: Vercel (Vite)

### Environment Variables (Production)

**Backend (Render):**
```
PORT=5000
DB_HOST=your-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=your-db-name
ML_SERVICE_URL=https://your-ml-service.onrender.com
NODE_ENV=production
```

**Frontend (Vercel):**
```
VITE_API_URL=https://your-backend.onrender.com/api
```

**ML Service (Render):**
```
PORT=8000
```

## 📚 API Documentation

### Authentication Endpoints

```http
POST /api/auth/register
POST /api/auth/login
```

### Student Endpoints

```http
GET    /api/students          # Get all students
POST   /api/students          # Create student
GET    /api/students/:id      # Get student by ID
PUT    /api/students/:id      # Update student
DELETE /api/students/:id      # Delete student
```

### ML Prediction Endpoint

```http
POST   /api/students/predict  # Get performance prediction
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 👤 Author

**BYvanno**
- GitHub: [@BYvanno](https://github.com/BYvanno)
- Repository: [students-performance-analysis](https://github.com/BYvanno/students-performance-analysis)

## 🙏 Acknowledgments

- Built as part of a data analytics learning project
- Machine learning model trained on student performance dataset
- UI inspired by modern web design principles

---

**⭐ If you find this project useful, please consider giving it a star!**

# 🚀 Deployment Checklist

## ✅ Pre-Deployment Verification

- [x] Code pushed to GitHub repository: `https://github.com/BYvanno/students-performance-analysis`
- [x] Dockerfiles created for backend and ML service
- [x] Frontend configured with Vercel settings
- [ ] Database provider selected and configured
- [ ] All environment variables documented

---

## 📋 Step-by-Step Deployment Guide

### Step 1: Database Setup (CRITICAL - Do This First!)

You need a MySQL database accessible from the internet.

**Option A: Render (Recommended)**
1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **New +** → **PostgreSQL** (or use external MySQL provider)
3. Note: Render doesn't offer managed MySQL, so use Option B or C

**Option B: Railway (Recommended for MySQL)**
1. Go to [Railway](https://railway.app/)
2. Click **New Project** → **Provision MySQL**
3. Once created, go to **Variables** tab
4. Copy these values (you'll need them later):
   - `MYSQL_HOST`
   - `MYSQL_USER`
   - `MYSQL_PASSWORD`
   - `MYSQL_DATABASE`

**Option C: PlanetScale (Free Tier Available)**
1. Go to [PlanetScale](https://planetscale.com/)
2. Create a new database
3. Get connection details

**⚠️ IMPORTANT: Initialize Your Database Schema**

After creating your database, you need to run the schema:

1. Connect to your database using a MySQL client or the provider's web interface
2. Run the SQL script from `database/schema.sql`
3. Verify tables are created: `users`, `students`, `predictions`

---

### Step 2: Deploy ML Service (Render)

1. **Login** to [Render Dashboard](https://dashboard.render.com/)
2. Click **New +** → **Web Service**
3. **Connect Repository**: `https://github.com/BYvanno/students-performance-analysis`

**Configuration:**
```
Name:                student-ml-service
Region:              Frankfurt (or closest to you)
Branch:              main
Root Directory:      ml-service
Runtime:             Docker
```

**Environment Variables:**
```
PORT=8000
```

4. Click **Create Web Service**
5. **⚠️ SAVE THIS URL**: Copy the service URL (e.g., `https://student-ml-service.onrender.com`)
   - Write it down! You'll need it for the backend.

**Deployment Time:** ~5-10 minutes

---

### Step 3: Deploy Web Backend (Render)

1. In [Render Dashboard](https://dashboard.render.com/)
2. Click **New +** → **Web Service**
3. **Connect Repository**: `https://github.com/BYvanno/students-performance-analysis`

**Configuration:**
```
Name:                student-backend
Region:              Frankfurt (same as ML service)
Branch:              main
Root Directory:      web-backend
Runtime:             Docker
```

**Environment Variables:**
```
PORT=5000
DB_HOST=<your-database-host>
DB_USER=<your-database-user>
DB_PASSWORD=<your-database-password>
DB_NAME=<your-database-name>
ML_SERVICE_URL=<ML-service-URL-from-step-2>
NODE_ENV=production
```

> [!IMPORTANT]
> Replace `<your-database-*>` with the values from Step 1
> Replace `<ML-service-URL-from-step-2>` with the URL you saved (e.g., `https://student-ml-service.onrender.com`)

4. Click **Create Web Service**
5. **⚠️ SAVE THIS URL**: Copy the service URL (e.g., `https://student-backend.onrender.com`)

**Deployment Time:** ~5-10 minutes

---

### Step 4: Deploy Frontend (Vercel)

1. **Login** to [Vercel](https://vercel.com/)
2. Click **Add New...** → **Project**
3. **Import** `students-performance-analysis` repository

**Configuration:**
```
Framework Preset:    Vite
Root Directory:      frontend
Build Command:       npm run build
Output Directory:    dist
```

**Environment Variables:**
Click **Environment Variables** and add:
```
VITE_API_URL=<backend-URL-from-step-3>/api
```

> [!IMPORTANT]
> Don't forget to add `/api` at the end!
> Example: `https://student-backend.onrender.com/api`

4. Click **Deploy**

**Deployment Time:** ~2-3 minutes

5. **⚠️ SAVE THIS URL**: Copy your Vercel URL (e.g., `https://students-performance-analysis.vercel.app`)

---

## 🧪 Step 5: Verification & Testing

### 5.1 Test ML Service
```bash
curl https://your-ml-service.onrender.com/
# Should return: {"message": "ML Service is running"}
```

### 5.2 Test Backend
```bash
curl https://your-backend.onrender.com/
# Should return: "Student Performance Prediction API is running"
```

### 5.3 Test Frontend
1. Open your Vercel URL in browser
2. Try to **Register** a new account
   - This tests: Frontend → Backend → Database connection
3. Try to **Login**
   - This tests: Authentication flow
4. **Add a Student** with sample data
   - This tests: Backend → ML Service connection
5. View the **Dashboard**
   - This tests: Data retrieval and visualization

---

## 🐛 Troubleshooting

### Backend Won't Start
- Check Render logs: Dashboard → Your Service → Logs
- Verify database connection:
  - Test credentials in a MySQL client
  - Check if database schema is initialized
  - Verify firewall/IP restrictions

### Frontend Shows Connection Error
- Check if `VITE_API_URL` is correct
- Open browser DevTools → Network tab
- Verify CORS is enabled on backend (it is by default)

### ML Service Not Responding
- Check if model files exist in repository
- Verify Render logs for Python errors
- Test endpoint directly in browser

### Free Tier Limitations
> [!WARNING]
> **Render Free Tier:** Services spin down after 15 minutes of inactivity
> - First request after idle may take 30-60 seconds (cold start)
> - Consider upgrading for production use

---

## 📊 Deployment Status Tracker

Mark each as you complete them:

- [ ] Database created and initialized
- [ ] ML Service deployed and accessible
- [ ] Backend deployed with all env vars
- [ ] Frontend deployed with API URL
- [ ] Registration works
- [ ] Login works
- [ ] Student creation works
- [ ] Predictions work
- [ ] Dashboard displays data

---

## 🔗 Your Deployment URLs

**Fill these in as you deploy:**

```
Database Host:     ________________________________
ML Service:        ________________________________
Backend API:       ________________________________
Frontend:          ________________________________
```

---

## 📝 Notes

- All services on Render free tier will spin down after 15 minutes
- Database should be kept alive (Railway/PlanetScale free tiers)
- Vercel has generous free tier limits
- Consider setting up custom domains later

---

## 🎉 Post-Deployment

Once everything works:
1. Share your frontend URL
2. Monitor Render dashboard for errors
3. Check Vercel analytics
4. Consider setting up monitoring (e.g., UptimeRobot)

Good luck with your deployment! 🚀

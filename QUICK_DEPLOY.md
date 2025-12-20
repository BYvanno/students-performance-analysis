# 🎯 Quick Start Deployment Guide

## 🚦 Order of Deployment (IMPORTANT!)

Deploy in this exact order to avoid dependency issues:

```
1. DATABASE (MySQL)     ← Deploy FIRST
        ↓
2. ML SERVICE (Render)  ← Deploy SECOND
        ↓
3. BACKEND (Render)     ← Deploy THIRD (needs DB + ML URLs)
        ↓
4. FRONTEND (Vercel)    ← Deploy LAST (needs Backend URL)
```

---

## 📋 Pre-Flight Checklist

Before you start, ensure:
- [ ] GitHub repository is up to date: `git push origin main` ✅ **DONE**
- [ ] You have accounts ready:
  - [ ] [Railway](https://railway.app/) or [PlanetScale](https://planetscale.com/) for MySQL
  - [ ] [Render](https://render.com/) for Backend & ML Service
  - [ ] [Vercel](https://vercel.com/) for Frontend

---

## 🗄️ Step 1: Database (Railway - Recommended)

### Why Railway?
- ✅ Free MySQL database
- ✅ Simple setup
- ✅ Good for testing

### Setup Steps:

1. Go to [Railway.app](https://railway.app/)
2. Click **"Start a New Project"** → **"Provision MySQL"**
3. Once created, click on the MySQL service
4. Go to **"Variables"** tab
5. Copy these values (you'll need them later):
   ```
   MYSQL_HOST      → Copy this
   MYSQL_USER      → Copy this
   MYSQL_PASSWORD  → Copy this
   MYSQL_DATABASE  → Copy this
   ```
6. **Initialize Database Schema:**
   - Railway provides a **"Query"** tab
   - Copy the contents of `database/schema.sql` from this repo
   - Paste and execute in Railway's Query interface
   - Verify tables are created: `users`, `students`, `courses`, `grades`, `predictions`

**✅ Checkpoint:** Save these credentials in a notepad!

---

## 🤖 Step 2: ML Service (Render)

### Setup Steps:

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Click **"Build and deploy from a Git repository"** → **"Next"**
4. Connect GitHub → Select: `BYvanno/students-performance-analysis`
5. Configure:

| Field | Value |
|-------|-------|
| **Name** | `student-ml-service` |
| **Region** | `Frankfurt` (or closest to you) |
| **Branch** | `main` |
| **Root Directory** | `ml-service` |
| **Environment** | `Docker` |
| **Instance Type** | `Free` |

6. **Environment Variables:**
   - Click **"Advanced"** → **"Add Environment Variable"**
   - Add: `PORT` = `8000`

7. Click **"Create Web Service"**

8. ⏳ Wait ~5-10 minutes for deployment

9. **✅ SAVE THIS URL!**
   - Copy the URL shown (e.g., `https://student-ml-service.onrender.com`)
   - **You'll need this for Step 3!**

**Test it:**
```bash
curl https://your-ml-service.onrender.com/
# Should return: {"message": "ML Service is running"}
```

---

## 🔧 Step 3: Backend (Render)

### Setup Steps:

1. In [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Select same repository: `BYvanno/students-performance-analysis`
4. Configure:

| Field | Value |
|-------|-------|
| **Name** | `student-backend` |
| **Region** | `Frankfurt` (same as ML service!) |
| **Branch** | `main` |
| **Root Directory** | `web-backend` |
| **Environment** | `Docker` |
| **Instance Type** | `Free` |

5. **Environment Variables** (⚠️ CRITICAL):

Click **"Advanced"** → Add ALL these variables:

| Key | Value | Example |
|-----|-------|---------|
| `PORT` | `5000` | `5000` |
| `DB_HOST` | From Railway Step 1 | `containers-us-west-123.railway.app` |
| `DB_USER` | From Railway Step 1 | `root` |
| `DB_PASSWORD` | From Railway Step 1 | `ABcd1234...` |
| `DB_NAME` | From Railway Step 1 | `railway` |
| `ML_SERVICE_URL` | From Step 2 | `https://student-ml-service.onrender.com` |
| `NODE_ENV` | `production` | `production` |

> [!WARNING]
> **Double-check your ML_SERVICE_URL!** Make sure it's the exact URL from Step 2, WITHOUT a trailing slash.

6. Click **"Create Web Service"**

7. ⏳ Wait ~5-10 minutes

8. **✅ SAVE THIS URL!**
   - Copy the URL (e.g., `https://student-backend.onrender.com`)
   - **You'll need this for Step 4!**

**Test it:**
```bash
curl https://your-backend.onrender.com/
# Should return: "Student Performance Prediction API is running"
```

**If deployment fails:**
- Check Render **"Logs"** tab
- Most common issue: Wrong database credentials
- Verify all env vars are set correctly

---

## 🎨 Step 4: Frontend (Vercel)

### Setup Steps:

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. **Import Git Repository:**
   - Find `BYvanno/students-performance-analysis`
   - Click **"Import"**

4. **Configure Project:**

| Field | Value |
|-------|-------|
| **Framework Preset** | `Vite` (should auto-detect) |
| **Root Directory** | Click **"Edit"** → Select `frontend` |
| **Build Command** | `npm run build` (default) |
| **Output Directory** | `dist` (default) |

5. **Environment Variables** (⚠️ CRITICAL):

Click **"Environment Variables"** → Add:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://student-backend.onrender.com/api` |

> [!IMPORTANT]
> Don't forget `/api` at the end! It should be:
> `https://your-backend.onrender.com/api`

6. Click **"Deploy"**

7. ⏳ Wait ~2-3 minutes

8. **✅ YOUR APP IS LIVE!**
   - Vercel will show you the URL (e.g., `https://students-performance-analysis.vercel.app`)
   - Click to open!

---

## 🧪 Step 5: Verification

### Open your Vercel URL and test:

1. **Register a new account:**
   - Click "Register"
   - Enter username and password
   - If successful → Database connection works! ✅

2. **Login:**
   - Use your credentials
   - If successful → Authentication works! ✅

3. **Add a student:**
   - Navigate to "Add Student" or similar
   - Fill in student data
   - Submit
   - If successful → Backend → ML Service connection works! ✅

4. **View Dashboard:**
   - Check if data displays correctly
   - If successful → Full stack is working! ✅

---

## 🐛 Common Issues & Fixes

### "Cannot connect to database"
- ✅ Check database credentials in Render backend env vars
- ✅ Verify database is running in Railway
- ✅ Check Render logs for exact error

### "ML Service not responding"
- ✅ Make sure ML service deployed successfully (check Render)
- ✅ Verify `ML_SERVICE_URL` in backend env vars
- ✅ Test ML service directly in browser

### "Frontend shows network error"
- ✅ Check `VITE_API_URL` in Vercel env vars
- ✅ Make sure it ends with `/api`
- ✅ Open browser DevTools → Console for exact error
- ✅ Verify backend is running (visit backend URL)

### "Render service spins down"
- This is normal on free tier!
- Services sleep after 15 minutes of inactivity
- First request after sleep takes ~30-60 seconds (cold start)

---

## 🎉 Success! What's Next?

- [ ] Test all features thoroughly
- [ ] Share your app URL with friends/colleagues
- [ ] Consider custom domain (Vercel makes this easy)
- [ ] Monitor your Render dashboard for errors
- [ ] Check Railway for database usage

---

## 📞 Need Help?

If stuck:
1. Check Render **Logs** tabs for each service
2. Check Vercel **Function Logs** for frontend errors
3. Verify all environment variables are correct
4. Use the deployment verification script:
   ```powershell
   .\verify-deployment.ps1
   ```

---

## 🔗 Quick Reference

Save your URLs here:

```
✅ Database (Railway):   _________________________________
✅ ML Service (Render):  _________________________________
✅ Backend (Render):     _________________________________
✅ Frontend (Vercel):    _________________________________
```

**🚀 Happy Deploying!**

# 🚀 HOMA MVP Deployment Guide to Render

## ✅ Pre-Deployment Checklist

### 1. Local Verification
- ✅ `homa-mvp/` has `package.json` + `app/page.tsx` (landing page)
- ✅ Build successful: `npm run build`
- ✅ Local test: `npm run dev` → http://localhost:3000

### 2. GitHub Setup

**Create GitHub Repository:**
```bash
# Option 1: Using GitHub CLI (if installed)
cd homa-mvp
hub create homa-clinic-mvp

# Option 2: Manual (recommended)
# 1. Go to https://github.com/new
# 2. Repository name: homa-clinic-mvp
# 3. Description: HOMA Clinic MVP - Metabolic Remission in 90 Days
# 4. Public or Private (your choice)
# 5. DO NOT initialize with README, .gitignore, or license
# 6. Click "Create repository"
```

**Push to GitHub:**
```bash
cd homa-mvp
git remote add origin https://github.com/YOUR_USERNAME/homa-clinic-mvp.git
git push -u origin main
```

### 3. Render.com Deployment

#### Step 1: Create New Web Service
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account (if not already connected)
4. Select repository: **`homa-clinic-mvp`**

#### Step 2: Configure Settings (EXACT)

**Basic Settings:**
- **Name**: `homa-clinic-mvp` (or your preferred name)
- **Region**: Choose closest to your users
- **Branch**: `main`
- **Root Directory**: **BLANK** (leave empty - this is critical!)
- **Runtime**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`

**Environment Variables:**
- `NODE_ENV` = `production` (auto-set by Render)
- `PORT` = (auto-set by Render)

**Advanced Settings:**
- **Auto-Deploy**: `Yes` (deploys on every push to main)

#### Step 3: Deploy
1. Click **"Create Web Service"**
2. Render will:
   - Clone your repo
   - Install dependencies
   - Build the app
   - Start the service
3. Wait for deployment to complete (usually 3-5 minutes)

#### Step 4: Get Live URL
- Render provides a URL like: `https://homa-clinic-mvp.onrender.com`
- Copy this URL for testing

### 4. Add Environment Variables (Optional - for Supabase/Neon)

If you need database connections later:

1. Go to Render Dashboard → Your Service → **Environment**
2. Click **"Add Environment Variable"**
3. Add:
   - `SUPABASE_URL` = `your-supabase-url`
   - `SUPABASE_ANON_KEY` = `your-anon-key`
   - `DATABASE_URL` = `your-neon-connection-string` (if using Neon)

4. Click **"Save Changes"** → Service will auto-redeploy

### 5. Testing

**Local:**
```bash
cd homa-mvp
npm run dev
# Visit: http://localhost:3000
```

**Render:**
- Visit your Render URL: `https://your-app.onrender.com`
- Should show HOMA Clinic landing page
- All features should work

### 6. Troubleshooting

**If Build Fails:**
- Check Render logs for errors
- Verify `package.json` has correct scripts
- Ensure all dependencies are listed

**If 404 Error:**
- Verify Root Directory is **BLANK**
- Check Build Command: `npm install && npm run build`
- Check Start Command: `npm start`

**If App Doesn't Start:**
- Check Render logs
- Verify PORT is set (Render sets this automatically)
- Check `next.config.ts` doesn't have conflicting settings

## 📋 Repository Structure (for reference)

```
homa-mvp/
├── app/
│   ├── page.tsx          ✅ Landing page (HOMA Clinic)
│   ├── layout.tsx         ✅ Root layout
│   └── globals.css        ✅ Tailwind styles
├── public/                ✅ Static assets
├── package.json           ✅ Dependencies & scripts
├── next.config.ts         ✅ Next.js config
├── tsconfig.json          ✅ TypeScript config
└── .gitignore            ✅ Git ignore rules
```

## ✅ Success Indicators

- ✅ GitHub repo created: `homa-clinic-mvp`
- ✅ Code pushed to `main` branch
- ✅ Render service created
- ✅ Build successful
- ✅ Service running (green status)
- ✅ Live URL accessible
- ✅ Landing page displays correctly

## 🎯 Next Steps After Deployment

1. Test all pages and features
2. Add custom domain (optional)
3. Set up monitoring/alerts
4. Configure environment variables as needed
5. Enable auto-deploy for continuous updates

---

**Deployment Complete!** 🎉

Your HOMA MVP is now live on Render!


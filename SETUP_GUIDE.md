# ISS Dashboard - Complete Setup & Deployment Guide

## Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Environment Variables](#environment-variables)
3. [Running the Application](#running-the-application)
4. [Deployment Guides](#deployment-guides)
5. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Step 1: Prerequisites Check

Ensure you have the following installed:
```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version (should be 8+)
npm --version
```

### Step 2: Install Dependencies

Navigate to the project directory:
```bash
cd /Users/nainasharma/Desktop/iss-dashboard
```

Install all required packages:
```bash
npm install --legacy-peer-deps
```

**Why `--legacy-peer-deps`?**
- React 19 has peer dependency conflicts with react-leaflet (which expects React 18)
- This flag safely resolves the conflict
- It's safe to use for this project

### Step 3: Project Structure Verification

Verify that all files are in place:
```bash
# Check src structure
ls -la src/

# Check for configuration files
ls -la tailwind.config.js postcss.config.js vite.config.js
```

---

## Environment Variables

### Step 1: Create `.env.local` File

```bash
cp .env.example .env.local
```

Or create manually:
```bash
touch .env.local
```

### Step 2: Get API Keys

#### NewsData.io API Key

1. Visit: https://newsdata.io/
2. Click "Sign Up"
3. Create account with email
4. Verify email
5. Go to Dashboard → "API Keys"
6. Copy the API key
7. Add to `.env.local`:
```
VITE_NEWS_API_KEY=your_copied_key_here
```

#### Hugging Face API Token

1. Visit: https://huggingface.co/settings/tokens
2. Click "New token"
3. Name: "iss-dashboard-ai"
4. Type: "Read"
5. Click "Generate token"
6. Copy the token
7. Add to `.env.local`:
```
VITE_AI_TOKEN=your_copied_token_here
```

### Step 3: Verify Configuration

Check that `.env.local` contains:
```bash
cat .env.local
```

Should output:
```
VITE_NEWS_API_KEY=your_key_here
VITE_AI_TOKEN=your_token_here
```

---

## Running the Application

### Development Server

Start the development server:
```bash
npm run dev
```

Expected output:
```
  VITE v8.0.11  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Open http://localhost:5173 in your browser.

### Production Build

Create optimized production build:
```bash
npm run build
```

Expected output:
```
vite v8.0.11 building client environment for production...
transforming...✓ 2039 modules transformed.
dist/index.html                   0.46 kB │ gzip:   0.29 kB
dist/assets/index-DwCWNLEG.css   38.02 kB │ gzip:  11.23 kB
dist/assets/index-DqlSIibg.js   847.03 kB │ gzip: 243.00 kB
✓ built in 687ms
```

### Preview Production Build Locally

```bash
npm run preview
```

---

## Deployment Guides

### Option 1: Deploy to Vercel (Recommended)

Vercel offers free hosting with serverless functions. Perfect for this project.

#### Prerequisites:
- GitHub account
- Vercel account (free)

#### Step-by-Step:

1. **Push to GitHub:**
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "ISS Dashboard - Initial commit"

# Create main branch
git branch -M main

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/iss-dashboard.git

# Push to GitHub
git push -u origin main
```

2. **Connect to Vercel:**
   - Go to https://vercel.com
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose your `iss-dashboard` repository
   - Click "Import"

3. **Configure Build Settings:**
   - **Project Name**: iss-dashboard
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install --legacy-peer-deps`

4. **Add Environment Variables:**
   - In the dialog that appears, click "Environment Variables"
   - Add `VITE_NEWS_API_KEY` with your NewsData API key
   - Add `VITE_AI_TOKEN` with your Hugging Face token
   - Click "Deploy"

5. **Wait for Deployment:**
   - Vercel will build and deploy
   - You'll get a unique URL: `https://iss-dashboard-xxxxx.vercel.app`

#### Redeploy After Changes:
```bash
git add .
git commit -m "Your changes"
git push
# Vercel automatically redeploys
```

---

### Option 2: Deploy to Netlify

#### Prerequisites:
- GitHub account
- Netlify account (free)

#### Step-by-Step:

1. **Create `netlify.toml` in root directory:**
```toml
[build]
  command = "npm run build"
  publish = "dist"
  node_version = "16"

[build.environment]
  NPM_FLAGS = "--legacy-peer-deps"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

2. **Push to GitHub:**
```bash
git add netlify.toml
git commit -m "Add Netlify config"
git push
```

3. **Connect to Netlify:**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Connect GitHub
   - Select `iss-dashboard` repository

4. **Configure Build:**
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

5. **Add Environment Variables:**
   - Site settings → Build & deploy → Environment
   - Add environment variables:
     - `VITE_NEWS_API_KEY`
     - `VITE_AI_TOKEN`
   - Click "Trigger deploy"

---

### Option 3: Deploy to GitHub Pages

Free hosting directly from GitHub. Best for static sites.

#### Step-by-Step:

1. **Update `vite.config.js`:**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/iss-dashboard/', // Change to your repo name
  plugins: [react()],
})
```

2. **Install gh-pages package:**
```bash
npm install --save-dev gh-pages
```

3. **Update `package.json` scripts:**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

4. **Deploy:**
```bash
npm run deploy
```

5. **Configure GitHub:**
   - Go to repository → Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages
   - Folder: / (root)
   - Click Save

6. **Access your site:**
   - https://YOUR_USERNAME.github.io/iss-dashboard

---

### Option 4: Deploy to Railway

#### Step-by-Step:

1. **Push to GitHub** (as shown above)

2. **Go to Railway:**
   - Visit https://railway.app
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Choose `iss-dashboard` repository

3. **Configure:**
   - Add environment variables
   - Set build command: `npm run build`
   - Set start command: `npm run preview`

4. **Railway generates a URL automatically**

---

### Option 5: Deploy to Self-Hosted Server

For AWS, Azure, DigitalOcean, etc.

#### Build and Upload:

1. **Build the project:**
```bash
npm run build
```

2. **Upload `dist` folder to server:**
```bash
# Using SCP
scp -r dist/ user@server:/var/www/iss-dashboard/

# Or using rsync
rsync -avz dist/ user@server:/var/www/iss-dashboard/
```

3. **Configure Web Server (Nginx):**
```nginx
server {
  listen 80;
  server_name iss-dashboard.com;
  
  location / {
    root /var/www/iss-dashboard;
    try_files $uri $uri/ /index.html;
  }
}
```

4. **Restart server:**
```bash
sudo systemctl restart nginx
```

---

## Installation Commands Summary

### Quick Copy-Paste Setup

```bash
# 1. Navigate to project
cd /Users/nainasharma/Desktop/iss-dashboard

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Create .env.local and add API keys
cp .env.example .env.local
# Edit .env.local with your API keys

# 4. Start dev server
npm run dev

# 5. Open browser to http://localhost:5173
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Environment Variables Needed

### `.env.local` Template:
```
# NewsData.io - Get from https://newsdata.io/api-keys
VITE_NEWS_API_KEY=your_api_key_here

# Hugging Face - Get from https://huggingface.co/settings/tokens
VITE_AI_TOKEN=your_token_here
```

### File Location:
```
/Users/nainasharma/Desktop/iss-dashboard/.env.local
```

### Verification:
```bash
cat .env.local  # Should show your keys
```

---

## Troubleshooting

### Issue: Dependencies Won't Install

**Error:** `npm error ERESOLVE unable to resolve dependency tree`

**Solution:**
```bash
npm install --legacy-peer-deps
```

---

### Issue: API Keys Not Working

**Check:**
1. Is `.env.local` created?
```bash
ls -la .env.local
```

2. Does it have the keys?
```bash
cat .env.local
```

3. Restart dev server:
```bash
# Press Ctrl+C to stop
# Run again
npm run dev
```

4. Check browser console for errors (F12)

---

### Issue: Map Not Showing

**Solutions:**
1. Check browser console (F12) for errors
2. Ensure Leaflet CSS is loaded (should be automatic)
3. Verify coordinates are valid numbers
4. Check ISS API is responding:
```bash
curl http://api.open-notify.org/iss-now.json
```

---

### Issue: Chat AI Not Responding

**Solutions:**
1. Verify `VITE_AI_TOKEN` is correct
2. Check Hugging Face account has credits
3. Verify token has "read" permissions
4. Check browser console for specific error
5. Try asking about ISS position instead of general knowledge

---

### Issue: News Not Loading

**Solutions:**
1. Verify `VITE_NEWS_API_KEY` is correct
2. Check if API limit reached (100 requests/month free tier)
3. Verify internet connection
4. Check NewsData.io website status
5. Try manual refresh button

---

### Issue: Production Build Too Large

**Chunk Size Warning:**
```
(!) Some chunks are larger than 500 kB after minification.
```

**This is normal.** The warning won't prevent deployment. To optimize:

Update `vite.config.js`:
```javascript
export default {
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'recharts': ['recharts'],
          'leaflet': ['leaflet', 'react-leaflet'],
        }
      }
    }
  }
}
```

---

## Deployment Checklist

- [ ] All dependencies installed (`npm install --legacy-peer-deps`)
- [ ] `.env.local` created with valid API keys
- [ ] Dev server runs without errors (`npm run dev`)
- [ ] Production builds without errors (`npm run build`)
- [ ] All pages load correctly
- [ ] ISS map displays
- [ ] News loads successfully
- [ ] Chatbot responds
- [ ] Theme toggle works
- [ ] Responsive on mobile

---

## Performance Tips

1. **Use CDN for assets** (Vercel/Netlify does this automatically)
2. **Enable gzip compression** (automatic on most platforms)
3. **Optimize images** (handled by components)
4. **Use production build** for deployment
5. **Monitor API calls** to avoid exceeding limits

---

## Security Checklist

- [ ] Never commit `.env.local` to Git (check `.gitignore`)
- [ ] Use environment variables for all API keys
- [ ] HTTPS enabled on deployment platform
- [ ] No sensitive data in console logs
- [ ] No hardcoded credentials anywhere

---

## Getting Help

1. Check README.md for feature documentation
2. Review troubleshooting section above
3. Check browser console for errors (F12)
4. Verify all environment variables are set
5. Try building fresh:
```bash
rm -rf node_modules dist
npm install --legacy-peer-deps
npm run build
```

---

## Next Steps

After deployment:

1. Share your live URL
2. Monitor for errors in deployment dashboard
3. Check analytics (if available)
4. Plan future enhancements
5. Collect user feedback

---

**Happy deploying! 🚀**

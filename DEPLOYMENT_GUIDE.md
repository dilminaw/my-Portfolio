# Portfolio Deployment Guide (Sinhala/English)

## 🚀 Deployment Options

### Option 1: Vercel (Easiest & Recommended) ⭐

#### Step 1: GitHub එකට Push කරන්න
1. GitHub account එකක් create කරන්න (https://github.com)
2. New repository එකක් create කරන්න
3. Terminal/Command Prompt open කරන්න:

```bash
cd C:\Users\ASUS\Desktop\dilas
git init
git add .
git commit -m "Initial commit - Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

#### Step 2: Vercel එකට Deploy කරන්න
1. https://vercel.com එකට යන්න
2. "Sign Up" කරන්න (GitHub account එකෙන් sign up කරන්න)
3. "Add New Project" button එක click කරන්න
4. GitHub repository එක select කරන්න
5. Project settings:
   - **Framework Preset:** Vite
   - **Root Directory:** ./
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. "Deploy" button එක click කරන්න
7. 2-3 minutes ඇතුළත deploy වෙනවා!
8. ඔබට unique URL එකක් ලැබෙනවා (example: `your-portfolio.vercel.app`)

---

### Option 2: Netlify (Also Easy)

#### Step 1: GitHub එකට Push කරන්න
(Option 1 හි Step 1 වගේම)

#### Step 2: Netlify එකට Deploy කරන්න
1. https://netlify.com එකට යන්න
2. "Sign Up" කරන්න (GitHub account එකෙන්)
3. "Add new site" → "Import an existing project"
4. GitHub repository එක select කරන්න
5. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. "Deploy site" button එක click කරන්න
7. Deploy වෙනවා!

---

### Option 3: GitHub Pages (Free but needs setup)

#### Step 1: gh-pages install කරන්න
```bash
npm install --save-dev gh-pages
```

#### Step 2: package.json update කරන්න
(Already done - scripts section එකේ `predeploy` සහ `deploy` scripts තියෙනවා)

#### Step 3: vite.config.js update කරන්න
```javascript
base: "/YOUR_REPO_NAME/"
```
(YOUR_REPO_NAME එක GitHub repository name එකට replace කරන්න)

#### Step 4: Deploy කරන්න
```bash
npm run deploy
```

---

## 📋 Pre-Deployment Checklist

### ✅ Build Test කරන්න
```bash
npm run build
npm run preview
```
Browser එකේ `http://localhost:4173` open කරලා check කරන්න everything working කියලා.

### ✅ Files Check කරන්න
- ✅ All images exist (dilmin.jpg, raviKumarLogo.png, project files)
- ✅ No broken imports
- ✅ All components working

### ✅ Environment Variables (if any)
- Contact form email settings (if using email service)

---

## 🔧 Troubleshooting

### Build Errors
- `npm run build` run කරලා errors check කරන්න
- Missing files නම්, assets folder එක check කරන්න

### Images Not Loading
- File paths correct කියලා check කරන්න
- File names case-sensitive (Windows vs Linux)

### 404 Errors After Deploy
- Vite config එකේ `base` path correct කියලා check කරන්න
- Vercel/Netlify settings එකේ redirect rules add කරන්න

---

## 🌐 Custom Domain (Optional)

### Vercel:
1. Project settings → Domains
2. Your domain add කරන්න
3. DNS settings configure කරන්න

### Netlify:
1. Site settings → Domain management
2. Custom domain add කරන්න
3. DNS configure කරන්න

---

## 📝 Quick Commands Reference

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview build locally
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

---

## 🎯 Recommended: Vercel

**Why Vercel?**
- ✅ Easiest setup
- ✅ Automatic deployments on git push
- ✅ Free SSL certificate
- ✅ Fast CDN
- ✅ Custom domain support
- ✅ No configuration needed

**Steps Summary:**
1. Push code to GitHub
2. Sign up on Vercel
3. Import GitHub repo
4. Click Deploy
5. Done! 🎉

---

## 📞 Need Help?

If you face any issues:
1. Check build errors: `npm run build`
2. Check browser console for runtime errors
3. Verify all file paths are correct
4. Make sure all dependencies are installed: `npm install`




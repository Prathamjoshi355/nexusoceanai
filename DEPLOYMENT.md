# Deployment Guide

This guide covers deploying your Nexus Ocean AI homepage to various platforms.

## 🚀 Quick Deployment Options

### 1. Vercel (Recommended - Free Tier Available)

Vercel is the creator of Next.js and offers seamless deployment.

#### Steps:
1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Link to GitHub** (for automatic deployments):
   - Push code to GitHub
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

#### Features:
- ✅ Free for personal projects
- ✅ Automatic SSL/HTTPS
- ✅ Global CDN
- ✅ Preview deployments for PRs
- ✅ Environment variables management
- ✅ Analytics and performance monitoring

---

### 2. Netlify

Great alternative with intuitive UI and generous free tier.

#### Steps:
1. **Connect Repository**:
   - Visit [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub/GitLab/Bitbucket

2. **Configure Build**:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Functions directory: (leave empty)

3. **Deploy**:
   - Click "Deploy site"

#### Features:
- ✅ Free tier with custom domain
- ✅ CI/CD with Git integration
- ✅ Automatic deployments on push
- ✅ Environment variables
- ✅ Analytics and monitoring

---

### 3. Docker + Self-Hosted

For full control and custom infrastructure.

#### Create Dockerfile:
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build
RUN npm run build

# Expose port
EXPOSE 3000

# Start
CMD ["npm", "start"]
```

#### Build & Run:
```bash
# Build image
docker build -t nexus-ocean-ai .

# Run container
docker run -p 3000:3000 nexus-ocean-ai
```

---

### 4. DigitalOcean App Platform

Managed hosting with Docker support.

#### Steps:
1. Visit [digitalocean.com/app-platform](https://digitalocean.com/app-platform)
2. Click "Create Apps"
3. Connect GitHub repository
4. Use Dockerfile above
5. Deploy

---

### 5. Railway.app

Simple and fast deployment with Git integration.

#### Steps:
1. Visit [railway.app](https://railway.app)
2. Click "Start a new project"
3. Connect GitHub
4. Railway auto-detects Next.js
5. Deploy automatically

---

### 6. AWS (EC2/ECS/Amplify)

For enterprise deployments.

#### Option A: AWS Amplify
```bash
npm install -g @aws-amplify/cli
amplify init
amplify add hosting
amplify publish
```

#### Option B: EC2 + PM2
```bash
# SSH into instance
ssh -i key.pem ec2-user@your-instance

# Clone repo & install
git clone your-repo
cd your-repo
npm install
npm run build

# Install PM2
npm install -g pm2

# Start with PM2
pm2 start npm --name "nexus-ocean-ai" -- start
pm2 startup
pm2 save
```

---

## 📋 Pre-Deployment Checklist

- [ ] Remove old CRA files (public/index.html from CRA, src/App.js, etc.)
- [ ] Update `.env.local` with production values
- [ ] Test: `npm run build && npm start`
- [ ] Check all links and forms work
- [ ] Verify 3D hero loads (WebGL support)
- [ ] Test on mobile devices
- [ ] Update contactform backend URL if needed
- [ ] Check performance with `npm run build` output
- [ ] Review analytics integration
- [ ] Set up error monitoring (optional: Sentry)

---

## 🔧 Environment Configuration

Always use `.env.local` for production values:

```env
# .env.local (never commit this)
NEXT_PUBLIC_API_URL=https://your-production-api.com
NEXT_PUBLIC_ANALYTICS_ID=your_google_analytics_id
FORM_API_ENDPOINT=https://your-form-backend.com/submit
FORM_API_KEY=your_secret_key
```

---

## 📊 Monitoring & Analytics

### Google Analytics
```typescript
// Add to app/layout.tsx
<script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} />
```

### Sentry (Error Tracking)
```bash
npm install @sentry/nextjs
```

### Vercel Analytics (Built-in)
- Automatically included when deployed to Vercel
- View metrics in Vercel dashboard

---

## 🔐 Security Checklist

- [ ] Enable HTTPS (automatic on all platforms)
- [ ] Configure CORS if using API backend
- [ ] Set security headers
- [ ] Validate form inputs server-side
- [ ] Use environment variables for secrets
- [ ] Enable Rate limiting if using API
- [ ] Regular security updates: `npm audit fix`

---

## 🚦 Continuous Deployment (CI/CD)

### GitHub Actions Example:

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## ⚡ Performance Tips for Production

1. **Enable Image Optimization**:
   ```javascript
   // next.config.js already configured
   images: { unoptimized: true }
   ```

2. **Enable Compression**:
   ```bash
   # Vercel does this automatically
   ```

3. **Cache Strategy**:
   - Static pages: Cache indefinitely
   - Dynamic pages: Cache headers configured

4. **Monitor Performance**:
   ```bash
   npm run build
   # Check output for bundle size warnings
   ```

---

## 🐛 Troubleshooting

### 3D Hero Not Loading
- Check WebGL support: Use [webgl-detector](https://get.webgl.org/)
- Verify Three.js/React Three Fiber versions
- Check browser console for errors

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Slow Performance
- Check Lighthouse scores (Chrome DevTools)
- Analyze bundle: `npm run build -- --analyze`
- Reduce particle count in OceanHero if needed

### Form Submission Issues
- Verify backend API is accessible
- Check CORS settings
- Review browser console for errors
- Test with curl: `curl -X POST your-api-endpoint`

---

## 📞 Support & Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **GitHub Actions**: https://docs.github.com/en/actions
- **Three.js**: https://threejs.org/docs
- **Tailwind**: https://tailwindcss.com/docs

---

**Last Updated**: March 2024
**Next.js Version**: 14.0.4

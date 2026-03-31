# Getting Started Guide

Quick start guide to get your Nexus Ocean AI homepage up and running.

## ⚡ 5-Minute Quick Start

### Step 1: Prerequisites Check
Ensure you have Node.js 18+ installed:

```bash
node --version  # Should be v18.x.x or higher
npm --version   # Should be 9.x.x or higher
```

If not, install from [nodejs.org](https://nodejs.org)

### Step 2: Install Dependencies

```bash
npm install
```

**Output**: You should see "added XXX packages" ✅

### Step 3: Start Development Server

```bash
npm run dev
```

**Output**:
```
> next dev

  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
```

### Step 4: View in Browser

Open [http://localhost:3000](http://localhost:3000)

**You should see the Nexus Ocean AI homepage with:**
- ✅ Animated navigation bar
- ✅ 3D particle wave hero section
- ✅ Smooth scrolling sections
- ✅ All features visible

### Step 5: Stop Server (When Done)

Press `Ctrl + C` in the terminal

---

##📂 File Structure Walkthrough

```
your-project/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout (kept)
│   └── page.tsx           # Home page (kept)
│
├── components/            # Reusable components
│   ├── Navigation.tsx     # Top navigation
│   ├── OceanHero.tsx      # 3D hero section
│   ├── FeatureCard.tsx    # Card component
│   └── Footer.tsx         # Footer
│
├── sections/              # Page sections
│   ├── Features.tsx       # Features section
│   ├── Problem.tsx        # Problem/Challenge section
│   ├── About.tsx          # About company
│   ├── WhyUs.tsx          # Why choose us
│   ├── Process.tsx        # Implementation process
│   └── Contact.tsx        # Contact form
│
├── src/
│   └── index.css          # Global styles + Tailwind
│
├── public/                # Static files
│
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript config
├── next.config.js         # Next.js config
├── package.json           # Dependencies
├── README.md              # Project overview
├── CUSTOMIZATION.md       # How to customize
├── DEPLOYMENT.md          # Deployment guide
└── ARCHITECTURE.md        # Technical deep-dive
```

---

## 🎯 Making Your First Change

### Change 1: Update Company Name

Edit `components/Navigation.tsx` (line ~22):

```typescript
// Find this:
<span className="text-xl font-bold gradient-text hidden sm:inline">
  Nexus Ocean AI
</span>

// Change to:
<span className="text-xl font-bold gradient-text hidden sm:inline">
  Your Company Name
</span>
```

**Save file** → Check browser (should update automatically)

### Change 2: Update Headline

Edit `components/OceanHero.tsx` (line ~82):

```typescript
// Find this:
<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text leading-tight">
  Revolutionize Maritime with AI-Augmented Workforce
</h1>

// Change to:
<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text leading-tight">
  Your Amazing Headline Here
</h1>
```

**Save file** → See changes instantly ✅

### Change 3: Update Colors

Edit `tailwind.config.js` (line ~19-24):

```javascript
colors: {
  'nexus-teal': '#00A8A8',    // Change this color
  'nexus-blue': '#1E6FD9',    // And this
  'nexus-navy': '#0A192F',    // And this
  'nexus-aqua': '#A8DADC',    // And this
  // ...
}
```

Use [coolors.co](https://coolors.co) to pick nice colors.

---

## 🚀 Next Steps

### 1. Customize Content
- [ ] Change company name (Search & replace "Nexus Ocean AI")
- [ ] Update contact email in `sections/Contact.tsx`
- [ ] Update social links in `components/Footer.tsx`
- [ ] Change all section content to match your business

### 2. Brand It
- [ ] Update brand colors in `tailwind.config.js`
- [ ] Change logo/branding in Navigation
- [ ] Update Open Graph image in `app/layout.tsx`
- [ ] Add your favicon to `public/favicon.ico`

### 3. Add Content
- [ ] Update 6 features in `sections/Features.tsx`
- [ ] Update problems/challenges in `sections/Problem.tsx`
- [ ] Update "Why Us" reasons in `sections/WhyUs.tsx`
- [ ] Update process steps in `sections/Process.tsx`

### 4. Set Up Backend (Optional)
- [ ] Create contact form handler API
- [ ] Update form submission in `sections/Contact.tsx`
- [ ] Set up email notifications

### 5. Deploy
- [ ] Follow [DEPLOYMENT.md](DEPLOYMENT.md)
- [ ] Deploy to Vercel, Netlify, or your server
- [ ] Set up custom domain
- [ ] Test all features in production

---

## 📚 Essential Files to Know

### Files You'll Edit Most

1. **`components/Navigation.tsx`** - Header/nav content
2. **`components/OceanHero.tsx`** - Hero section headline
3. **`sections/Features.tsx`** - Your 6 main features
4. **`sections/Contact.tsx`** - Contact form
5. **`tailwind.config.js`** - Brand colors
6. **`app/page.tsx`** - Section order (if needed)

### Configuration Files

- **`tailwind.config.js`** - Colors, animations, design tokens
- **`next.config.js`** - Next.js behavior
- **`tsconfig.json`** - TypeScript settings
- **`package.json`** - Dependencies and scripts

---

## 🆘 Troubleshooting

### Problem: "npm install" fails

```bash
# Clear cache
npm cache clean --force

# Try again
npm install
```

### Problem: Port 3000 already in use

```bash
# Use different port
npm run dev -- -p 3001
```

### Problem: 3D hero not showing

1. Check browser console (F12) for errors
2. Ensure WebGL is enabled: [webgl test](https://get.webgl.org/)
3. Try different browser (Chrome/Firefox)

### Problem: Changes not appearing

1. Save file (Ctrl+S)
2. Check if "Fast Refresh" shows in terminal
3. Hard refresh browser: Ctrl+Shift+R

### Problem: "Cannot find module @/components..."

```bash
# Verify tsconfig.json has paths configured
# Run build:
npm run build

# Then start:
npm run dev
```

---

## 💡 Useful Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run dev -- -p 3001  # Start on custom port

# Building
npm run build            # Create production build
npm start               # Run production build locally

# Linting
npm run lint            # Check for code issues

# Cleanup
rm -rf node_modules     # Remove dependencies (recreate with npm install)
npm cache clean --force # Clear npm cache
```

---

## 🎓 Learning Resources

### Beginner
- [Next.js Tutorial](https://nextjs.org/learn)
- [React Fundamentals](https://react.dev/learn)
- [Tailwind CSS Basics](https://tailwindcss.com/docs)

### Intermediate
- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [Tailwind Component Patterns](https://tailwindcss.com/docs/adding-custom-styles)

### Advanced
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber/)
- [Next.js Advanced Patterns](https://nextjs.org/docs/app/building-your-application/routing/requesting-the-server-timestamp)

---

## 🔍 Folder Navigation Quick Menu

**Windows PowerShell**
```powershell
# Navigate to project
cd "path\to\your\project"

# Open in VS Code
code .

# Open in Windows Explorer
start .

# Open in current terminal
dir
```

**MacOS/Linux**
```bash
# Navigate to project
cd /path/to/your/project

# Open in VS Code
code .

# Open in Finder
open .

# List files
ls -la
```

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] `npm install` completed without errors
- [ ] `npm run dev` starts without errors
- [ ] Browser opens to http://localhost:3000
- [ ] Hero section 3D animation is visible
- [ ] Navigation bar is fixed at top
- [ ] All 6 sections load on scroll
- [ ] Contact form is visible
- [ ] Footer is at bottom
- [ ] Colors look correct
- [ ] Text is readable on mobile (try DevTools)

---

## 📞 Getting Help

### Check These First:
1. [README.md](README.md) - Full project overview
2. [CUSTOMIZATION.md](CUSTOMIZATION.md) - How to customize
3. [ARCHITECTURE.md](ARCHITECTURE.md) - Technical details
4. Browser console (F12) for error messages

### Online Resources:
- [Stack Overflow](https://stackoverflow.com) - Ask questions
- [GitHub Discussions](https://github.com/) - Community help
- [Next.js Discord](https://discord.gg/nextjs) - Community chat

---

## 🚀 Ready to Deploy?

When you're ready to go live:

1. Read [DEPLOYMENT.md](DEPLOYMENT.md)
2. Choose your platform (Vercel recommended)
3. Follow deployment steps
4. Test in production
5. Celebrate! 🎉

---

**Next Steps**: 
1. Make your first change above
2. Read [CUSTOMIZATION.md](CUSTOMIZATION.md) for detailed guide
3. Deploy when ready using [DEPLOYMENT.md](DEPLOYMENT.md)

Happy building! 🌊✨

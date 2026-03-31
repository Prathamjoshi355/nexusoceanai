# Nexus Ocean AI - Premium 3D Homepage

A production-ready, premium 3D homepage for Nexus Ocean AI built with Next.js 14, React Three Fiber, Tailwind CSS, and Framer Motion.

## 🌊 Project Overview

This is an enterprise-grade homepage featuring:
- **3D Hero Section**: Interactive ocean wave particle system with mouse parallax
- **Glassmorphism Design**: Modern frosted glass UI components
- **Smooth Animations**: Framer Motion scroll and entrance animations
- **Performance Optimized**: 60fps target, lightweight 3D models
- **Fully Responsive**: Mobile-first design with Tailwind CSS
- **Brand-Aligned**: Strict teal-to-blue gradient color scheme

## 🎨 Design System

### Brand Colors
- **Teal**: `#00A8A8`
- **Blue**: `#1E6FD9`
- **Navy**: `#0A192F`
- **Aqua**: `#A8DADC`
- **Gradient**: Teal → Blue

### Custom Tailwind Colors
```
nexus-teal: #00A8A8
nexus-blue: #1E6FD9
nexus-navy: #0A192F
nexus-aqua: #A8DADC
nexus-dark: #0A1929
nexus-gray: #6B7280
```

## 📁 Project Structure

```
nexus-ocean-ai/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Main home page
├── components/
│   ├── Navigation.tsx       # Sticky header navigation
│   ├── OceanHero.tsx       # 3D hero with React Three Fiber
│   ├── FeatureCard.tsx     # Reusable feature card
│   └── Footer.tsx          # Footer with links and social
├── sections/
│   ├── Features.tsx        # Features section
│   ├── Problem.tsx         # Problem statement section
│   ├── About.tsx           # About company section
│   ├── WhyUs.tsx           # Why choose us section
│   ├── Process.tsx         # Implementation process
│   └── Contact.tsx         # Contact form section
├── src/
│   └── index.css           # Global styles with Tailwind directives
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── tailwind.config.js      # Tailwind theme configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
├── postcss.config.js       # PostCSS configuration
└── package.json            # Dependencies and scripts
```

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **React**: v18.2.0
- **3D Graphics**: Three.js + React Three Fiber
- **3D Helpers**: Drei
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ or npm 9+
- Windows/Mac/Linux

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages:
- `next@14.0.4`
- `react@18.2.0`
- `@react-three/fiber@8.15.19`
- `@react-three/drei@9.102.5`
- `three@r158`
- `framer-motion@10.16.16`
- `tailwindcss@3.3.6`

### 2. Start Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
npm start
```

## 🎨 Key Components

### OceanHero Component
The flagship 3D hero section with:
- Particle wave system (2000 particles)
- Glowing central sphere
- Mouse parallax tracking
- Auto-rotating camera
- Smooth gradient overlay
- Animated CTA button

**File**: [components/OceanHero.tsx](components/OceanHero.tsx)

### Navigation
- Sticky header with glassmorphism
- Auto-hiding on scroll up
- Mobile-responsive
- Smooth scroll anchors

**File**: [components/Navigation.tsx](components/Navigation.tsx)

### Sections
Each section includes:
- **Features**: 6 capability cards with hover effects
- **Problem**: 4 maritime challenges with numbered layout
- **About**: Company mission and stats
- **Why Us**: 6 differentiators + stats cards
- **Process**: 4-step implementation timeline
- **Contact**: Form + contact info + CTA

All sections use Framer Motion for scroll-based animations.

## 🎬 Animation Features

### Scroll Animations
- **Fade + Slide**: On scroll into viewport
- **Staggered**: Delay between items
- **Viewport**: Trigger once when visible

### 3D Animations
- **Continuous Rotation**: Particles auto-rotate
- **Mouse Parallax**: Position changes with cursor
- **Smooth Transitions**: No jerky motion

### Interactive Effects
- **Hover Lift**: Cards move up on hover
- **Glow Effect**: Shadow changes on interaction
- **Scale Transform**: Button scale on click

## 📱 Responsive Design

All components are fully responsive:
- **Mobile**: Single column, optimized touch targets
- **Tablet**: 2-column grids
- **Desktop**: 3+ column layouts
- **Typography**: Scales with `sm:`, `md:`, `lg:` breakpoints

## 🔧 Configuration Files

### tailwind.config.js
- Custom color palette
- Custom animations (float, glow)
- Extended backdrop blur
- Gradient definitions

### tsconfig.json
- Path aliases: `@/components/`, `@/sections/`, `@/utils/`
- ES2020 target
- Strict mode enabled

### next.config.js
- Image optimization
- Webpack fallbacks for Three.js
- Browser compatibility

## 🎯 Performance Optimizations

1. **Lazy Loading**: Components load with `'use client'` directive
2. **Lightweight 3D**: Simple geometries, no heavy GLTF models
3. **Particle Optimization**: 2000 particles, efficient buffer geometry
4. **Frame Rate**: Target 60 FPS via Three.js optimization
5. **Code Splitting**: Next.js automatic route code splitting

## 🔐 Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari & Chrome

## 📝 Customization Guide

### Change Brand Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'nexus-teal': '#YOUR_COLOR',
  'nexus-blue': '#YOUR_COLOR',
  // ...
}
```

### Modify 3D Scene
Edit `components/OceanHero.tsx`:
- Adjust particle count: `particleCount = 2000`
- Change particle size: `pointsMaterial` size prop
- Modify camera position: `position={[0, 0, 25]}`

### Add New Sections
1. Create file in `sections/` folder
2. Import and add to `app/page.tsx`
3. Use consistent layout patterns

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
- **Netlify**: Build command: `npm run build`
- **Railway**: Add to `vercel.json`
- **Self-hosted**: Use `next start` after build

## 📊 Performance Metrics

Target metrics:
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1
- **3D FPS**: 60 FPS on modern devices

## 🛠 Development Workflow

1. **Component Development**: Work in `components/` or `sections/`
2. **Styling**: Use Tailwind classes
3. **Animations**: Add Framer Motion to components
4. **Testing**: Use `npm run dev` for live reload
5. **Build**: `npm run build` before production

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Three.js Documentation](https://threejs.org/docs/)

## ✨ License

Copyright © 2024 Nexus Ocean AI. All rights reserved.

## 🚀 Quick Start Checklist

- [ ] Install Node.js 18+
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open `http://localhost:3000`
- [ ] Edit files and see live changes
- [ ] Customize brand colors in `tailwind.config.js`
- [ ] Update company info in `sections/`
- [ ] Deploy to Vercel or hosting platform

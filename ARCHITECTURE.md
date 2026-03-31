# Architecture & Technical Details

In-depth technical documentation for Nexus Ocean AI homepage.

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Browser / Client Side                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Next.js App Router                      │   │
│  │  (app/layout.tsx → app/page.tsx)                    │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         React Components (Client & Server)          │   │
│  │                                                      │   │
│  │  Navigation.tsx                                      │   │
│  │  ├── OceanHero.tsx (3D Canvas)                       │   │
│  │  ├── Features section                               │   │
│  │  ├── Problem section                                │   │
│  │  ├── About section                                  │   │
│  │  ├── WhyUs section                                  │   │
│  │  ├── Process section                                │   │
│  │  ├── Contact section                                │   │
│  │  └── Footer.tsx                                     │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                   │
│  ┌──────────────┬─────────────────┬─────────────────────┐   │
│  │   Tailwind   │  Framer Motion  │  React Three Fiber  │   │
│  │   CSS        │  Animations     │  3D Graphics        │   │
│  └──────────────┴─────────────────┴─────────────────────┘   │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Three.js Canvas                         │   │
│  │  ├── Particle System (2000 particles)               │   │
│  │  ├── Geometry (Spheres)                             │   │
│  │  ├── Materials (Basic, Points)                      │   │
│  │  ├── Lights (Ambient, Point)                        │   │
│  │  └── Camera (Perspective, Auto-rotate)              │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Dependency Tree

```
nexus-ocean-ai/
├── next@14.0.4
│   └── React@18.2.0
│       ├── react-dom@18.2.0
│       └── TypeScript@5.3.3
├── @react-three/fiber@8.15.19
│   ├── three@r158
│   └── @react-three/drei@9.102.5
├── framer-motion@10.16.16
├── tailwindcss@3.3.6
│   ├── postcss@8.4.32
│   └── autoprefixer@10.4.16
└── Development Dependencies
    └── eslint@8.54.0
```

---

## 🔄 Data Flow

### Page Load Flow

```
1. Browser Request
   ↓
2. Next.js Server renders RootLayout
   ↓
3. Metadata added (SEO, Open Graph)
   ↓
4. HTML + Tailwind CSS sent to browser
   ↓
5. JavaScript bundle loads
   ↓
6. React mounts components (with 'use client')
   ↓
7. Three.js WebGL context created
   ↓
8. Framer Motion animations initialized
   ↓
9. Page fully interactive ✅
```

### Interaction Flow

```
User Action (scroll/hover/click)
   ↓
JavaScript Event Handler
   ↓
State Update (React/Framer Motion)
   ↓
DOM / Canvas Re-render
   ↓
Visual Update ✅
```

---

## 🎨 Component Hierarchy

```
RootLayout
├── Navigation
├── Home Page
│   ├── OceanHero
│   │   ├── Canvas
│   │   │   ├── ParticleWave
│   │   │   ├── Lights
│   │   │   └── OrbitControls
│   │   └── Overlay Content
│   ├── Features
│   │   └── FeatureCard[] (6x)
│   ├── Problem
│   │   └── Problem Cards[] (4x)
│   ├── About
│   │   ├── Text Content
│   │   └── Stats Cards[] (4x)
│   ├── WhyUs
│   │   ├── Reason Cards[] (6x)
│   │   └── Stats Section
│   ├── Process
│   │   └── Process Steps[] (4x)
│   ├── Contact
│   │   ├── Contact Form
│   │   └── Contact Info
│   └── Footer
```

---

## 🧠 Component Details

### Navigation.tsx
- **Type**: Client Component (`'use client'`)
- **State**: `isScrolled` (scroll position tracking)
- **Props**: None
- **Children**: Logo, Nav Items, CTA Button
- **Interactions**: Scroll event listener, smooth animations

```typescript
State: boolean (isScrolled)
Events: window.scroll
Animations: Framer Motion (y position)
```

### OceanHero.tsx
- **Type**: Client Component
- **Sub-components**: Canvas, ParticleWave, Content Overlay
- **3D Elements**: 
  - 2000 particles with gradient colors
  - Central glowing sphere
  - Lighting (ambient + point lights)
  - Auto-rotating camera

```typescript
ParticleWave Component:
├── Float32Array positions (x, y, z) × 2000
├── Float32Array colors (RGB) × 2000
├── useFrame hook (continuous animation)
├── Mouse tracking (parallax effect)
└── Auto-rotation (OrbitControls)
```

### FeatureCard.tsx
- **Type**: Presentational Component
- **Props**: icon, title, description, index
- **Animations**: Scroll trigger, hover lift

### Section Components
- **Features.tsx**: 6 feature cards grid
- **Problem.tsx**: 4 problem cards with numbers
- **About.tsx**: Text + stats grid
- **WhyUs.tsx**: 6 reason cards + stats
- **Process.tsx**: 4-step timeline with badges
- **Contact.tsx**: Form + contact info

---

## 🎬 Animation System

### Framer Motion Setup

```typescript
// Basic scroll animation pattern
<motion.div
  initial={{ opacity: 0, y: 20 }}      // Start state
  whileInView={{ opacity: 1, y: 0 }}   // Animated state
  viewport={{ once: true }}             // Trigger once
  transition={{
    duration: 0.6,                       // 600ms
    delay: index * 0.1                   // Stagger 100ms
  }}
>
  Content
</motion.div>
```

### Animation Types Used

1. **Fade In**: `opacity: 0 → 1`
2. **Slide Up**: `y: 20 → 0`
3. **Slide In**: `x: -20 → 0` or `x: 20 → 0`
4. **Scale**: `scale: 0.9 → 1`
5. **Hover Lift**: `whileHover={{ y: -10 }}`
6. **3D Rotation**: Particle system rotation

---

## 🎯 Styling Architecture

### Tailwind CSS Layers

```css
@tailwind base;      /* Browser defaults */
@tailwind components; /* Reusable components */
@tailwind utilities;  /* Utility classes */
```

### Custom Utilities

```css
.glass {
  @apply backdrop-blur-md bg-white/5 border border-white/10;
}

.gradient-text {
  @apply bg-nexus-gradient bg-clip-text text-transparent;
}

.transition-smooth {
  @apply transition-all duration-500 ease-out;
}
```

### Color Scheme

```javascript
colors: {
  'nexus-teal': '#00A8A8',
  'nexus-blue': '#1E6FD9',
  'nexus-navy': '#0A192F',
  'nexus-aqua': '#A8DADC',
  'nexus-dark': '#0A1929',
  'nexus-gray': '#6B7280',
}
```

---

## 🔧 Configuration Files

### next.config.js
```javascript
{
  images: { unoptimized: true },  // Disable Image component optimization
  webpack: {                       // Webpack fallbacks for Three.js
    resolve: {
      fallback: { fs, path, crypto }
    }
  }
}
```

### tailwind.config.js
```javascript
{
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors, backgroundImage, animation } },
  plugins: []
}
```

### tsconfig.json
```javascript
{
  compilerOptions: {
    target: 'ES2020',
    jsx: 'react-jsx',
    strict: true,
    paths: { '@/*': ['./*'] }
  }
}
```

---

## 🚀 Performance Optimization

### 1. Code Splitting
- **Automatic**: Next.js splits by route
- **Dynamic Imports**: For heavy components

```typescript
const OceanHero = dynamic(() => import('@/components/OceanHero'), {
  ssr: false // Don't render on server
});
```

###2. Lazy Loading
- WebGL canvas only loads on demand
- 'use client' defers component hydration
- Scroll-based section loading

### 3. 3D Optimization
```typescript
// Efficient particle system
const geometry = new BufferGeometry();
geometry.setAttribute('position', new BufferAttribute(positions, 3));
geometry.setAttribute('color', new BufferAttribute(colors, 3));

// Simple lights to reduce processing
<ambientLight intensity={0.5} />
<pointLight intensity={1} />
```

### 4. Image & Asset Optimization
- No heavy GLTF models
- SVG icons instead of images
- CSS gradients instead of images
- Optimized PNG/WebP where needed

---

## 🔐 Security Considerations

### Protected against:
- **XSS**: React JSX escaping
- **CSRF**: Form validation
- **Injection**: TypeScript typing
- **Sensitive Data**: Environment variables in .env.local

### Best Practices Implemented:
- Type safety (TypeScript)
- Input validation (form fields)
- Secure headers (via Next.js defaults)
- No sensitive data in code

---

## 📊 Bundle Analysis

### Expected Bundle Sizes

```
next.js runtime:      ~100 KB (gzipped)
react + react-dom:    ~42 KB (gzipped)
tailwindcss:          ~8 KB (gzipped)
framer-motion:        ~40 KB (gzipped)
three.js:             ~550 KB (gzipped)
@react-three/fiber:   ~30 KB (gzipped)
@react-three/drei:    ~30 KB (gzipped)
─────────────────────────────────
Total:                ~800 KB (gzipped)
```

### Optimization Strategies:
1. Tree-shaking unused Three.js modules
2. Code splitting by route
3. Dynamic imports for heavy features
4. CSS purging (Tailwind)
5. Minification in production

---

## 🌐 Browser Compatibility

### Desktop
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

### Mobile
- iOS Safari 14+
- Android Chrome 90+
- Samsung Internet 14+

### WebGL Support Required
- Check: `WebGLRenderingContext` available
- Fallback: Show placeholder if WebGL unavailable

---

## 🔄 Development vs Production

### Development Mode
```bash
npm run dev
# - Next.js Server: Hot reloading
# - Fast Refresh: Component updates without full page reload
# - Source Maps: Readable error messages
# - No minification: Easy debugging
```

### Production Build
```bash
npm run build && npm start
# - Optimized bundle size
# - Minified CSS/JS
# - Image optimization
# - Code splitting applied
# - Cache headers set
```

---

## 📝 Environment Variables

### Client-side (Public)
```
NEXT_PUBLIC_API_URL
NEXT_PUBLIC_ANALYTICS_ID
NEXT_PUBLIC_ENVIRONMENT
```

### Server-side (Secret)
```
FORM_API_KEY
DATABASE_URL
SECRET_KEY
```

---

## 🧪 Common Patterns Used

### Pattern 1: Scroll Animations
```typescript
// Applied throughout all sections
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
/>
```

### Pattern 2: Hover Effects
```typescript
whileHover={{ y: -10, boxShadow: '...' }}
```

### Pattern 3: Gradient Text
```typescript
<h1 className="gradient-text">Text</h1>
```

### Pattern 4: Glass Morphism
```typescript
<div className="glass p-8 rounded-xl">
```

### Pattern 5: Icon Cards
```typescript
<div className="bg-nexus-gradient">
  <Icon />
</div>
```

---

## 🔍 Debugging Tips

### Console Logging
```typescript
useEffect(() => {
  console.log('Component mounted', { props });
}, [props]);
```

### React DevTools
- Install: [Chrome Extension](https://react-devtools-tutorial.vercel.app/)
- Inspect: Component hierarchy, props, state

### Three.js Debugging
```typescript
const scene = useThree((state) => state.scene);
console.log('Scene objects:', scene.children);
```

### Performance Profiling
```bash
# Chrome DevTools → Performance tab
# Record → Analyze → Check FPS
```

---

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| `app/layout.tsx` | Root HTML structure, metadata |
| `app/page.tsx` | Main page composition |
| `components/Navigation.tsx` | Header/nav |
| `components/OceanHero.tsx` | 3D hero section |
| `components/FeatureCard.tsx` | Reusable card |
| `sections/*.tsx` | Page sections |
| `tailwind.config.js` | Design tokens |
| `src/index.css` | Global styles |

---

**Last Updated**: March 2024
**Framework**: Next.js 14.0.4
**React**: 18.2.0

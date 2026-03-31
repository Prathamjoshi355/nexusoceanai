# Customization Guide

This guide helps you customize Nexus Ocean AI homepage to match your brand and requirements.

## 🎨 Brand Customization

### 1. Change Brand Colors

Edit **`tailwind.config.js`**:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'nexus-teal': '#YOUR_PRIMARY_COLOR',
        'nexus-blue': '#YOUR_SECONDARY_COLOR',
        'nexus-navy': '#YOUR_DARK_BG',
        'nexus-aqua': '#YOUR_ACCENT_COLOR',
        'nexus-dark': '#YOUR_DARKER_BG',
        'nexus-gray': '#YOUR_TEXT_COLOR',
      },
      backgroundImage: {
        'nexus-gradient': 'linear-gradient(135deg, #YOUR_COLOR 0%, #YOUR_COLOR2 100%)',
      },
    },
  },
};
```

**Tip**: Use [tailwindcss.com/resources/tailwind-css-color-shades](https://tailwindcss.com/resources/tailwind-css-color-shades) to pick colors.

---

### 2. Update Logo & Branding

#### Navigation Logo
Edit **`components/Navigation.tsx`**:

```typescript
<Link href="/" className="flex items-center gap-2">
  <div className="w-9 h-9 rounded-lg bg-nexus-gradient flex items-center justify-center">
    {/* Change to your logo */}
    <span className="text-white font-bold text-lg">YOUR_LOGO</span>
  </div>
  <span className="text-xl font-bold gradient-text hidden sm:inline">
    Your Company Name
  </span>
</Link>
```

#### Footer Logo
Edit **`components/Footer.tsx`**:

```typescript
<span className="text-lg font-bold gradient-text">Your Company Name</span>
```

---

### 3. Change Company Name & Content

### Homepage Text
Edit **`app/page.tsx`**:

```typescript
// Change headline
<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text leading-tight">
  Your Custom Headline Here
</h1>

// Change subheadline
<p className="text-lg sm:text-xl text-nexus-aqua mb-8 max-w-2xl mx-auto">
  Your custom subheadline here
</p>
```

### About Section
Edit **`sections/About.tsx`**:

Update the company description, mission, and stats to match your company.

### Contact Information
Edit **`sections/Contact.tsx`**:

```typescript
const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: 'your@email.com', // Change this
    href: 'mailto:your@email.com',
  },
  // ... update phone, office address
];
```

---

## 🎬 Animation Customization

### 1. Hero Section 3D Scene

Edit **`components/OceanHero.tsx`**:

```typescript
// Adjust particle count
const particleCount = 2000; // Change this value

// Change particle size
<pointsMaterial
  size={0.1} // Change this for bigger/smaller particles
  vertexColors
  transparent
  opacity={0.6}
/>

// Modify camera position
<Canvas
  camera={{ position: [0, 0, 25], fov: 60 }} // Adjust position
/>

// Change rotation speed
autoRotateSpeed={0.5} // Faster = higher number
```

### 2. Section Animations

Edit any section file (e.g., **`sections/Features.tsx`**):

```typescript
// Change animation timing
initial={{ opacity: 0, y: 20 }} // Starting state
whileInView={{ opacity: 1, y: 0 }} // Animated state
transition={{ duration: 0.6, delay: index * 0.1 }} // Duration & delay
```

Options:
- `duration`: Animation length in seconds (0.6 = 600ms)
- `delay`: Wait before animation (index * 0.1 = stagger effect)
- `ease`: `"easeIn"`, `"easeOut"`, `"easeInOut"`

### 3. Hover Effects

Edit component styles:

```typescript
// Change hover lift distance
whileHover={{ y: -10 }} // Change -10 to different value

// Change glow intensity
hover:shadow-2xl hover:shadow-nexus-teal/50 // Adjust opacity
```

---

## 📋 Content Customization

### 1. Features Section

Edit **`sections/Features.tsx`**:

```typescript
const features = [
  {
    title: 'Your Feature Title',
    description: 'Your feature description here',
    icon: (
      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        {/* Your SVG icon here or use emoji */}
      </svg>
    ),
  },
  // Add or remove features
];
```

### 2. Why Us Section

Edit **`sections/WhyUs.tsx`**:

```typescript
const reasons = [
  {
    icon: '⚡',
    title: 'Your Reason Title',
    description: 'Your reason description',
  },
  // ... add more
];
```

### 3. Process/Timeline

Edit **`sections/Process.tsx`**:

```typescript
const steps = [
  {
    number: '01',
    title: 'Your Step',
    description: 'Description here',
    color: 'from-nexus-teal to-nexus-blue',
  },
  // ... add more steps
];
```

### 4. Problem Section

Edit **`sections/Problem.tsx`**:

```typescript
const problems = [
  {
    number: '1',
    title: 'Your Problem Title',
    description: 'Problem description here',
  },
  // ... add more
];
```

---

## 🎯 CTA & Navigation Customization

### Change CTA Button Text
Search and replace "Get Demo" with your desired text.

### Update Navigation Links
Edit **`components/Navigation.tsx`**:

```typescript
const navItems = [
  { label: 'Your Menu Item', href: '#your-section-id' },
  // ... add/remove items
];
```

Make sure your section has matching `id`:
```typescript
<section id="your-section-id" className="...">
```

---

## 📱 Responsive Design Adjustments

### Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Example Custom Breakpoints
```typescript
// Show on mobile only
<div className="md:hidden">Mobile content</div>

// Show on desktop only
<div className="hidden md:block">Desktop content</div>

// Change layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

---

## 🔤 Typography Customization

### Change Font Family
Edit **`src/index.css`**:

```css
body {
  font-family: 'Your Font', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

Or use Google Fonts in **`app/layout.tsx`**:

```typescript
import { Poppins } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
});

<body className={poppins.className}>
```

### Change Text Sizes
Edit **`tailwind.config.js`** or use Tailwind utilities:

```tsx
<h1 className="text-4xl md:text-6xl lg:text-7xl"> {/* Change sizes */}
<p className="text-sm md:text-base lg:text-lg"> {/* Change text size */}
```

---

## 🖼️ Adding Images

### Hero Background
Edit **`components/OceanHero.tsx`** to add custom background image instead of 3D:

```typescript
<div className="absolute inset-0 w-full h-full bg-cover bg-center" 
     style={{ backgroundImage: 'url(/your-image.jpg)' }}>
</div>
```

### Section Background
Edit **`sections/Features.tsx`**:

```typescript
<div className="absolute top-0 right-0 w-96 h-96 bg-cover opacity-10" 
     style={{ backgroundImage: 'url(/pattern.svg)' }}>
</div>
```

---

## 💡 Advanced Customizations

### 1. Change 3D Hero to Static Image
Edit **`components/OceanHero.tsx`**:

Replace Canvas with normal image:
```typescript
<img src="/hero-image.jpg" alt="Hero" className="w-full h-full object-cover" />
```

### 2. Add Custom Sections
Create new file in `sections/`:

```typescript
// sections/MySection.tsx
'use client';

import { motion } from 'framer-motion';

export default function MySection() {
  return (
    <section className="py-20 bg-nexus-navy">
      {/* Your content */}
    </section>
  );
}
```

Then import in `app/page.tsx`:
```typescript
import MySection from '@/sections/MySection';

// Add to main JSX
<MySection />
```

### 3. Add a Blog Section
Create `sections/BlogPreview.tsx` with grid of blog cards.

### 4. Dark Mode Toggle
Add to `Navigation.tsx`:
```typescript
const [isDark, setIsDark] = useState(true);
// Add button to toggle
// Apply dark/light mode classes
```

---

## 📝 Form Customization

### Contact Form Fields
Edit **`sections/Contact.tsx`**:

```typescript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  company: '',
  message: '',
  // Add new field
  budget: '',
});

// Add input in form
<input
  type="text"
  name="budget"
  placeholder="Your budget"
  // ... styles
/>
```

### Submit Handler
Edit form submission:

```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  
  // Send to your backend
  fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
  
  // Reset form
  setFormData({ name: '', email: '', company: '', message: '' });
};
```

---

## 🎨 Custom CSS

Add custom styles in **`src/index.css`**:

```css
/* Custom classes */
.my-custom-button {
  @apply px-6 py-3 bg-nexus-gradient rounded-lg font-semibold;
}

.my-custom-card {
  @apply glass p-8 rounded-xl hover:border-nexus-teal/50;
}

/* Custom animations */
@keyframes myAnimation {
  0% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0); }
}

.animate-mycustom {
  animation: myAnimation 2s infinite;
}
```

Then use in components:
```tsx
<div className="my-custom-card animate-mycustom">
```

---

## 🔍 SEO Customization

Edit **`app/layout.tsx`**:

```typescript
export const metadata: Metadata = {
  title: 'Your Company - Your Tagline',
  description: 'Your company description for Google',
  openGraph: {
    title: 'Your Company',
    description: 'Facebook share description',
    images: ['/og-image.jpg'],
  },
};
```

---

## 🚀 Performance Tips

1. **Optimize Images**:
   - Use WebP format
   - Compress with tinypng.com
   - Use `next/image` component

2. **Reduce Particle Count**:
   - Change `particleCount = 2000` to lower number
   - Lower = better performance on mobile

3. **Lazy Load Sections**:
   - Defer heavy components
   - Use `dynamic` imports

4. **Minify Code**:
   - Already done in production build

---

## 📚 Useful Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Next.js Docs](https://nextjs.org/docs)
- [Three.js Docs](https://threejs.org/docs)
- [Google Fonts](https://fonts.google.com)
- [Heroicons for SVG Icons](https://heroicons.com)
- [Coolors.co for Color Schemes](https://coolors.co)

---

**Need Help?**
- Check React/Next.js documentation
- Search Stack Overflow
- Visit GitHub Discussions

Happy customizing! 🚀

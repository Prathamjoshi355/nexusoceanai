# Quick Reference Guide

Copy-paste snippets and quick modifications for common tasks.

## 🎨 Color Quick Reference

### Using Tailwind Brand Colors
```jsx
// Background
<div className="bg-nexus-navy">Navy background</div>
<div className="bg-nexus-dark">Dark background</div>

// Text
<span className="text-nexus-teal">Teal text</span>
<span className="text-nexus-aqua">Aqua text</span>

// Gradient
<h1 className="gradient-text">Gradient text heading</h1>
<div className="bg-nexus-gradient">Button with gradient</div>
```

### Color Hex Values Quick Copy
```
Teal:    #00A8A8
Blue:    #1E6FD9
Navy:    #0A192F
Aqua:    #A8DADC
Dark:    #0A1929
Gray:    #6B7280
```

---

## 🧩 Component Snippets

### Create New Feature Card

```tsx
// In sections/Features.tsx - add to features array:
{
  title: 'New Feature Title',
  description: 'Feature description here',
  icon: (
    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M..." />
    </svg>
  ),
}
```

### Create New Problem Card

```tsx
// In sections/Problem.tsx - add to problems array:
{
  number: '5',
  title: 'Your Problem Title',
  description: 'Description of the problem',
}
```

### Create New Why Us Card

```tsx
// In sections/WhyUs.tsx - add to reasons array:
{
  icon: '⚡',  // Emoji or icon
  title: 'Your Reason',
  description: 'Why choose us for this reason',
}
```

### Create New Process Step

```tsx
// In sections/Process.tsx - add to steps array:
{
  number: '05',
  title: 'New Step Title',
  description: 'Step description here',
  color: 'from-nexus-teal to-nexus-blue',
}
```

---

## 🎬 Animation Snippets

### Scroll-triggered Fade In
```tsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Scroll + Slide Up
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Hover Lift Effect
```tsx
<motion.div
  whileHover={{ y: -10 }}
  className="..."
>
  Content
</motion.div>
```

### Staggered Children Animation
```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
  >
    {item.content}
  </motion.div>
))}
```

---

## 🔗 Navigation Link

### Add Navigation Item
```tsx
// In components/Navigation.tsx - add to navItems array:
{ label: 'Your Menu Item', href: '#your-section-id' }

// Then in your section:
<section id="your-section-id" className="...">
```

---

## 📧 Contact Form Customizations

### Add Form Field
```tsx
// In sections/Contact.tsx - add to state:
const [formData, setFormData] = useState({
  name: '',
  email: '',
  company: '',
  message: '',
  yourNewField: '', // Add here
});

// Add input in JSX:
<div>
  <label htmlFor="yourNewField" className="block text-sm font-medium mb-2">
    Your Field Label
  </label>
  <input
    type="text"
    id="yourNewField"
    name="yourNewField"
    value={formData.yourNewField}
    onChange={handleChange}
    className="w-full px-4 py-3 rounded-lg glass bg-white/5 border border-white/10 text-white placeholder-nexus-gray focus:outline-none focus:ring-2 focus:ring-nexus-teal"
    placeholder="Placeholder text"
  />
</div>

// Handle submission:
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  console.log('Form data:', formData);
  // Send to your backend
};
```

---

## 🎯 Button Variants

### Primary Button (Gradient)
```tsx
<button className="px-8 py-4 bg-nexus-gradient text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-nexus-teal/50 transition-all duration-300 transform hover:scale-105">
  Button Text
</button>
```

### Secondary Button (Outline)
```tsx
<button className="px-8 py-4 border-2 border-nexus-teal text-nexus-teal font-semibold rounded-xl hover:bg-nexus-teal/10 transition-all duration-300">
  Button Text
</button>
```

### Text Button (Link Style)
```tsx
<button className="text-nexus-teal hover:text-nexus-aqua transition-colors duration-300 font-semibold">
  Button Text
</button>
```

---

## 📦 Common Tailwind Classes

### Spacing
```
p-4      // Padding: 1rem (16px)
m-4      // Margin: 1rem (16px)
gap-4    // Gap between flex/grid items
px-6     // Horizontal padding
py-4     // Vertical padding
mb-8     // Margin bottom
mt-6     // Margin top
```

### Typography
```
text-lg      // Large text
text-xl      // Extra large
text-sm      // Small
font-bold    // Bold weight
font-semibold // Semi-bold
leading-tight // Tight line height
```

### Effects
```
rounded-lg        // Border radius
rounded-xl        // Larger radius
shadow-lg         // Large shadow
transition-all    // Smooth transitions
duration-300      // 300ms duration
opacity-50        // 50% opacity
blur-3xl          // Heavy blur
```

### Responsive
```
sm:text-lg     // Large text on small screens (640px+)
md:grid-cols-2 // 2 columns on medium screens (768px+)
lg:text-xl     // Extra large on large screens (1024px+)
hidden md:block // Hide on mobile, show on desktop
```

---

## 🎨 Glassmorphism Classes

### Glass Card
```tsx
<div className="glass p-8 rounded-xl">
  Content
</div>
```

### Glass with Border
```tsx
<div className="glass p-8 rounded-xl border border-nexus-teal/50">
  Content
</div>
```

### Glass Hover Effect
```tsx
<div className="glass p-8 rounded-xl hover:border-nexus-teal/50 border border-transparent transition-colors duration-300">
  Content
</div>
```

---

## 🔧 Environment Variables

### Using in Code
```typescript
// Client-side (public)
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS_ID;

// Server-side only
const apiKey = process.env.API_KEY;
const secret = process.env.SECRET_KEY;
```

### Add New Variable
1. Add to `.env.local`:
   ```
   NEXT_PUBLIC_MY_VAR=value
   ```

2. Use in code:
   ```tsx
   const myValue = process.env.NEXT_PUBLIC_MY_VAR;
   ```

---

## 📱 Responsive Grid Patterns

### 1-2-3 Column Layout
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* Items automatically stack on mobile, 2 cols on tablet, 3 on desktop */}
</div>
```

### 2-Column on Desktop
```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
  {/* Single column on mobile, 2 on desktop */}
</div>
```

### Full Width Content
```tsx
<div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Responsive padding + max width + centered */}
</div>
```

---

## 🎯 Text Animation Patterns

### Gradient Text
```tsx
<h1 className="gradient-text">
  Animated Gradient Text
</h1>
```

### Heading with Span Highlight
```tsx
<h2 className="text-white">
  Normal text with{' '}
  <span className="gradient-text">Highlighted Part</span>
</h2>
```

### Large Heading (Hero)
```tsx
<h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 gradient-text leading-tight">
  Large Headline
</h1>
```

---

## 🚀 Performance Quick Checks

### Check Build Size
```bash
npm run build
# Look for "Page Size" in output
```

### Analyze Bundle
```bash
npm run build -- --analyze
# Install @next/bundle-analyzer first if needed
```

### Test 3D Performance
1. Open page in browser
2. Press F12 (DevTools)
3. Go to "Performance" tab
4. Record and check FPS

---

## 🔐 Security Checklist

- [ ] Never commit `.env.local`
- [ ] Use `NEXT_PUBLIC_` only for non-sensitive data
- [ ] Validate form inputs server-side
- [ ] Use HTTPS in production (automatic on Vercel)
- [ ] Keep dependencies updated: `npm audit`

---

## 📝 Common Modifications

### Change Button Text Globally
Search: `Get Demo`
Replace: `Your Button Text`

### Change Company Email
Search: `info@nexusoceanni.com`
Replace: `your@email.com`

### Change Hero Headline
Search: `Revolutionize Maritime with AI-Augmented Workforce`
Replace: `Your Headline`

### Change All Section Titles
Search across all `sections/*.tsx` files

### Change Brand Name
Search: `Nexus Ocean AI`
Replace: `Your Company Name`

---

## 🎓 Useful Keyboard Shortcuts

### VS Code
```
Ctrl+Shift+F    Find and replace in workspace
Ctrl+/          Comment/uncomment line
Alt+Up/Down     Move line up/down
Ctrl+D          Select next word
Ctrl+H          Find and replace
```

### Browser DevTools (F12)
```
Ctrl+Shift+M    Toggle mobile view
Ctrl+Shift+P    Command palette
Ctrl+Shift+J    Console
Elements Tab    Inspect elements
```

---

## 💾 File Save Checklist

After making changes:
- [ ] Save file (Ctrl+S)
- [ ] Wait for Fast Refresh to show in terminal
- [ ] Hard refresh browser (Ctrl+Shift+R)
- [ ] Check for console errors (F12)
- [ ] Test on mobile view

---

## 🆘 Error Messages Quick Fix

### "Module not found: @/components/..."
- Check file path is correct
- Verify `tsconfig.json` has paths
- Restart dev server

### "Cannot read property of undefined"
- Check component is exported correctly
- Verify props are passed
- Check component file exists

### "Tailwind class not working"
- Is it a custom color? Check `tailwind.config.js`
- Need to: Save file + refresh browser
- Check syntax: `className="..."`

### "3D hero not showing"
- Check WebGL support: [webgl test](https://get.webgl.org/)
- Check browser console for errors
- Try different browser

---

**Pro Tip**: Keep this file open while developing for quick reference! 🚀

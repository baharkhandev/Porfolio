# Quick Code Reference - Project Banner Implementation

## Updated Data Structure (src/data/projects.js)

### Export your projectData:
```javascript
export const projectData = [
  {
    title: 'Walking Heroes Merchant App',
    period: '2025',
    bullets: [
      'Enables merchants to manage and validate digital vouchers.',
      'Allows instant QR code scanning for secure voucher redemption.',
      'Uses company-based access with unique keys for employee login.',
      'Tracks real-time voucher transactions and redemption history.',
      'Built with Flutter and Riverpod for scalable state management.',
    ],
    bannerUrl: 'https://via.placeholder.com/600x300?text=Walking+Heroes+Merchant+App',
    // bannerUrl: "/src/assets/images/project-banners/walking-heroes-merchant.png",
    links: {
      github: null,
      android: 'https://play.google.com/store/apps/details?id=com.walkingheroes.merchant&pcampaignid=web_share',
      ios: 'https://apps.apple.com/us/app/walking-heroes-merchant-app/id6761868723',
    },
    tags: [
      'Dart', 'Flutter', 'Riverpod', 'QR Scanner', 
      'Token Management', 'Responsive Design',
      'Play Store Deployment', 'App Store Deployment',
    ],
  },
  // ... other projects with same structure
];

export const projects = projectData; // Backward compatibility
```

---

## Updated Component Structure (src/components/Projects.js)

### Key Sections:

#### 1. Import projectData
```javascript
import { projectData } from '../data/projects';

// Map through projectData instead of projects
{projectData.map((proj, idx) => (
  // ... card JSX
))}
```

#### 2. Banner Image Section (Inside each card)
```jsx
{/* Project Banner Image */}
<motion.div 
  className="relative w-full h-48 overflow-hidden bg-muted"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: idx * 0.1 }}
>
  <img 
    src={proj.bannerUrl} 
    alt={proj.title}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    loading="lazy"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
</motion.div>
```

#### 3. Card Content (Below Banner)
```jsx
<div className="relative z-10 p-6">
  {/* Title and Details button */}
  <div className="flex items-start justify-between gap-4 mb-3">
    <div className="flex-1">
      <motion.h3 className="text-lg font-semibold ...">
        {proj.title}
      </motion.h3>
      <p className="mt-1.5 text-xs text-muted-foreground">
        <strong>Period:</strong> {proj.period}
      </p>
    </div>
    {/* Details button with modal */}
  </div>

  {/* Bullet points */}
  <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
    {proj.bullets.slice(0, 2).map((b, i) => (
      <motion.li key={i} className="line-clamp-2">
        {b}
      </motion.li>
    ))}
  </ul>

  {/* Tech Stack Tags */}
  <div className="flex flex-wrap gap-1.5 mt-3">
    {proj.tags.slice(0, 4).map((t, i) => (
      <motion.span key={i} className="...">
        {t}
      </motion.span>
    ))}
    {proj.tags.length > 4 && (
      <motion.span className="...">
        +{proj.tags.length - 4}
      </motion.span>
    )}
  </div>

  {/* Action buttons */}
  <ProjectLinks links={proj.links} size="sm" className="mt-4" />
</div>
```

#### 4. Modal Enhancement
```jsx
<Dialog.Portal>
  <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
  <Dialog.Content className="...">
    {/* Banner image in modal */}
    <div className="mb-4 -mx-6 -mt-6">
      <img 
        src={proj.bannerUrl} 
        alt={proj.title}
        className="w-full h-60 object-cover rounded-t-xl"
        loading="lazy"
      />
    </div>

    <Dialog.Title>{proj.title}</Dialog.Title>
    {/* Rest of modal content */}
  </Dialog.Content>
</Dialog.Portal>
```

---

## Key CSS Classes Used

### Banner Container
```css
/* h-48 = 192px height */
/* w-full = 100% width */
/* object-cover = maintain aspect ratio, fill container */
/* group-hover:scale-110 = zoom on hover */
```

### Card Container
```css
/* rounded-xl = large rounded corners */
/* border-border/50 = subtle transparent border */
/* bg-card/50 = semi-transparent dark background */
/* backdrop-blur-sm = blur effect behind */
/* overflow-hidden = hide image overflow */
```

### Responsive Grid
```css
/* gap-6 = spacing between cards */
/* sm:grid-cols-2 = 2 columns on tablet */
/* xl:grid-cols-3 = 3 columns on desktop */
/* Default = 1 column on mobile */
```

### Tag Styling
```css
/* text-[10px] = small text for tags */
/* px-2 py-0.5 = small padding */
/* border-border/50 = subtle border */
/* bg-gradient-to-r from-muted/30 to-muted/50 = gradient background */
```

---

## Animation Effects

### Staggered Card Entrance
```javascript
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay: idx * 0.1 }}
// Each card enters 100ms after the previous
```

### Banner Zoom on Hover
```javascript
className="... group-hover:scale-110"
// Image scales up 10% when card is hovered
```

### Floating Accent Dot
```javascript
animate={{ 
  scale: [1, 1.3, 1],
  opacity: [0.7, 0.9, 0.7]
}}
transition={{ duration: 3, repeat: Infinity }}
// Continuously pulses in the corner
```

### Card Scale on Hover
```javascript
whileHover={{ 
  scale: 1.02,
  boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
}}
// Subtle scale with enhanced shadow
```

---

## Image Optimization Tips

### For Best Results:

1. **Banner Image Dimensions:**
   - Recommended: 600x300px
   - Aspect ratio: 16:9
   - Format: PNG, JPG, or WebP

2. **File Size:**
   - Optimize to <150KB per image
   - Use compression tools (TinyPNG, ImageOptim)
   - Consider WebP format for better compression

3. **Design Guidelines:**
   - Include project branding/logo
   - Show app interface or key feature
   - Use consistent color scheme
   - Include text overlay for clarity (optional)

---

## Converting from Placeholder to Local Images

### Step 1: Create folder
```bash
mkdir -p src/assets/images/project-banners
```

### Step 2: Add your images
```
src/assets/images/project-banners/
├── walking-heroes-merchant.png
├── ovation.png
├── boyia-currency.png
├── coyoote.png
└── dlc-martbd.png
```

### Step 3: Update projects.js
```javascript
// Change from:
bannerUrl: 'https://via.placeholder.com/600x300?text=Project+Name',
// bannerUrl: "/src/assets/images/project-banners/project-name.png",

// To:
// bannerUrl: 'https://via.placeholder.com/600x300?text=Project+Name',
bannerUrl: "/src/assets/images/project-banners/project-name.png",
```

---

## Component Imports

```javascript
// Projects.js imports:
import React from 'react';
import { ProjectLinks } from './ui/ProjectLinks';
import { projectData } from '../data/projects';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { FaGithub, FaAndroid, FaApple } from 'react-icons/fa';
// Note: ProjectLinks handles the icon imports
```

---

## Tailwind Classes Reference

| Purpose | Class | Notes |
|---------|-------|-------|
| Banner height | `h-48` | 192px |
| Banner width | `w-full` | 100% of container |
| Image fitting | `object-cover` | Maintain aspect ratio |
| Zoom effect | `group-hover:scale-110` | 10% scale on hover |
| Border radius | `rounded-xl` | Large corners |
| Dark background | `bg-card/50` | Semi-transparent |
| Border styling | `border-border/50` | Subtle border |
| Grid columns | `sm:grid-cols-2` | 2 on tablet |
| Grid columns | `xl:grid-cols-3` | 3 on desktop |
| Tag padding | `px-2 py-0.5` | Small spacing |
| Tag text | `text-[10px]` | Extra small text |
| Line truncate | `line-clamp-2` | Max 2 lines |
| Shadow hover | `hover:shadow-xl` | Enhanced shadow |

---

## Troubleshooting

### Images not showing
- Check that `bannerUrl` is a valid URL or correct file path
- Verify images are in `src/assets/images/project-banners/`
- Check browser console for 404 errors

### Banner overlapping title
- Banner is inside a separate `<div>` with `overflow-hidden`
- Content padding applied to `<div className="p-6">`
- Should not overlap with content

### Placeholder still showing
- Ensure you updated the `bannerUrl` value in `projectData`
- Check that the file path is correct (relative to public folder if needed)
- Clear browser cache

### Animations not smooth
- Ensure `framer-motion` is installed
- Check GPU acceleration (use `will-change` if needed)
- Reduce animation complexity if on older devices

---

## Files Modified

✅ `src/data/projects.js` - Added `projectData` with `bannerUrl` property
✅ `src/components/Projects.js` - Updated to display banners and new layout
✅ No changes to `src/components/ui/ProjectLinks.jsx` - Works perfectly as-is

---

## Next Feature Ideas

💡 **Future enhancements:**
- Add image carousel for multiple banners per project
- Implement image lightbox/gallery view
- Add video banner support
- Create banner image upload feature in admin panel
- Add animated banner with parallax scrolling effect

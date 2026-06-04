# CBNCC Team Page - Development Guide

## 🏗️ Architecture Overview

This React application follows a modular, component-driven architecture designed for:
- **Maintainability**: Clear separation of concerns
- **Scalability**: Easy to add new teams/members
- **Reusability**: Components are self-contained
- **Performance**: Optimized animations and rendering

---

## 📦 Core Architecture Patterns

### 1. Data-Driven Components

All team members are stored in separate JavaScript files:
```
src/data/
├── coreCouncil.js
├── techTeam.js
├── eventsOutreach.js
└── ...
```

Each exports an array:
```javascript
export const techTeam = [
  { id, name, role, course, batch, photo, bio, quote },
  // ... more members
];
```

**Benefits**:
- Easy to add/remove members
- Can be replaced with API calls
- Clean separation from UI components
- Testable data structure

### 2. Component Composition

```
TeamPage (Container)
├── TeamHero (Presentational)
├── TeamCarousel (Smart)
│   └── Carousel cards
├── ScrollIndicator (Presentational)
└── TeamSection (Smart) × 6
    └── MemberCard × N
        └── MemberOverlay (Modal)
```

**Component Types**:
- **Smart Components**: Handle state, data fetching, logic
  - `TeamCarousel`: Manages scroll state
  - `MemberCard`: Manages overlay state
  - `TeamSection`: Maps member data to cards

- **Presentational Components**: Pure UI rendering
  - `TeamHero`: Renders static hero
  - `ScrollIndicator`: Renders animation
  - `SectionTitle`: Renders title

### 3. CSS Modules

Each component has scoped styles:
```javascript
// Component.jsx
import styles from './Component.module.css';

export default function Component() {
  return <div className={styles.container}>...</div>;
}
```

**Benefits**:
- No global namespace pollution
- Styles scoped to component
- Easier refactoring
- No specificity wars

---

## 🎬 Animation Strategy

### Framer Motion Patterns

#### 1. Stagger Animation (Hero)
```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Use:
<motion.section variants={containerVariants} initial="hidden" animate="visible">
  <motion.h1 variants={itemVariants}>Title</motion.h1>
</motion.section>
```

#### 2. Scroll-Triggered Animation (Sections)
```javascript
<motion.section
  variants={containerVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.1 }}
>
  {/* Content */}
</motion.section>
```

#### 3. Hover Animation (Cards)
```javascript
const hoverVariants = {
  initial: { scale: 1 },
  hover: { scale: 1.02 },
};

<motion.div whileHover="hover" variants={hoverVariants}>
  {/* Card content */}
</motion.div>
```

#### 4. Modal Animation (Overlay)
```javascript
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

<AnimatePresence>
  {isOpen && (
    <motion.div variants={overlayVariants} exit="exit">
      <motion.div variants={contentVariants}>
        {/* Modal content */}
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
```

### Performance Considerations

1. **GPU Acceleration**
   - Only animate `transform` and `opacity`
   - Use `will-change` for carousel

2. **Reduced Motion**
   ```css
   @media (prefers-reduced-motion: reduce) {
     * {
       animation-duration: 0.01ms !important;
       transition-duration: 0.01ms !important;
     }
   }
   ```

3. **Lazy Loading**
   - `loading="lazy"` on images
   - Intersection Observer for scroll triggers

---

## 🔄 State Management

### Component State

#### MemberCard State
```javascript
const [isOverlayOpen, setIsOverlayOpen] = useState(false);

// Open overlay on card click
onClick={() => setIsOverlayOpen(true)}

// Pass to overlay
<MemberOverlay isOpen={isOverlayOpen} onClose={() => setIsOverlayOpen(false)} />
```

#### Carousel State
```javascript
const [scrollX, setScrollX] = useState(0);

// Update scroll position
useEffect(() => {
  const animation = setInterval(() => {
    setScrollX(prev => (prev - 2) % totalWidth);
  }, 50);
  return () => clearInterval(animation);
}, [totalWidth]);

// Apply to motion element
<motion.div style={{ x: scrollX }} />
```

**Current Approach**: Local component state
**Future**: Could migrate to Context API or Zustand for complex state

---

## 📱 Responsive Design System

### CSS Media Queries Strategy

```css
/* Mobile-first approach */
.element {
  font-size: 1rem;  /* Mobile default */
}

@media (min-width: 768px) {
  .element {
    font-size: 1.25rem;  /* Tablet */
  }
}

@media (min-width: 1024px) {
  .element {
    font-size: 1.5rem;  /* Desktop */
  }
}
```

### Grid Breakpoints

```css
.memberGrid {
  grid-template-columns: 1fr;  /* Mobile: 1 column */
}

@media (min-width: 768px) {
  .memberGrid {
    grid-template-columns: repeat(2, 1fr);  /* Tablet: 2 columns */
  }
}

@media (min-width: 1024px) {
  .memberGrid {
    grid-template-columns: repeat(4, 1fr);  /* Desktop: 4 columns */
  }
}
```

### Responsive Typography

Using CSS variables for consistent scaling:
```css
:root {
  --font-h1: 4rem;  /* 64px desktop */
  --font-body: 1rem;  /* 16px */
}

@media (max-width: 768px) {
  :root {
    --font-h1: 2.5rem;  /* 40px mobile */
  }
}

h1 {
  font-size: var(--font-h1);
}
```

---

## 🔌 Hooks Usage

### useEffect - Carousel Animation
```javascript
useEffect(() => {
  const animation = setInterval(() => {
    setScrollX(prev => {
      const newX = prev - 2;
      if (Math.abs(newX) >= totalWidth) return 0;
      return newX;
    });
  }, 50);

  return () => clearInterval(animation);
}, [totalWidth]);
```

### useRef - Scroll Indicator
```javascript
const scrollIndicatorRef = useRef(null);

useEffect(() => {
  const handleScroll = () => {
    if (scrollIndicatorRef.current) {
      const rect = scrollIndicatorRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        scrollIndicatorRef.current.style.opacity = '0';
      }
    }
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

---

## 🧪 Testing Checklist

### Functionality
- [ ] Member cards are clickable
- [ ] Overlay opens with correct data
- [ ] Close button works
- [ ] Outside click closes overlay
- [ ] Carousel scrolls continuously
- [ ] No carousel jumping

### Responsive
- [ ] 320px mobile layout
- [ ] 375px iPhone layout
- [ ] 425px mobile landscape
- [ ] 768px tablet (2 columns)
- [ ] 1024px laptop
- [ ] 1440px desktop (4 columns)
- [ ] 1920px ultrawide

### Performance
- [ ] Smooth carousel animation
- [ ] No lag on interactions
- [ ] Images load with lazy loading
- [ ] No console errors
- [ ] Overlay animations smooth

### Accessibility
- [ ] Keyboard navigation works
- [ ] Tab order is correct
- [ ] Focus states visible
- [ ] Alt text on images
- [ ] Close button accessible

---

## 🔧 Advanced Customization

### Changing Carousel Speed
In `TeamCarousel.jsx`:
```javascript
// Adjust animation speed
setInterval(() => {
  setScrollX(prev => prev - 2);  // Change 2 to faster/slower
}, 50);  // Change 50 to update frequency
```

### Customizing Grid Columns
In `TeamSection.module.css`:
```css
.memberGrid {
  grid-template-columns: repeat(4, 1fr);  /* Change 4 to different number */
  gap: 2rem;  /* Change spacing */
}
```

### Modifying Colors
In `index.css`:
```css
:root {
  --color-primary: #111111;  /* Change text color */
  --color-background: #F7F7F5;  /* Change background */
}
```

---

## 🚀 Performance Optimization Tips

### 1. Image Optimization
```javascript
// Current: Placeholder
photo: "/members/name.jpg"

// Optimized: Smaller format
photo: "/members/name.webp"  // WebP format (smaller)

// Lazy loading already enabled
<img loading="lazy" src={...} />
```

### 2. Code Splitting
```javascript
// Current: All imported at once

// Optimized: Lazy load components
const TeamPage = lazy(() => import('./pages/TeamPage'));

<Suspense fallback={<Loading />}>
  <TeamPage />
</Suspense>
```

### 3. Memoization
```javascript
import { memo } from 'react';

// Prevent unnecessary re-renders
const MemberCard = memo(function MemberCard({ member, index }) {
  return (/* JSX */);
});
```

### 4. useMemo for Expensive Calculations
```javascript
const processedMembers = useMemo(() => {
  return members.map(/* expensive operation */);
}, [members]);
```

---

## 🐛 Debugging Guide

### Console Logging
```javascript
// Log render count
console.log('MemberCard rendered');

// Log state changes
console.log('Overlay open:', isOverlayOpen);

// Log animation values
console.log('Scroll position:', scrollX);
```

### Browser DevTools
1. **Elements**: Inspect component structure
2. **Console**: Check for errors
3. **Performance**: Profile animations
4. **Network**: Check image loading
5. **Responsive Design**: Test breakpoints

### Common Issues

**Carousel jumping:**
- Check totalWidth calculation
- Verify animation interval timing
- Ensure transform uses translate only

**Overlay not closing:**
- Check click handler on backdrop
- Verify state update logic
- Check AnimatePresence wrapper

**Images not loading:**
- Check file paths
- Verify public folder structure
- Check network tab for 404s

---

## 📚 Additional Resources

### Framer Motion
- [Documentation](https://www.framer.com/motion/)
- [Animation types](https://www.framer.com/motion/animation/)

### React Hooks
- [Official Docs](https://react.dev/reference/react/hooks)

### CSS Grid
- [MDN Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)

### Responsive Design
- [Mobile-first approach](https://www.nngroup.com/articles/mobile-first-responsive-web-design/)

---

**Created**: June 4, 2026
**Last Updated**: June 4, 2026

# CBNCC Team Page - Quick Setup Guide

## ⚡ Quick Start

### 1. Start Development Server
```bash
cd "d:\Projects\cbncc-about, vision and quote\CBNCC-team"
npm run dev
```
Server runs on: `http://localhost:5173` (or next available port)

### 2. View the Page
Open browser to `http://localhost:5173`

The page displays:
- Hero section: "MEET OUR TEAM" + "Backbone of This Club"
- Infinite carousel: Core Council members
- 6 team sections with member grids
- Responsive layout adapts to screen size

---

## 📝 Adding/Modifying Team Members

### ✏️ Quick Edit Existing Member

1. Find the member's data file:
   - `src/data/techTeam.js`
   - `src/data/eventsOutreach.js`
   - `src/data/designTeam.js`
   - etc.

2. Edit the member object:
```javascript
{
  id: 102,
  name: "Vaibhav Singh",  // ← Edit name
  role: "Tech Team",
  course: "B.Tech in CSE", // ← Edit course
  batch: "2024-28",       // ← Edit batch
  photo: "/members/vaibhav-singh.jpg",
  bio: "Your updated bio here",
  quote: "Your inspirational quote"
}
```

3. **Save** - Changes appear instantly (HMR)

### ➕ Add New Member

1. Open the team's data file
2. Add object to the array:
```javascript
{
  id: 999,  // Use next available ID
  name: "New Person",
  role: "Team Position",
  course: "B.Tech in XYZ",
  batch: "2024-28",
  photo: "/members/new-person.jpg",
  bio: "Professional description",
  quote: "Inspirational quote"
}
```

3. **Save** - New member appears in grid

---

## 🖼️ Replace Placeholder Images

1. Add actual member photos to: `public/members/`
2. Update `photo` paths in data files:
```javascript
photo: "/members/vaibhav-singh.jpg"  // Maps to public/members/vaibhav-singh.jpg
```

---

## 🎨 Styling Quick Reference

### Component Styles
Each component has its own CSS Module:
- `TeamHero.module.css` - Hero section styles
- `TeamCarousel.module.css` - Carousel styles
- `MemberCard.module.css` - Member card styles
- etc.

### Global Styles
- `src/index.css` - Typography, colors, global theme
- `src/App.css` - App-level styles

### Modify Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --color-primary: #111111;              /* Text color */
  --color-background: #F7F7F5;           /* Background */
  --color-text-secondary: #6E6E6E;       /* Muted text */
}
```

### Responsive Breakpoints
In CSS:
```css
@media (max-width: 1024px) { /* Laptop */ }
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 600px) { /* Mobile */ }
@media (max-width: 425px) { /* Mobile S */ }
```

---

## 🔍 Component Overview

### Pages
- **TeamPage.jsx** - Main page, imports all sections and data

### Components
- **TeamHero** - Title and subtitle section
- **TeamCarousel** - Infinite scrolling Core Council carousel
- **ScrollIndicator** - Animated scroll indicator (↓)
- **TeamSection** - Generic section wrapper with title + grid
- **MemberCard** - Individual member card (clickable)
- **MemberOverlay** - Modal showing full member details
- **SectionTitle** - Reusable section heading

### Data
- **coreCouncil.js** - 7 members (President, Secretary, etc.)
- **techTeam.js** - 6 members
- **eventsOutreach.js** - 5 members
- **designTeam.js** - 4 members
- **videoTeam.js** - 2 members
- **socialMedia.js** - 4 members
- **advisoryCouncil.js** - 5 members

---

## 🎯 Key Features

### Hero Section
- Large typography: "MEET OUR TEAM"
- Fade-in animation
- Responsive sizing

### Carousel
- Auto-scrolling Core Council
- Infinite loop (seamless)
- No visible jumping
- GPU accelerated

### Member Cards
- Show: Name, Role, Photo
- Click to open overlay
- Hover scale animation
- Shadow on hover

### Member Overlay
- Shows full details: Name, Role, Course, Batch
- Bio section
- Inspirational quote
- Close button (X)
- Click outside to close

### Responsive Design
- **4 columns**: Desktop (1440px+)
- **2 columns**: Tablet/Laptop (768px-1024px)
- **1 column**: Mobile (< 600px)
- No overflow or clipping

---

## 📱 Testing on Mobile

### Chrome DevTools
1. Press `F12` to open DevTools
2. Click device icon (top-left)
3. Select phone device (iPhone 12, Pixel 5, etc.)
4. Test responsive layout

### Manual Testing Sizes
- 320px - Mobile S
- 375px - Mobile M (iPhone)
- 425px - Mobile L
- 768px - Tablet
- 1024px - Laptop
- 1440px - Desktop
- 1920px - Full HD

---

## 🐛 Troubleshooting

### Page Not Loading
```bash
# Rebuild
npm run dev

# Check port (5173 or next available)
# Clear browser cache (Ctrl+Shift+Delete)
```

### Images Not Showing
- Check `public/members/` folder exists
- Verify photo paths in data files
- Check console for 404 errors

### Carousel Jumping
- Hardware acceleration should be on
- Check Framer Motion version
- Clear browser cache

### Styles Not Updating
- CSS Modules scope styles correctly
- HMR should auto-update
- Check CSS file is imported in component

---

## 📊 File Tree (Important Files)

```
src/
├── pages/TeamPage.jsx ......................... Main page
├── components/
│   ├── TeamHero/TeamHero.jsx
│   ├── TeamCarousel/TeamCarousel.jsx
│   ├── MemberCard/MemberCard.jsx
│   ├── MemberOverlay/MemberOverlay.jsx
│   └── TeamSection/TeamSection.jsx
├── data/
│   ├── coreCouncil.js
│   ├── techTeam.js
│   ├── eventsOutreach.js
│   ├── designTeam.js
│   ├── videoTeam.js
│   ├── socialMedia.js
│   └── advisoryCouncil.js
├── App.jsx ................................... Root component
├── index.css ................................. Global styles
└── main.jsx .................................. Entry point
```

---

## 🚀 Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Output in dist/ folder (ready to deploy)
```

---

## ✅ Checklist for Updates

- [ ] Updated member data files
- [ ] Added/replaced member photos
- [ ] Tested on mobile (DevTools)
- [ ] Tested on tablet
- [ ] Tested overlay interactions
- [ ] Verified no console errors
- [ ] Built production version
- [ ] Ready to deploy

---

## 💡 Tips & Tricks

### Hot Module Replacement (HMR)
- Save any file → page updates instantly
- No need to refresh
- State preserved during dev

### Member Card Hover
- Desktop: Hover to see scale effect
- Mobile: Tap card to open overlay
- Close overlay: Click X or outside

### Performance
- Carousel uses GPU acceleration
- Lazy loading for images
- CSS Modules prevent style conflicts
- Efficient animations with Framer Motion

---

## 📞 Support

For issues or questions:
1. Check this guide first
2. Review component comments
3. Check browser console (F12)
4. Contact development team

---

**Last Updated**: June 4, 2026

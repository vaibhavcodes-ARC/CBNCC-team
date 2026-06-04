# CBNCC Team Page - React Implementation

A fully dynamic, reusable, and production-ready React implementation of the CBNCC Team Page. This refactor transforms the original static Stitch design into a modern, scalable React architecture while maintaining pixel-perfect visual fidelity.

## 🎯 Project Overview

This implementation converts the existing Stitch-generated static Team page into a dynamic React application with:

- **Dynamic Data Architecture**: All team members stored in separate data files for easy maintenance
- **Infinite Carousel**: Seamless Core Council showcase with GPU-accelerated animations
- **Interactive Member Cards**: Hover/tap interactions revealing detailed member information
- **Premium Design System**: Consistent with the original CBNCC aesthetic (monochrome, editorial, sophisticated)
- **Full Responsiveness**: Optimized for 320px to 1920px+ screens
- **Framer Motion Animations**: Smooth, purposeful micro-interactions
- **Accessibility First**: Semantic HTML, keyboard navigation, and accessible overlays

## 📁 Project Structure

```
src/
├── pages/
│   ├── TeamPage.jsx              # Main container component
│   └── TeamPage.module.css       # Page-level styles
├── components/
│   ├── TeamHero/
│   │   ├── TeamHero.jsx          # Hero section with title
│   │   └── TeamHero.module.css   # Hero styles
│   ├── TeamCarousel/
│   │   ├── TeamCarousel.jsx      # Infinite scrolling carousel
│   │   └── TeamCarousel.module.css # Carousel styles
│   ├── ScrollIndicator/
│   │   ├── ScrollIndicator.jsx   # Animated scroll indicator
│   │   └── ScrollIndicator.module.css
│   ├── TeamSection/
│   │   ├── TeamSection.jsx       # Team section with grid
│   │   └── TeamSection.module.css # Section styles
│   ├── MemberCard/
│   │   ├── MemberCard.jsx        # Individual member card
│   │   └── MemberCard.module.css # Card styles
│   ├── MemberOverlay/
│   │   ├── MemberOverlay.jsx     # Modal overlay for details
│   │   └── MemberOverlay.module.css # Overlay styles
│   └── SectionTitle/
│       ├── SectionTitle.jsx      # Reusable section titles
│       └── SectionTitle.module.css
├── data/
│   ├── coreCouncil.js            # Core Council members
│   ├── techTeam.js               # Tech Team members
│   ├── eventsOutreach.js         # Events & Outreach Team
│   ├── designTeam.js             # Design Team
│   ├── videoTeam.js              # Video Team
│   ├── socialMedia.js            # Social Media Team
│   └── advisoryCouncil.js        # Advisory Council
├── App.jsx                        # Root component
├── App.css                        # Global App styles
├── index.css                      # Global styles & typography
└── main.jsx                       # Vite entry point
```

## 🎨 Design System

### Typography

**Fonts**: Imported from Google Fonts

- **Hero/Headings**: `Sora` (400, 500, 600, 700)
- **Body/Navigation**: `Space Grotesk` (300, 400, 500, 600, 700)

### Color Palette

- **Primary Text**: `#111111`
- **Background**: `#F7F7F5`
- **Secondary Text**: `#6E6E6E`
- **Borders**: `rgba(0, 0, 0, 0.08)`
- **White**: `#ffffff`

### Responsive Breakpoints

- **Mobile S**: 320px
- **Mobile M**: 375px
- **Mobile L**: 425px
- **Tablet**: 768px
- **Laptop**: 1024px
- **Desktop**: 1440px
- **Ultra-wide**: 1920px+

## 🔧 Technology Stack

### Core
- **React 18+**: Component library
- **Vite**: Build tool and dev server
- **React DOM**: DOM rendering

### Animations & Interactions
- **Framer Motion**: Animations and interactions
- **React Intersection Observer**: Scroll-based triggers

### Utilities
- **React Icons**: Icon library (if needed for future features)
- **CSS Modules**: Component-scoped styling

## 📦 Installation

### Prerequisites
- Node.js 16+
- npm 8+

### Setup

```bash
# Navigate to project directory
cd "d:\Projects\cbncc-about, vision and quote\CBNCC-team"

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server will start on `http://localhost:5173` (or next available port).

## 🚀 Features

### 1. Hero Section
- Large, impactful heading: "MEET OUR TEAM"
- Subtitle: "Backbone of This Club"
- Fade-up animation on page load
- Responsive typography scaling

### 2. Infinite Carousel
- Seamless loop of Core Council members
- Auto-scrolling without visible jumps
- GPU-accelerated transforms
- Responsive card sizing
- Smooth hover effects

### 3. Team Sections
Six distinct sections, each displaying members in a responsive grid:
1. **Tech Team** (6 members)
2. **Events & Outreach** (5 members)
3. **Design Team** (4 members)
4. **Video Team** (2 members)
5. **Social Media** (4 members)
6. **Advisory Council** (5 members)

### 4. Member Grid Responsive Layout
- **Desktop (1440px+)**: 4 columns
- **Laptop (1024px)**: 2 columns
- **Tablet (768px)**: 2 columns
- **Mobile (< 600px)**: 1 column

### 5. Member Card Interactions

**Desktop**: Hover effect triggers animation
**Mobile**: Tap interaction

Effects:
- Scale animation (1 → 1.02)
- Shadow elevation
- Image zoom

### 6. Member Overlay Modal

When a member card is clicked/tapped, a premium modal displays:
- **Left Side**: Member photo
- **Right Side**: 
  - Member name
  - Role/position
  - Course and batch
  - Professional bio
  - Inspirational quote
  - Close button (X)

**Desktop**: Two-column layout
**Mobile**: Single-column stacked layout

### 7. Animations

All animations use Framer Motion for performance:
- **Hero**: Fade and slide-up
- **Sections**: Stagger reveal (whileInView)
- **Cards**: Scale on hover
- **Overlay**: Fade + slide animations
- **Scroll Indicator**: Pulse animation

## 📊 Data Structure

Each team member object contains:

```javascript
{
  id: 1,                           // Unique identifier
  name: "Member Name",             // Full name
  role: "Position/Title",          // Role in team
  course: "B.Tech in CSE",        // Academic program
  batch: "2024-28",               // Graduation batch
  photo: "/members/photo.jpg",    // Image path (placeholder)
  bio: "Professional description", // Member bio
  quote: "Inspirational quote"    // Leadership quote
}
```

## 🔄 Adding New Team Members

### To add a member to an existing team:

1. Open the corresponding data file (e.g., `src/data/techTeam.js`)
2. Add a new object to the array with required fields
3. Save the file - changes are hot-reloaded

```javascript
export const techTeam = [
  // ... existing members
  {
    id: 999,
    name: "New Member",
    role: "Tech Team",
    course: "B.Tech",
    batch: "2024-28",
    photo: "/members/new-member.jpg",
    bio: "Description",
    quote: "Inspiring quote"
  }
];
```

### To create a new team:

1. Create `src/data/newTeam.js`
2. Export an array of members following the structure above
3. Import in `src/pages/TeamPage.jsx`
4. Add a new `<TeamSection>` component

```javascript
import { newTeam } from '../data/newTeam';

// In TeamPage.jsx:
<TeamSection title="New Team" members={newTeam} />
```

## 🖼️ Image Handling

### Current Implementation
- Uses placeholder images from `api.placeholder.com`
- Falls back gracefully if images fail to load

### Future Implementation
1. Replace placeholder URLs with actual member photos
2. Store images in `public/members/` folder
3. Update photo paths in data files
4. Implement lazy loading optimization
5. Consider image compression/optimization

## ♿ Accessibility

The implementation includes:

- ✅ Semantic HTML structure
- ✅ Alt text on all images
- ✅ Keyboard navigation support
- ✅ Focus states on interactive elements
- ✅ ARIA labels where appropriate
- ✅ Reduced motion media query support
- ✅ Proper heading hierarchy

## 🎬 Animation Performance

Animations are optimized using:
- **Framer Motion**: Hardware-accelerated transforms
- **CSS Transforms**: `translate`, `scale` (not position/dimensions)
- **Will-change**: Applied to scrolling elements
- **GPU Acceleration**: Applied to carousel
- **Reduced Motion**: Respects user preferences

## 📱 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari 14+, Chrome Android)

## 🔧 Development Workflow

### Hot Module Replacement (HMR)
Changes to components, styles, and data files are instantly reflected in the browser.

### CSS Modules
Each component has a `.module.css` file scoped to that component:
```javascript
import styles from './Component.module.css';

export default function Component() {
  return <div className={styles.container}>...</div>;
}
```

### Component Testing
Test member interactions:
1. Hover/click on member cards
2. Verify overlay opens with correct data
3. Test close functionality
4. Check responsive breakpoints

## 🚀 Production Build

```bash
# Build optimized production bundle
npm run build

# Outputs to dist/
```

Build optimizations include:
- Code minification
- Asset compression
- Tree-shaking
- CSS optimization
- Image optimization

## 📝 Future Enhancements

Potential improvements for the team page:

1. **Search & Filter**: Search members by name, role, or team
2. **Advanced Sorting**: Sort by team, batch, or name
3. **Social Links**: Add social media links to member profiles
4. **Export**: Generate team rosters/PDFs
5. **Analytics**: Track member card interactions
6. **Admin Panel**: CMS integration for managing members
7. **Member Availability**: Show online status or availability
8. **Team Statistics**: Display team metrics and achievements

## 🤝 Contributing

When modifying components:

1. Maintain CSS Module structure
2. Keep component logic simple and focused
3. Use Framer Motion for animations (no CSS animations)
4. Test responsive breakpoints
5. Ensure accessibility standards are met
6. Document complex logic with comments

## 📄 License

This project is part of CBNCC and follows institutional guidelines.

## 🙏 Credits

**Original Design**: CBNCC Design Team (Stitch Implementation)
**React Refactor**: Development Team
**Typography**: Google Fonts (Sora & Space Grotesk)

---

**Last Updated**: June 4, 2026

For questions or issues, contact the CBNCC development team.

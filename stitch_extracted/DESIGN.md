---
name: Cinematic Noir Tech
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#cfc4c5'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c6'
  primary: '#e2e2e2'
  on-primary: '#2f3131'
  primary-container: '#c6c6c6'
  on-primary-container: '#515253'
  inverse-primary: '#5d5e5f'
  secondary: '#c8c6c6'
  on-secondary: '#303030'
  secondary-container: '#474747'
  on-secondary-container: '#b6b5b4'
  tertiary: '#5cf7ff'
  on-tertiary: '#003739'
  tertiary-container: '#00dbe4'
  on-tertiary-container: '#005c60'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e3e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#464747'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#63f7ff'
  tertiary-fixed-dim: '#00dce5'
  on-tertiary-fixed: '#002021'
  on-tertiary-fixed-variant: '#004f53'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
  surface-lowest: '#0e0e0e'
  surface-low: '#1c1b1b'
  outline-ghost: rgba(255, 255, 255, 0.1)
typography:
  headline-xl:
    fontFamily: Bodoni Moda
    fontSize: 80px
    fontWeight: '700'
    lineHeight: 90px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 38px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.3em
  label-micro:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '500'
    letterSpacing: 0.2em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  margin-mobile: 20px
  margin-desktop: 64px
  gutter: 32px
  section-gap: 120px
  container-max: 1280px
---

## Brand & Style
The brand identity is authoritative, premium, and intellectual, leaning into a "Cinematic Noir" aesthetic. It targets a high-end technical community where precision meets artistry. 

The visual style is a blend of **Minimalism** and **Modern Editorial**. It utilizes deep obsidian surfaces, high-contrast typography, and purposeful grayscale imagery to evoke a sense of mystery and institutional prestige. The emotional response should be one of "exclusive belonging" and "architectural stability." Layouts are spacious and dramatic, using motion (infinite carousels and 3D perspective shifts) to create a dynamic, living interface that feels like a digital gallery rather than a standard webpage.

## Colors
The palette is rooted in a monochromatic spectrum of "Obsidian" and "Silver," punctuated by a singular, high-vibrancy "Electric Cyan" (Tertiary) used exclusively for interactive highlights and status labels. 

The background hierarchy uses subtle shifts in dark values to define depth: `#0e0e0e` for the deep background and `#1c1b1b` for primary containers. Text contrast is carefully managed—pure white or light silver for headlines, and a muted "On-Surface-Variant" (`#cfc4c5`) for secondary metadata to maintain a clean visual hierarchy.

## Typography
The typographic system relies on a high-contrast serif for drama and a technical monospaced font for utility.

- **Bodoni Moda** is used for display headlines, providing a luxurious, editorial feel. It should be typeset with tight leading and negative letter-spacing for large scales.
- **Hanken Grotesk** serves as the workhorse for body text, providing high legibility and a contemporary, clean look.
- **JetBrains Mono** is used for all "metadata" and labels, reinforcing the club's technical roots. It must always be uppercase with generous letter-spacing (`0.1em` to `0.3em`).

## Layout & Spacing
The layout follows a **Fixed Grid** approach for desktop content, constrained to a maximum width of 1280px, while utilizing fluid horizontal margins for responsive scaling. 

Whitespace is used aggressively to separate sections; a standard `120px` (section-gap) is applied between major content blocks to allow the "noir" aesthetic to breathe. Content cards are organized in a 4-column grid on desktop, reflowing to 2 columns on tablets and 1 on mobile. Navigation and footers utilize the same `margin-desktop` values to ensure perfect vertical alignment across the site.

## Elevation & Depth
Depth is created through **Low-contrast outlines** and **3D Perspective transforms** rather than traditional shadows. 

- **Ghost Borders:** Elements use a 1px solid border at 10% white opacity to define edges against dark backgrounds.
- **Tonal Stepping:** Surfaces elevate by getting slightly lighter (e.g., transitioning from `surface-lowest` to `surface-low`).
- **Interactive Depth:** On hover, cards utilize a `perspective(1000px)` transform and `rotateY/X` to physically lean toward the user's cursor.
- **Overlays:** Hover states trigger a high-opacity dark overlay (`surface-container-lowest/95`) with a primary-accented border (`tertiary/20`) to focus the user's attention.

## Shapes
The shape language is primarily **Soft (0.25rem)** for small UI elements like buttons, but scales up to **0.75rem (xl)** for cards and large containers to soften the high-contrast visuals. 

Media containers (images) should match the card corner radius or remain sharp if used in a full-bleed context. Buttons avoid being fully rounded (pill-shaped) to maintain the architectural and structured feel of the brand.

## Components
### Buttons
Primary buttons are high-contrast: White backgrounds with `#303030` text. They use a sharp/low radius and include a subtle `scale-105` transition on hover. Text is always `label-caps`.

### Cards (Team/Project)
The "Perspective Card" is the signature component. It features a grayscale image that transitions to color on hover. It uses the `ghost-border` and a vertical 3D tilt. Content inside uses `label-micro` for tags and `headline-lg-mobile` for names.

### Navigation
The TopNavBar uses an `80%` opacity background with a heavy `backdrop-blur-xl`. Links are `label-caps` and use the tertiary cyan color for the "active" state, indicated by a bottom border.

### Infinite Carousel
The carousel uses a linear animation for "eternal" movement. Items must have a fixed width (e.g., 300px) and consistent spacing (`gutter`).

### Inputs & Chips
Input fields (if any) should use the `surface-low` background with a `ghost-border`. Chips/Labels use the `label-micro` typography with high letter-spacing and tertiary colored text.
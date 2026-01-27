# Портфолио Дизайнера (Designer Portfolio)

## Overview

This is a static portfolio website for a web designer, built with vanilla HTML, CSS, and JavaScript. The site showcases design work, certificates, reviews, and contact information in a single-page format with smooth scrolling navigation and scroll-triggered animations.

The project is a lightweight, frontend-only website with no backend or database requirements. It's designed to be visually appealing with modern UI patterns including a fixed navigation header, card-based layout for portfolio items, and responsive design for mobile devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- Pure HTML5, CSS3, and vanilla JavaScript
- No build tools or bundlers required
- Static file serving only

**Key Design Patterns:**

1. **Single Page Application (SPA) Style Navigation**
   - All content exists on one HTML page with section anchors
   - Smooth scroll behavior for internal navigation links
   - Fixed header navigation that stays visible during scroll

2. **CSS Custom Properties (Variables)**
   - Centralized color theming using CSS variables in `:root`
   - Easy theme customization by modifying root variables
   - Colors: primary, accent, text, background light, and white

3. **Responsive Design**
   - Mobile-first considerations with burger menu for mobile navigation
   - Flexible grid layout for portfolio cards
   - Viewport-aware styling

4. **Component Structure:**
   - `header` - Fixed navigation with logo and menu links
   - `#home` - Hero section with headline and CTA
   - `#works` - Portfolio grid with card components
   - `#certs` - Certificates section (referenced in nav)
   - `#reviews` - Client testimonials (referenced in nav)
   - `#contact` - Contact information (referenced in nav)

### File Structure

```
/
├── index.html      # Main HTML document with all page content
├── style.css       # All styling including responsive rules
├── script.js       # JavaScript for animations and interactions
└── images/         # Static image assets (hero, portfolio works)
```

## External Dependencies

### CDN Libraries

1. **Font Awesome 6.0.0**
   - Source: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`
   - Purpose: Icon library for UI icons
   - No local installation required

2. **AOS (Animate on Scroll)**
   - Source: `https://unpkg.com/aos@next/dist/aos.css`
   - Purpose: Scroll-triggered animations for page elements
   - Initialized in script.js with 1000ms duration and once-only triggers

### Static Assets

- **Images Directory**: Contains hero image and portfolio work images
  - `images/hero.jpg` - Main hero section background
  - `images/work_1.jpg` - Portfolio item images

### No Backend Dependencies

- No server-side processing required
- No database connections
- No API integrations
- Can be deployed to any static hosting service (GitHub Pages, Netlify, Vercel, etc.)
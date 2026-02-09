# Airbnb Property Discovery Interface

A modern, interactive property discovery interface inspired by Airbnb's design language. Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

### 🎨 Design System
- **Modern Editorial meets Soft UI** aesthetic
- Custom color palette with Airbnb coral (#FF5A5F) and teal (#00A699) accents
- Warm cream background (#FFFBF7) with subtle paper grain texture
- Typography hierarchy using Fraunces (display), Plus Jakarta Sans (body), and Space Grotesk (mono)

### 🔍 Search & Discovery
- **Smart Search Header** with destination autocomplete, date picker, and guest selector
- **Dynamic Filter Bar** with pill-shaped chips for:
  - Price range slider
  - Amenities selection
  - Property type filtering
- **Real-time filter application** with smooth animations

### 🏠 Property Display
- **Masonry Grid Layout** with responsive property cards
- **Image Carousels** with smooth transitions and dot indicators
- **Wishlist Toggle** with animated heart icon and bounce effect
- **Hover States** with card lift, image scale, and price tooltip reveal
- **Quick View Button** for rapid property preview

### 🗺️ Interactive Map
- **Fixed Map Panel** (45% viewport width) showing property locations
- **Custom Price Pins** with hover effects and pulse animations
- **Pin-to-Card Sync** - hovering cards highlights map pins and vice versa
- **Map Hover Cards** showing property preview on pin hover
- **Fullscreen Toggle** for expanded map view

### ⚡ Performance Features
- **Infinite Scroll** with skeleton loading states
- **Staggered Card Animations** (40ms delays) for polished entrance
- **Intersection Observer** for efficient lazy loading
- **Optimized Re-renders** with proper state management

### 🎭 Interactions
- **Map Sync**: Hovering property cards highlights map pins with pulse effect
- **Quick View Modal**: Slide-up modal with property details, gallery, amenities, and booking CTA
- **Smooth Scrolling**: Clicking map pins scrolls to corresponding cards
- **Filter Pills**: Active filters show with glow effect and can be dismissed individually
- **Price Tooltips**: Total price revealed on card hover

## Project Structure

```
src/
├── components/
│   ├── discovery/
│   │   ├── PropertyDiscovery.tsx    # Main container component
│   │   ├── SearchHeader.tsx         # Search bar with filters
│   │   ├── FilterBar.tsx            # Smart filter chips
│   │   ├── PropertyCard.tsx         # Individual property card
│   │   ├── MapPanel.tsx             # Interactive map view
│   │   └── QuickViewModal.tsx       # Property quick view
│   ├── ui/                          # ShadCN UI components
│   └── home.tsx                     # Home page wrapper
├── data/
│   └── mockProperties.ts            # Property data and types
└── index.css                        # Global styles with fonts

```

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and builds
- **Tailwind CSS** for styling
- **ShadCN UI** for base components
- **Lucide React** for icons
- **React Day Picker** for date selection
- **Date-fns** for date formatting
- **Framer Motion** ready for advanced animations

## Key Design Decisions

### Component Architecture
- Modular, reusable components for maintainability
- Clear separation of concerns (data, UI, logic)
- Prop-driven for flexibility

### Animation Strategy
- Staggered entrance animations (40ms delays)
- 400ms duration for smooth, considered transitions
- CSS transforms for performance (translate, scale)
- Keyframe animations for complex sequences (pin drops)

### Layout Approach
- Fixed map panel (45% width) for persistent context
- Scrollable property grid with infinite loading
- Sticky header and filter bar for easy access
- Responsive grid (1-3 columns based on viewport)

### Performance Optimizations
- Intersection Observer for infinite scroll
- Image loading with proper aspect ratios
- Skeleton states during loading
- Efficient filter application

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type check
npx tsc --noEmit
```

## Customization

### Colors
Edit `tailwind.config.js` to modify the color palette:
```js
airbnb: {
  coral: "#FF5A5F",
  teal: "#00A699",
},
cream: "#FFFBF7",
```

### Fonts
Fonts are loaded from Google Fonts in `src/index.css`:
- Fraunces (display)
- Plus Jakarta Sans (body)
- Space Grotesk (mono)

### Mock Data
Add more properties in `src/data/mockProperties.ts`

## Future Enhancements

- Real backend integration
- Actual map implementation (Google Maps / Mapbox)
- Advanced filtering (dates, special amenities)
- User authentication and wishlist persistence
- Booking flow integration
- Property detail pages
- Reviews and ratings display
- Host profiles

## License

MIT

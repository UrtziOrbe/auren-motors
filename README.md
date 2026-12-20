# AUREN Motors

A premium automotive website and interactive vehicle configurator
built with React, TypeScript and Vite.

**[Live Demo](https://auren-motors-three.vercel.app/)**

## Overview

AUREN Motors is a fictional luxury automotive brand designed to
deliver a cohesive digital experience, from discovering vehicles
to creating a personalised configuration.

This frontend portfolio project combines responsive design,
interactive SVG rendering, client-side state management,
accessibility and performance optimisation within a modular
React architecture.

## Screenshots

### Homepage

![AUREN Motors homepage](docs/screenshots/homepage.webp)

### Model Selection

![Vehicle model selection](docs/screenshots/model-selection.webp)

### Interactive Configurator

![Interactive vehicle configurator](docs/screenshots/configurator.webp)

## Features

### Automotive Website

- Responsive, mobile-first layouts.
- Consistent premium visual identity and typography.
- Cinematic hero carousel with smooth crossfade transitions.
- Automatic playback with manual slide selection.
- Animated progress indicators and playback controls.
- Interactive vehicle collection.
- Scroll-triggered entrance animations using Intersection Observer.
- Keyboard navigation and reduced-motion support.

### Interactive Vehicle Configurator

A complete six-step vehicle configuration experience:

1. Model selection
2. Exterior colour
3. Wheels
4. Interior
5. Optional equipment
6. Configuration summary

The configurator includes:

- Three distinct vehicle models: AUREN GT, AUREN RS and AUREN EON.
- Dynamic SVG exterior, wheel and interior previews.
- Model-specific exterior geometries.
- Real-time pricing calculations.
- Persistent configuration using localStorage.
- Direct model selection through URL search parameters.
- Contact form validation and simulated submission.

## Technical Decisions

### Component Architecture

The application separates pages, sections, reusable components,
configuration data and custom hooks.

This structure keeps responsibilities clear, reduces duplicated
logic and improves maintainability.

### State Management

Application state is managed using React hooks.

Selected vehicle options, configuration details and total pricing
are derived from the current configuration rather than maintained
as independent, duplicated state.

### Dynamic SVG Rendering

Reusable SVG components allow vehicle geometries, exterior colours,
wheel designs and interior finishes to change dynamically without
requiring a separate image for every possible configuration.

### Cinematic Carousel

The hero carousel uses layered images, CSS animations and React
state to provide smooth visual transitions.

Additional images are loaded on demand, and the current image
remains visible until the requested image has loaded.

Playback can be controlled manually and respects reduced-motion
preferences and document visibility.

### Routing and Persistence

React Router handles client-side navigation, URL-based model
selection and fallback routes with a custom 404 page.

A dedicated scroll manager handles navigation between pages
and section anchors.

Vehicle configurations are persisted using localStorage and
validated when restored.

### Performance Optimisation

- WebP image compression.
- Lazy loading of non-critical images.
- Hero image preloading and fetch priority.
- On-demand carousel image loading.
- Route-based code splitting with React.lazy and Suspense.
- Viewport-triggered animations using Intersection Observer.

### Accessibility

- Semantic HTML and meaningful document structure.
- Keyboard-accessible interactive controls.
- Visible focus indicators.
- Accessible navigation and form controls.
- Native HTML dialog for the contact form.
- Carousel playback controls.
- Reduced-motion support.

## Performance

Lighthouse mobile audit of the production deployment,
using an emulated Moto G Power, Slow 4G throttling and
reduced motion.

| Category | Score |
| --- | ---: |
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

| Metric | Result |
| --- | ---: |
| First Contentful Paint | 0.8 s |
| Largest Contentful Paint | 2.0 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 0.8 s |

Lighthouse results may vary depending on network conditions,
device characteristics and animation timing. An audit with
standard animations enabled returned an accessibility score of 96.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| TypeScript | Static type checking |
| Vite | Development and production build tooling |
| React Router | Client-side routing |
| CSS | Responsive layouts, BEM and animations |
| SVG | Dynamic vehicle visualisation |
| Lucide React | Interface icons |
| Intersection Observer | Scroll-triggered animations |
| localStorage | Client-side configuration persistence |
| ESLint | Code quality |
| Git and GitHub | Version control |
| Vercel | Production deployment |

## Project Structure

```text
src/
├── assets/       # Images and visual assets
├── components/   # Reusable UI and configurator components
├── data/         # Vehicle and configuration data
├── hooks/        # Reusable React hooks
├── pages/        # Route-level page components
├── sections/     # Page sections
├── App.tsx      # Application structure and routing
├── index.css    # Global styles and design tokens
└── main.tsx     # Application entry point
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/UrtziOrbe/auren-motors.git
cd auren-motors
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check code quality |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Deployment

The application is deployed on Vercel.

Production website:
https://auren-motors-three.vercel.app/

## Project Scope

AUREN Motors is an independent frontend portfolio project
based on a fictional automotive brand.

Vehicle specifications, pricing and visualisations are conceptual.
The project includes AI-generated automotive imagery.

Configurations are stored locally in the browser.
The contact form validates user input and simulates a submission.
No backend service, commercial transaction or actual vehicle
reservation is provided.

## Author

**Urtzi Orbe**

[GitHub](https://github.com/UrtziOrbe)

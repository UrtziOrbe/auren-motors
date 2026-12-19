# AUREN Motors

An interactive premium automotive website and vehicle
configurator built with React, TypeScript and Vite.

## Overview

AUREN Motors is a fictional automotive brand combining
a premium digital experience with a fully interactive
vehicle configurator.

The project explores how responsive design, component-based
architecture and client-side state management can work
together to create a cohesive automotive experience.

## Features

### Automotive website

- Responsive, mobile-first layouts.
- Premium visual identity and typography.
- Interactive vehicle collection.
- Scroll-based entrance animations.
- Accessible navigation and keyboard interactions.

### Interactive configurator

A six-step configuration experience:

1. Model selection
2. Exterior colour
3. Wheels
4. Interior
5. Optional equipment
6. Configuration summary

The configurator includes:

- Three distinct vehicle models.
- Dynamic SVG exterior, wheel and interior previews.
- Real-time pricing calculations.
- Persistent configuration using localStorage.
- Direct model selection through URL search parameters.
- Contact form validation and simulated submission.

## Technical Decisions

### Component architecture

The application separates pages, sections, reusable
components, configuration data and custom hooks to
improve maintainability.

### State management

The configuration is managed through React state.
Vehicle details, selected equipment and pricing are
derived from the current configuration.

### Dynamic SVG rendering

Vehicle previews are rendered using reusable SVG
components, allowing exterior geometry, colours and
wheel designs to change dynamically without requiring
a separate image for every possible combination.

### Routing and persistence

React Router handles client-side navigation, URL-based
model selection and custom 404 pages.

Configuration data is persisted locally and validated
when restored.

### Performance

- WebP image optimization.
- Lazy loading of non-critical images.
- Hero image preloading and fetch priority.
- Route-based code splitting with React.lazy and Suspense.

### Accessibility

- Semantic HTML.
- Keyboard navigation and visible focus indicators.
- Native dialog-based contact form.
- Reduced-motion support.
- Accessible form controls and navigation.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| React Router | Client-side navigation |
| CSS3 | Responsive layouts and animations |
| SVG | Interactive vehicle visualization |
| Lucide React | Interface icons |

## Project Structure

```text
src/
├── assets/
├── components/
├── data/
├── hooks/
├── pages/
├── sections/
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

Clone the repository and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Check code quality:

```bash
npm run lint
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Project Scope

AUREN Motors is an independent frontend portfolio project
based on a fictional automotive brand.

The vehicle specifications and pricing are conceptual.
The configuration is stored locally, and the contact
form simulates a submission without a backend service.

# Haircutter Landing

**Family-friendly hair salon landing page** with service tags, reviews carousel, lead form, and analytics integration — Next.js 16 + Tailwind CSS 4.

## Overview

A conversion-oriented site for a neighborhood hair studio serving women, men, and children. Service cards include popularity tags, a benefits checklist addresses common objections, and a structured booking form captures preferred contact method. Google Analytics script slot and Open Graph metadata included out of the box.

## Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Images:** next/image (hero photography)
- **Analytics:** next/script GA placeholder

## Features

- Tagged service menu (cuts, color, styling, events)
- Customer review highlights
- Multi-field booking form (name, phone, service, time, contact preference)
- Benefits strip (hygiene, punctuality, price transparency)
- Responsive hero and CTA sections
- Memoized form state for stable re-renders

## Getting Started

```bash
git clone https://github.com/AlimFullstack/haircutter.git
cd haircutter
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run lint` | ESLint |

### Optional analytics

Replace the GA measurement ID in `app/page.tsx` or move it to an environment variable before deploying.

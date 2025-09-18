
# Eventify — Event Organizing Company Website

## Features
- Modern, minimal, responsive design
- Red + Blue branding, Inter font
- Framer Motion animations (hover, fade, slide)
- Accessible navigation and forms
- Pages: Home, Gallery, Blog, Events, About, Contact
- SEO metadata, JSON-LD, OpenGraph
- Masonry gallery with lightbox
- Animated countdowns for events
- Contact form with validation
- Embedded Google Map

## Getting Started

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the site.

## Customization
- Colors: Edit `src/app/globals.css` for palette
- Logo: Update `src/components/Logo.tsx`
- Gallery images: Replace `/public/next.svg` and update `src/app/gallery/page.tsx`
- Social links: Update `src/components/Footer.tsx` and `OrganizationJsonLd.tsx`

## Accessibility
- Semantic HTML, alt text, keyboard navigation
- Sufficient color contrast

## Deployment
Standard Next.js deployment. See [Next.js docs](https://nextjs.org/docs/deployment).

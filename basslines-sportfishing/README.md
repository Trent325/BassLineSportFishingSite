# BassLines Sport Fishing

Static Astro + Tailwind website. Use Node.js 24.

## Develop and verify

```sh
npm ci
npm run dev
npm run check
npm run build
npm test
npm audit
```

Pages retain `/`, `/AboutUs`, `/Crew`, `/Charters`, and `/Trips`. Legacy `.html` links redirect through `vercel.json`. The old React single-page-app catch-all rewrite is intentionally removed.

## Vercel

Keep the project root directory set to `basslines-sportfishing`, use the Astro framework preset, `npm run build`, and output directory `dist`. Node is pinned to `24.x`. Preview the refresh branch before merging into `main`.

## Content

Charter prices and descriptions are in `src/data/trips.ts`; biographies are in `src/data/crew.json`. Phone links go directly to the existing business number. No booking or payment form is implied. Confirm prices, departure locations, crew information and equipment before launch.

Optimized WebP photos are in `public/images`. `scripts/optimize-images.mjs` regenerates them from existing original photos. The original homepage video is preserved with autoplay, mute, looping, a pause control and reduced-motion support.

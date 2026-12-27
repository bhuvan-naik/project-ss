# RainReserve – RWH Feasibility & Awareness Tool

React + Vite + TypeScript + Tailwind + Recharts + Leaflet. No backend, no API keys.

    npm install
    npm run dev      # local
    npm run build    # production build in dist/

Deploy: import the repo into Vercel or Netlify (build `npm run build`, output `dist`). Rewrites for client-side routing are included (`vercel.json`, `public/_redirects`).
Calculations: `src/utils/rwhCalculator.ts`. Rainfall: Open-Meteo archive API with built-in fallback for 8 cities in `src/data/cities.ts`.

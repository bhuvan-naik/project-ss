# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

RainReserve is a rainwater-harvesting feasibility and awareness tool for Indian cities. It is a client-only SPA (React 18, Vite, TypeScript, Tailwind 3, Recharts, Leaflet) with no backend and no API keys.

## Commands

```
npm install
npm run dev        # Vite dev server
npm run build      # tsc --noEmit, then vite build to dist/
npm run preview    # serve the production build
npx tsc --noEmit   # type-check only
```

No test runner or linter is configured. The type-check is the only automated check, and `noUnusedLocals` / `noUnusedParameters` make unused code fail the build.

## Architecture

Paths below are relative to `src/` unless they start with it or name a root config file.

**Calculation engine.** `src/utils/rwhCalculator.ts` is pure and has no React or I/O. `calculate(CalcInput)` returns everything shown to the user: harvest, demand, tank and pit sizing, pipe size, bill of quantities, savings and payback. Runoff coefficients, unit rates and sizing rules live there. Three places depend on it, so a formula change affects all of them:
- `components/calculator/useCalculator.ts` and the dashboard, both through `toCalcInput()` in `utils/assessment.ts`
- `pages/Home.tsx`, the quick estimate, with hard-coded household defaults
- `data/seed.ts`, which derives the seeded case studies through `harvestableLiters`

**Units.** Roof area is always held in m². Square feet exist only at the input and display edge (`SQFT_PER_SQM` in `utils/geo.ts`). Rainfall is in mm, volumes in litres, pit volume in m³ and money in ₹. Use `num` and `inr` from `utils/format.ts` for en-IN formatting.

**Rainfall flow.** When the position changes, `useCalculator` immediately applies `fallbackFor()` (the nearest city in `data/cities.ts`), then makes a debounced, abortable `fetchRainfall()` call to the Open-Meteo archive API. If the call fails, the built-in data stays in place and only the source label shows it. A reopened roof keeps its saved rainfall until `setPos` supplies a new array. Two details in `utils/rainfall.ts`:
- Peak intensity always comes from the nearest built-in city, even when the monthly data is live.
- The monthly average divides by a literal 10 that must match the 2014–2023 range in the URL.

**Maps.** `components/MapView.tsx` drives Leaflet directly through refs, not react-leaflet. The map is created once on mount, and separate effects sync props into it. Click handlers read the latest props through the `cb` ref, so new callbacks or flags used in map events must go through it too. `PinsMap` popups are built with `textContent` because roof names are typed by users, so never pass Leaflet an HTML string. Tiles come from OpenStreetMap's public server, which needs no key but is meant for light traffic only. (CARTO, used before, now requires a key.)

**Persistence.** Browser `localStorage` only:
- `rwh.assessments.v1` (`utils/storage.ts`) holds saved roofs. `details` is optional: roofs saved before it existed have no cost or savings, so `resultFor()` returns null for them and the dashboard must handle that. Home and the Community tab combine saved roofs with `buildSeeds()`, and the UI labels the seeds as examples. Coordinates are rounded to 2 decimals and the drawn outline is not saved, for privacy.
- `rwh.checklist.v1` (`pages/Awareness.tsx`) is keyed by phase and item index, so reordering `CHECKLIST` items in `data/awareness.ts` moves users' ticks to different items.

**Calculator.** `pages/Calculator.tsx` is a four-step wizard. All state lives in `useCalculator`, so steps can unmount freely. `/calculator?edit=<id>` reopens a saved roof.

**Dashboard.** `/dashboard` has My roofs and Community tabs (`?tab=community`), and `/community` redirects there. Calculator and Dashboard are lazy-loaded to keep Recharts and Leaflet out of the home page, so don't import those libraries from `App`, `Home` or shared `ui/` components.

**Print report.** "Save as PDF or print" is `window.print()`. `components/calculator/Report.tsx` is a separate print-only `<article>`, so a new input or result usually has to be added there and in `ResultsStep.tsx`. Its chart is hand-written SVG because Recharts can't measure a hidden container. Site chrome is hidden with `print:hidden`.

**Adding a city.** Add it to `data/cities.ts` for calculations and to `data/policies.ts` for compliance rules. The two lists are not linked by id.

**Deployment.** Vercel or Netlify, output `dist`. Client-side routes rely on the rewrites in both `vercel.json` and `public/_redirects`.

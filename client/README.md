# LearnMate AI — Web Client

React + Vite + TypeScript frontend for LearnMate AI.

## Prerequisites
- Node.js 20+
- Backend Express server running on `http://localhost:5000` (proxied at `/api`)

## Setup & Run
```bash
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Scripts
- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check (`tsc -b`) and build production bundle
- `npm test` — Run Vitest + React Testing Library tests once
- `npm run test:watch` — Run Vitest in watch mode

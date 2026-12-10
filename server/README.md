# LearnMate AI — Backend Server

Express.js + TypeScript + MongoDB (Mongoose) REST API for LearnMate AI.

## Prerequisites
- Node.js 20+
- MongoDB Community Server running locally on `mongodb://127.0.0.1:27017`
- Ollama with `gemma3:1b` (optional; core features work when Ollama is offline)

## Setup
```bash
npm install
cp .env.example .env
```

## Scripts
- `npm run dev` — Start development server with `tsx watch` on `http://localhost:5000`
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled server from `dist/server.js`
- `npm test` — Run Vitest unit and API tests

## API Documentation
See [API.doc.md](./API.doc.md).

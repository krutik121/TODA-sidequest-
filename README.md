# LearnMate AI

AI-powered to-do, learning, and productivity application. Users set learning goals, generate AI roadmaps, turn them into tasks, track progress, and consult an AI mentor.

## Tech Stack
- **Frontend (`client/`)**: React, Vite, TypeScript, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Recharts
- **Backend (`server/`)**: Express.js, TypeScript, MongoDB, Mongoose, Zod, JWT + bcrypt, Helmet, CORS
- **Local AI**: Gemma 3 via Ollama (called exclusively from Express)

## Getting Started

### Prerequisites
- Node.js 20+
- MongoDB Community Server (running locally)
- Ollama with Gemma 3 (optional; core task/goal features work offline)

### Installation
```bash
npm run install:all
```

### Environment Setup
Copy `.env.example` to `.env` in both `server/` and `client/` and update values as needed.

### Development
```bash
npm run dev
```
- Client runs on `http://localhost:5173`
- Server runs on `http://localhost:5000`

### Testing
```bash
npm test
```

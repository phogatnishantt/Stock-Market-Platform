# StockAI — Real-Time Stock Market Analytics Platform

A production-style full-stack platform inspired by TradingView, Robinhood, and Yahoo Finance.

## Features
- Live stock prices (Yahoo Finance API)
- Portfolio tracking with P&L
- Buy/sell simulation
- Watchlist
- AI sentiment analysis (HuggingFace)
- Historical charts (Recharts)
- JWT Authentication
- Real-time updates with Socket.IO
- PostgreSQL + Prisma ORM
- Redis caching
- Docker deployment

## Tech Stack
**Frontend:** React, Vite, Tailwind CSS, Recharts, Socket.IO Client  
**Backend:** Node.js, Express, PostgreSQL, Prisma, JWT, Socket.IO, Redis

---

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- Redis (optional, degrades gracefully)

### 1. Clone & Install

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### 2. Configure Environment

Copy `.env` files and fill in your values:

**server/.env**
```
PORT=5000
JWT_SECRET=your_secret_here
DATABASE_URL=postgresql://postgres:password@localhost:5432/stocks
REDIS_URL=redis://localhost:6379
HF_TOKEN=your_huggingface_token        # for AI sentiment
ALPHA_VANTAGE_KEY=your_key             # optional
FINNHUB_KEY=your_key                   # optional
```

**client/.env**
```
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

### 3. Setup Database

```bash
cd server
npx prisma migrate dev --name init
npx prisma generate
node prisma/seed.js   # optional demo user
```

### 4. Run Dev Servers

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm run dev
```

Frontend: http://localhost:3000  
Backend: http://localhost:5000

---

## Docker (Full Stack)

```bash
docker-compose up --build
```

---

## Deployment

| Service    | Platform              |
|------------|-----------------------|
| Frontend   | Vercel                |
| Backend    | Railway / Render      |
| Database   | NeonDB / Supabase     |
| Redis      | Upstash / Railway     |

---

## Demo Credentials (after seed)
- Email: `demo@stockai.com`
- Password: `password123`

---

## Project Structure

```
stock-market-platform/
├── client/          # React frontend
├── server/          # Express backend
├── nginx/           # Reverse proxy config
└── docker-compose.yml
```

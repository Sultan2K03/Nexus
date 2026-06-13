# Charter Nexus — Reference Backend (Node + Express + MySQL)

> ⚠️ **Reference only.** This Express server is **not** used by the Lovable app
> (which runs on TanStack Start + Lovable Cloud). It's a standalone template
> you can run on your own host (VPS, Render, Railway, EC2, etc.).

## Features

- Express 4 with Helmet, CORS, rate limiting, morgan logging
- MySQL 8 via `mysql2/promise` connection pool
- JWT auth (`/api/auth/register`, `/api/auth/login`)
- Sample resource: shipments CRUD (`/api/shipments`)
- Quote requests endpoint (`/api/quotes`)
- Tracking lookup (`/api/tracking/:trackingId`)
- Zod input validation, centralized error handling

## Setup

```bash
cd server
cp .env.example .env          # fill in DB + JWT secret
npm install
npm run db:init               # creates tables
npm run dev                   # http://localhost:4000
```

## Endpoints

| Method | Path                          | Description              |
|--------|-------------------------------|--------------------------|
| GET    | `/api/health`                 | Health check             |
| POST   | `/api/auth/register`          | Register user            |
| POST   | `/api/auth/login`             | Login → JWT              |
| GET    | `/api/shipments`              | List (auth)              |
| POST   | `/api/shipments`              | Create (auth)            |
| GET    | `/api/tracking/:trackingId`   | Public tracking lookup   |
| POST   | `/api/quotes`                 | Submit a quote request   |

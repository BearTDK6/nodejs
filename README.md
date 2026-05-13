# Backend Template

Production-ready Node.js + TypeScript backend boilerplate featuring Express, TypeORM, TypeDI, Redis, BullMQ, Zod validation, OpenAPI docs, Pino logging, Vitest, and Docker Compose.

## Scripts

- `npm run dev`: Start dev server with hot reload
- `npm run build`: Compile TypeScript to `dist/`
- `npm run start`: Start production build
- `npm run lint`: Run ESLint
- `npm run format`: Check Prettier format
- `npm run test`: Run Vitest
- `npm run migration:run`: Execute DB migrations
- `npm run seed`: Run seeders

## Endpoints

- `GET /api/health`: Liveness/readiness health check
- `GET /docs`: Swagger UI

## Quick Start

1. Copy env file: `cp .env.example .env`
2. Start infra: `docker compose up -d postgres redis`
3. Install dependencies: `npm install`
4. Run migrations: `npm run migration:run`
5. Start development: `npm run dev`

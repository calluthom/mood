# Mood

A mood tracking application built with Next.js, NestJS, Prisma, and Turborepo.

## Tech Stack

- **Frontend:** Next.js 16, React 19
- **Backend:** NestJS 11
- **Database:** SQLite with Prisma ORM
- **Monorepo:** Turborepo with pnpm

## Prerequisites

- Node.js >= 18
- pnpm 9.x

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Setup database
pnpm turbo db:push

# 3. Start development server
pnpm dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- API: [http://localhost:3001](http://localhost:3001)

## Project Structure

```
apps/
  web/          # Next.js frontend
  api/          # Nest.js backend
packages/
  database/     # Prisma schema and database client
  eslint-config/
  typescript-config/
```

## Database Commands

All commands can be run from the project root via Turbo:

| Command                  | Description                   |
| ------------------------ | ----------------------------- |
| `pnpm turbo db:generate` | Generate Prisma client        |
| `pnpm turbo db:push`     | Push schema to database (dev) |
| `pnpm turbo db:migrate`  | Run migrations (production)   |
| `pnpm turbo db:studio`   | Open Prisma Studio GUI        |

To clear all data from the database:

```bash
sqlite3 packages/database/dev.db "DELETE FROM Mood;"
```

## Scripts

| Command            | Description                        |
| ------------------ | ---------------------------------- |
| `pnpm dev`         | Start all apps in development mode |
| `pnpm build`       | Build all apps and packages        |
| `pnpm lint`        | Run ESLint                         |
| `pnpm check-types` | Run TypeScript type checking       |
| `pnpm format`      | Format code with Prettier          |

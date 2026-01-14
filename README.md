# Mood

A mood tracking application that allows users to record and visualize their emotional state over time. Built with a modern TypeScript stack using Next.js, NestJS, Prisma, and Turborepo.

## Overview

Mood is a simple yet effective mood tracking application where users can:

- Record their current mood (Pleasant, Sad, or Excited)
- View their mood history in a chronological list
- See real-time updates across multiple browser windows via WebSocket synchronization
- Experience smooth animations that reflect their selected mood

The application features a clean, animated UI with Lottie animations that respond to the user's mood selection, providing visual feedback that enhances the emotional tracking experience.

## Tech Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4
- **Backend:** NestJS 11
- **Database:** SQLite with Prisma ORM
- **Real-time:** Socket.io for WebSocket communication
- **Monorepo:** Turborepo with pnpm

## Prerequisites

- Node.js >= 20.19 (recommended: Node 22 LTS or higher)
- pnpm 9.x

## Getting Started

```bash
# 1. Install dependencies (this also sets up environment files automatically)
pnpm install

# 2. Push database schema
pnpm turbo db:push

# 3. Start development server
pnpm dev
```

Once running:

- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **API:** [http://localhost:3001](http://localhost:3001)

## Project Structure

```
apps/
  web/              # Next.js frontend
  api/              # NestJS backend
packages/
  database/         # Prisma schema and database client
  eslint-config/    # Shared ESLint configuration
  typescript-config/# Shared TypeScript configuration
```

## Available Scripts

| Command                  | Description                        |
| ------------------------ | ---------------------------------- |
| `pnpm dev`               | Start all apps in development mode |
| `pnpm build`             | Build all apps and packages        |
| `pnpm lint`              | Run ESLint                         |
| `pnpm check-types`       | Run TypeScript type checking       |
| `pnpm format`            | Format code with Prettier          |
| `pnpm turbo db:generate` | Generate Prisma client             |
| `pnpm turbo db:push`     | Push schema to database (dev)      |
| `pnpm turbo db:migrate`  | Run migrations (production)        |
| `pnpm turbo db:studio`   | Open Prisma Studio GUI             |

To clear all data from the database:

```bash
sqlite3 packages/database/dev.db "DELETE FROM Mood;"
```

---

## Design Decisions

### Architecture

- **Monorepo with Turborepo:** Chose this structure to maintain clear separation between frontend, backend, and shared packages while enabling efficient builds and caching.

- **Server Components vs Client Components:** Leveraged Next.js server components for initial data fetching and rendering, with client components only where interactivity is required. This optimizes performance and reduces client-side JavaScript.

- **Service Layer Separation:** Kept React components as "dumb" as possible, accepting props for display while business logic lives in service layers. This improves testability and maintainability.

- **SQLite with Prisma:** Selected SQLite for simplicity and portability—the database file lives in the repo, making setup trivial for reviewers. Prisma provides type-safe database access.

- **WebSocket for Real-time Updates:** Implemented Socket.io to sync mood state across multiple browser windows. Note: This approach works for development but would need to be replaced with a more robust solution (e.g., message queues, server-sent events) for production deployment on serverless platforms like Vercel.

### UI/UX Decisions

- **Empty State Design:** Created a custom empty state for when no moods have been recorded, as this wasn't specified in the designs.

- **Error State Design:** Implemented custom error handling UI for network failures or backend issues, as these weren't provided in the specifications.

- **Mood List Ordering:** Latest mood appears at the top of the list, sorted by creation date (newest first).

- **Current Mood Selection:** The user's current mood is determined by the most recently created mood entry. Selecting a previous mood in the list animates the mood container to display that mood but does not change the current mood.

---

## API Documentation

Base URL: `http://localhost:3001`

### REST Endpoints

#### Health Check

```
GET /
```

Returns a simple health check message.

**Response:** `string`

---

#### Get All Moods

```
GET /moods
```

Returns all recorded moods, ordered by creation date (newest first).

**Response:**

```json
[
  {
    "id": 1,
    "type": "Pleasant",
    "createdAt": "2024-01-14T10:30:00.000Z"
  },
  {
    "id": 2,
    "type": "Excited",
    "createdAt": "2024-01-14T09:15:00.000Z"
  }
]
```

---

#### Create Mood

```
POST /moods
```

Creates a new mood entry.

**Request Body:**

```json
{
  "type": "Pleasant" | "Sad" | "Excited"
}
```

**Response:**

```json
{
  "id": 3,
  "type": "Pleasant",
  "createdAt": "2024-01-14T11:00:00.000Z"
}
```

---

### WebSocket Events

Connect to the WebSocket server at `ws://localhost:3001`

#### Events

| Event         | Direction       | Payload | Description                          |
| ------------- | --------------- | ------- | ------------------------------------ |
| `moodCreated` | Server → Client | `Mood`  | Broadcast when a new mood is created |

---

## Third-Party Libraries

### Frontend (apps/web)

| Library                        | Purpose                                                             |
| ------------------------------ | ------------------------------------------------------------------- |
| `next`                         | React framework with server-side rendering and app router           |
| `react` / `react-dom`          | UI component library                                                |
| `@lottiefiles/dotlottie-react` | Render Lottie animations for mood visualizations                    |
| `socket.io-client`             | WebSocket client for real-time mood sync across browser windows     |
| `next-intl`                    | Internationalization support for potential multi-language expansion |
| `tailwindcss`                  | Utility-first CSS framework for rapid, consistent styling           |

### Backend (apps/api)

| Library                            | Purpose                                            |
| ---------------------------------- | -------------------------------------------------- |
| `@nestjs/common` / `core`          | NestJS framework for structured, scalable backend  |
| `@nestjs/platform-express`         | Express adapter for HTTP handling                  |
| `@nestjs/websockets` / `socket.io` | WebSocket support for real-time broadcasting       |
| `@prisma/client`                   | Type-safe database ORM                             |
| `@prisma/adapter-better-sqlite3`   | SQLite adapter for Prisma with better performance  |
| `rxjs`                             | Reactive programming utilities (NestJS dependency) |
| `dotenv`                           | Environment variable management                    |

### Database (packages/database)

| Library          | Purpose                                    |
| ---------------- | ------------------------------------------ |
| `prisma`         | Database schema management and migrations  |
| `@prisma/client` | Auto-generated type-safe database client   |
| `better-sqlite3` | High-performance SQLite driver for Node.js |

---

## Pre-Assignment Questions & Answers

### What changes/additions would you make to the design?

The mood body text varies in size between the different moods, would just set them to a specific size and not change it. Also the border radius is different for the pleasant mood background compared to the others, would need to change that to be matching.

For a real production app, a simple websocket would not do. For starters websockets don't work in Vercel and in general not a solid solution for a production app. Would use a message queue or another solution instead.

I would add more than 3 moods.

The UI doesn't make it clear where the current mood is on the list. It's the latest created mood but does that appear at the bottom or the top of the list? And what is the purpose of being able to select the previous moods as there are no specs saying that the user can edit or delete a previous mood.

There also isn't a design specified for when the user has not recorded their first mood, i.e. an empty state. So I will go with my own design for the empty state. There also isn't a design specified for when something goes wrong i.e. an internet error or backend crash, so again I'll come up with my own design for that scenario.

### List two or three features that you would consider implementing in the future that would add significant value to the project.

The obvious answer is that there are no users in the design, just one ubiquitous user that everyone shares so adding users to the design would be essential.

- Users/auth
- Message queue instead of WebSocket
- More moods and journal descriptions of the mood
- Ability to edit and delete previous moods
- Track moods over time with infographics and stats
- Push notifications for nudging user to record mood once a day

### Are there any clarifying questions you would ask?

**Assumptions:**

- Latest mood is on the top of the list, sorted by date. I would ask the UI designer about this as all the moods have the same date in the designs.
- The user's current mood is the latest created mood entry, I assume.
- Only current mood is selected.
- Only three moods.
- State is only synced between windows on one client, can't be synced across different devices because the database is local to each client, simple SQLite database stored in the repo.

**Clarifying question:** Selected mood in the designs suggests that you can select the past moods, but should this alter the current mood or just view the past moods using the mood container view? I assume that you can just view the past moods and that would animate the mood container to that mood that you selected but not alter the current mood.

---

## Post-Assignment Questions & Answers

### Describe the major design/build decisions and why you made them.

I tried to follow best practices while building the app. What I mean by this is that the components are as dumb as possible, accepting props to display in the UI, that the service layer is separate from the UI layer. Used Next.js's server components vs client components after researching how they work and determined that they would be perfect for this project, i.e the singular page component would be a server component that fetches the data, while the UI components to display the mood, the buttons, list items, etc would all be client components. Separation of concerns betweeen the servicer layer (server component) and the UI layer (client components), which follows clean architecture principles/=.

Followed the given monorepo structure as closely as possible. I wanted to demonstrate as best I can the best practises of monorepo structure to make the app as simple and easy to follow as possible while being maintanble, understandable, and easy to extend in the future.

Used Turbo to create an environment setup script so that the interviewers can run the app as easily as possible.

For the backend, followed Nest.js best practises to create a simple controller/route/database flow, using Prism as directed to interact with the database.

Chose SQLite as the database as it seemed to be the simplest and most lightweight database to set up and would work well for this assignment. And it was compatible with Prism.

### How long did the assignment take (in hours)?

| Category                   | Hours  |
| -------------------------- | ------ |
| Learning Framework         | 4      |
| Asset Setup (Figma/Lottie) | 2      |
| Coding                     | 6      |
| Debugging                  | 2      |
| Documentation              | 3      |
| **Total**                  | **16** |

_Note: Lottie took a little bit to figure out, the website wasn't downloading the correct coloured assets, so used AI to transform the colours correctly. As well as setting up typography, colours in Tailwind, padding, etc._

### If you could go back and give yourself advice at the beginning of the project, what would it be?

Spend more time upfront understanding the exact requirements and edge cases before diving into implementation.

### Do you feel that this assignment allowed you to showcase your abilities effectively?

I would say yes, as it allowed me to show off my skills in creating a complete application from start to finish. The only skills it doesn't cover is ongoing maintenance and new feature development, bug fixes, and continuous integration. As well as not working with multiple real stakeholders in a project.

### Are there any significant web development-related skills that you possess that were not demonstrated in this exercise?

- Search engine optimization
- User authentication
- Continuous integration as mentioned before
- Bug fixes
- New feature development
- Security
- Working with the designer to develop new features in the future of this hypothetical project
- Ensuring that the application UI performs well on mobile apps, was not mentioned in the acceptance criteria of this assignment that it works on mobile devices, nor were there mobile designs provided for diverse screen sizes

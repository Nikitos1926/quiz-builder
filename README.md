# Quiz Builder

A full-stack quiz creation platform: create quizzes with several question types, browse them in a dashboard and view each quiz on its own page.

**Backend:** Express 5, TypeScript, Prisma 7, SQLite, Zod
**Frontend:** Next.js 16 (Pages Router), React 19, Tailwind CSS 4, React Hook Form, Zod

## Requirements

- Node.js 24
- pnpm 10 or newer

## Getting started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`. The default values work out of the box.

### 3. Set up the database

```bash
pnpm --filter backend exec prisma migrate deploy
pnpm --filter backend exec prisma generate
```

This creates the SQLite database `backend/dev.db` and generates the Prisma client.

### 4. Start frontend and backend

```bash
pnpm dev
```

- Frontend: http://localhost:3000
- API: http://localhost:4000

## Creating a sample quiz

Open http://localhost:3000/create, enter a title, add questions of any type and click **Save quiz**.

## API

| Method   | Endpoint       | Description                                     |
| -------- | -------------- | ----------------------------------------------- |
| `POST`   | `/quizzes`     | Create a quiz                                   |
| `GET`    | `/quizzes`     | List quizzes with title and number of questions |
| `GET`    | `/quizzes/:id` | Get a quiz with all questions                   |
| `DELETE` | `/quizzes/:id` | Delete a quiz                                   |

## Code quality

```bash
pnpm lint
pnpm format
```

## Notes

- SQLite keeps the project runnable without Docker or a database server.
- All question types are stored in one `Option` table: BOOLEAN as "True" / "False", INPUT as one option with the correct answer, CHECKBOX as is.
- The Zod schema is duplicated in the backend and the frontend; in a larger project it would move to a shared package.

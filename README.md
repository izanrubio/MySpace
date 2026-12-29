# MySpace

Personal workspace for organizing Git repositories, AI tools, programming languages, and side projects. Built with Express, Prisma, React, JWT authentication, and GitHub OAuth.

## Features

- Email/password auth and GitHub OAuth
- Repository catalog with tags, status, GitHub sync, and GitHub repo creation
- Nested folders for AI resources
- Projects that group repos, AI tools, languages, links, and Markdown notes
- Project sharing with invitations and in-app notifications
- Global search across resources
- Light and dark themes

## Tech stack

**Backend:** Node.js, Express, PostgreSQL, Prisma, JWT, Passport GitHub OAuth  
**Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios

## Project structure

```
MySpace/
├── backend/          # Express API, Prisma schema, and migrations
├── frontend/         # React + Vite client
├── docs/             # Setup, data model, and deployment notes
├── scripts/          # Local development helpers
├── setup.sh          # Install backend and frontend dependencies
└── vercel.json       # Optional combined Vercel routing
```

## Getting started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm

### 1. Install dependencies

```bash
./setup.sh
```

Or install each app separately:

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure the backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials and secrets. Generate secrets with:

```bash
openssl rand -hex 32
```

GitHub login is optional for local email/password use. To enable it, follow [docs/github-oauth.md](docs/github-oauth.md).

### 3. Initialize the database

```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

### 4. Run locally

```bash
# Terminal 1 — API on http://localhost:3000
cd backend
npm run dev

# Terminal 2 — app on http://localhost:5173
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), register or sign in with GitHub, and start adding repositories and projects.

## Scripts

### Backend

```bash
npm run dev              # Development server with nodemon
npm start                # Production server
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Apply migrations
npm run prisma:studio    # Open Prisma Studio
```

### Frontend

```bash
npm run dev       # Development server
npm run build     # Production build
npm run preview   # Preview the production build
```

Local maintenance scripts live in [`scripts/`](scripts/README.md). They are for development only.

## API overview

| Area | Base path |
| --- | --- |
| Auth (register, login, GitHub OAuth) | `/api/auth` |
| Repositories | `/api/repositories` |
| AI resources | `/api/ai-resources` |
| Folders | `/api/folders` |
| Projects and sharing | `/api/projects` |
| Languages | `/api/languages` |
| Notifications | `/api/notifications` |
| Search | `/api/search` |

Protected routes expect `Authorization: Bearer <token>`. Health check: `GET /health`.

## Documentation

- [GitHub OAuth setup](docs/github-oauth.md)
- [GitHub repository sync and creation](docs/github-repositories.md)
- [Project sharing](docs/project-sharing.md)
- [Data model](docs/database.md)
- [Deployment](docs/deployment.md)

## License

[MIT](LICENSE)

## Author

Izan Rubio Cerezo — junior full-stack developer

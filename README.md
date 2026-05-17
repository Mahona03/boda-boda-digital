# BodaBoda Digital

Full-stack student deployment project for a boda boda (motorcycle taxi) association in Dodoma, Tanzania.

## What is included

- Frontend: React + Vite + Tailwind CSS
- Backend: Express API in `server/`
- Database: PostgreSQL with seeded riders and trips
- Production serving: nginx for the built frontend, proxying `/api` to the backend

## Local frontend development

Install dependencies:

```bash
npm install
```

Start PostgreSQL first, then the API and frontend:

```bash
docker compose up db
npm run dev:api
npm run dev
```

The frontend runs on Vite, and `vite.config.js` proxies `/api` to `http://localhost:4000`.

## Run everything with Docker

```bash
docker compose up --build
```

Then open:

```text
http://localhost
```

Services:

- `web`: nginx + React frontend on port `80`
- `api`: Express backend on port `4000`
- `db`: PostgreSQL on port `5432`

## Environment variables

Copy `.env.example` to `.env` for local API development and adjust values if needed.

```bash
cp .env.example .env
```

Key variables:

- `DATABASE_URL`: PostgreSQL connection string
- `PORT`: API server port
- `CLIENT_ORIGIN`: frontend origin allowed by CORS
- `VITE_API_URL`: frontend API base URL

## API endpoints

- `GET /api/health`
- `GET /api/bootstrap`
- `POST /api/users`
- `POST /api/auth/google`
- `PATCH /api/users/:id`
- `POST /api/trips`
- `PATCH /api/trips/:id/accept`
- `PATCH /api/trips/:id/complete`
## CS 421 CI/CD Assignment

This repository includes the required CI/CD automation for the Software Deployment assignment.

Important files:

- `.github/workflows/ci.yml` - GitHub Actions pipeline for CI, Docker image publishing, staging deployment, production approval, and production deployment.
- `tests/api.test.js` - Node test cases used by CI.
- `docs/assignment-evidence.md` - Screenshot and evidence checklist for the assignment report.
- `app/README.md` - Notes showing where the application source lives while preserving the requested `app/` folder structure.

Local checks:

```bash
npm test
npm run lint
npm run build
```

Local Docker run:

```bash
docker compose up --build
```

GitHub setup for deployment evidence:

1. Push the repository to GitHub.
2. Open Settings > Environments.
3. Create `staging` and `production` environments.
4. Add required reviewers to `production` to show the manual approval gate.
5. Push to `main` and collect screenshots from GitHub Actions and Packages.

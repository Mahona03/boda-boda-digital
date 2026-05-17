# CS 421 CI/CD Evidence Guide

Use this checklist while collecting screenshots for the assignment report.

## Task 1: Project Setup & Containerization

1. Push this repository to GitHub.
2. Screenshot the GitHub repository root showing `app/`, `tests/`, `Dockerfile`, and `.github/workflows/ci.yml`.
3. Run the app locally with Docker:

```bash
docker compose up --build
```

4. Open `http://localhost` and screenshot the running application.

## Task 2: Continuous Integration

1. Push a normal commit to GitHub.
2. Open GitHub Actions and screenshot the successful `CS 421 CI/CD Pipeline` run.
3. To capture a failed pipeline screenshot, temporarily break `tests/api.test.js`, for example change an expected value, commit, and push.
4. Screenshot the failed workflow, then fix the test and push again.

## Task 3: Continuous Deployment

1. Open repository Settings > Environments.
2. Create two environments: `staging` and `production`.
3. For `production`, enable required reviewers to create the manual approval gate.
4. Push to the `main` branch.
5. Screenshot the staging deployment job after it verifies the app.
6. Screenshot the production approval screen.
7. Approve production as the Release Manager and screenshot the successful production deployment.

## Task 4: Docker Management & Monitoring

1. In GitHub Actions, open the package push logs and screenshot the image tags: `latest`, `v1`, and the commit SHA tag.
2. In the deployment logs, screenshot the `docker logs` output for the `web`, `api`, and `db` containers.
3. Note basic observations in your report:
   - API health endpoint returns OK.
   - Frontend responds over HTTP.
   - No critical errors appeared in container logs.

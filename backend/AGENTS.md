# Backend

FastAPI service with SQLAlchemy and Alembic, managed with uv. Details: `CLAUDE.md` here.

- Setup: `make setup`. Run: `make start-dev`. Lint and format: `make lint`.
- After a model change: `make makemigrations`, then `make migrate`.

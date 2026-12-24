# Backend

FastAPI service with async SQLAlchemy and Alembic, managed with uv. Endpoints:
`docs/API.md`.

## Commands

- `docker compose up -d db`, then `make setup` and `make start-dev` (port 8000, applies
  migrations first).
- After a model change: `make makemigrations`, read the result, then `make migrate`.
- `make lint` runs ruff check with fixes and ruff format.

## Environment and deploy

- Copy `.env.example` to `.env`. Nested settings use `__`: `DATABASE__URL` is
  `settings.database.url`. The process exits on a missing or invalid variable.
- Imports are flat (`from config import settings`, not `from src.config`), because
  `PYTHONPATH` is `src`. The Makefile sets it.
- Production is Render (`../render.yaml`): Docker with hypercorn on `$PORT`, migrations on
  container start, the database is an external Neon. Paste database URLs as the provider gives
  them, `config.py` rewrites them for asyncpg.
- `AI__API_KEY` is left out in production on purpose, see the next section.

## AI calls (`src/clients/openai_client.py`)

- Users bring their own OpenRouter key: AI routes take the `OpenRouterKey` dependency (header
  `X-OpenRouter-Key`), and `_client_for()` falls back to `AI__API_KEY`, then raises 400. Never
  store or log the key.
- Errors go through `_raise_for_ai_error()`, which maps OpenRouter statuses to ours. Re-raise
  its `HTTPException` before a generic `except Exception`.
- Broken JSON from the model is expected: `_extract_json()`, `_sanitize_json()`, one retry with
  `_FIX_SYSTEM_PROMPT` at temperature 0, then a fallback `AnalysisResult`. A new AI command
  follows the same steps.
- The default model reasons, and reasoning tokens count against `max_tokens`. A low cap returns
  an empty reply, so keep 50_000 for `/analyze` and 8_000 for the others.
- Free models disappear from OpenRouter. When `AI__MODEL` stops working, pick another `:free`
  model that supports `response_format`.

## Conventions

- The router prefix is set only in `main.py` (`include_router(..., prefix=...)`). Route files
  use a bare `APIRouter()`.
- Log with `logger.info("msg", key=value)` from `core.logger`.
- Model files use `from __future__ import annotations` with a `TYPE_CHECKING` guard. Primary
  keys are `uuid.UUID` with `default=uuid.uuid4`.
- Passwords are SHA-256 hashed before bcrypt (`core/security.py`), because bcrypt cuts input at
  72 bytes.
- `/diff` and `/summary` read the newest `AnalysisVersion` by `version_number`, not
  `Chat.ai_analysis_json`.
- Check chat membership with `_assert_participant` / `_get_participant_chat` (one query).
- After an async commit, set a relationship with
  `attributes.set_committed_value(message, "attachments", [...])`. Direct assignment raises
  `MissingGreenlet`.
- The WebSocket `ConnectionManager` is in memory and works for one process only. More workers
  need Redis Pub/Sub behind `broadcast()`.
- `core/cleanup.py` deletes chats idle for 14 days and accounts in no chat on startup. Demo
  accounts are kept.

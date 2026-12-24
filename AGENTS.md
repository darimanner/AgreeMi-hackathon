# AGENTS.md

AgreeMi: a workspace where developers and clients agree on requirements. Each project is a
chat; both sides upload requirement documents and an AI assistant reviews them for gaps,
contradictions and risks. FastAPI backend in `backend/`, React frontend in `frontend/`.

- Backend: `cd backend && make start-dev` (port 8000, needs `docker compose up -d db`).
  Frontend: `cd frontend && npm run dev`.
- Each folder has its own `AGENTS.md` with its commands and rules.

## Agent setup

This repo shares its agent config through agents-setup: `AGENTS.md` files and `.agents/`
folders at the root, in `backend/` and in `frontend/`. To set up your agent, run
`npx agents-setup install --scope all` (without `--scope` you get only the root layer), or
ask your agent to do it with the agents-setup skill. Change the files in `.agents/`, never the generated ones.

# Frontend

React 19 SPA with TypeScript, Vite, Zustand and React Router. Code lives in `src/app`,
`src/pages` and `src/shared`.

- Run: `npm run dev` (http://localhost:5173). Lint: `npm run lint`. Build: `npm run build`.
- API calls go to `VITE_API_URL`. Locally it is `/backend`, which Vite proxies to
  `VITE_API_PROXY_TARGET`; on Netlify it is the Render URL. WebSockets use `VITE_WS_URL`.

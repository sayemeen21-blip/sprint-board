# Sprint Board

A Kanban-style sprint board for tracking tasks across **To do → In progress → Done**.

**Live demo:** https://sayemeen21-blip.github.io/sprint-board/ (static demo, tasks stored in your browser)

## Stack
- **React 18** (hooks) + **Redux Toolkit** (slices, async thunks, memoised selectors)
- **Bootstrap 5** themed through its **SASS** variables, plus custom SCSS (partials, mixins, maps, `@each`)
- **Node.js + Express** RESTful API (`GET/POST/PATCH/DELETE /api/tasks`, validation, 400/404 responses)
- **Vitest** + React Testing Library + Supertest (12 unit, component and API tests)
- **GitHub Actions** CI/CD: install → test → build → deploy to GitHub Pages on every push to `main`

## Run locally
```bash
npm install
npm run dev     # API on :3001, web app on :5173 (proxied)
npm test        # unit + component + API tests
npm run build   # production build in dist/
```

## Design notes
- `src/api.js` exposes one interface with two implementations: the Express API (development) and a `localStorage` mock (`VITE_USE_MOCK=true`) so the static demo works without a server.
- Responsive grid (columns stack on phones), labelled form controls, validation feedback, `aria` attributes and `prefers-reduced-motion` support.

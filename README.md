# webcongtybanbongden

Website of **Đèn Việt** — a company selling light bulbs and lighting fixtures.
It is a single-page storefront built with **Vite + React + TypeScript** where
customers can browse products by category, add them to a cart, adjust
quantities, and place a demo order.

## Tech stack

- [Vite](https://vitejs.dev/) — dev server & build tool
- [React 18](https://react.dev/) + TypeScript
- ESLint for linting

## Requirements

- Node.js 20+ (developed against Node 22)
- npm 10+

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server at http://localhost:5173
```

## Available scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the Vite dev server (port 5173).   |
| `npm run build`     | Type-check and build for production.     |
| `npm run preview`   | Preview the production build (port 4173).|
| `npm run lint`      | Run ESLint over the project.             |
| `npm run typecheck` | Type-check without emitting output.      |

## Project structure

```
src/
  cart/           # Cart state (React context + reducer)
  components/      # UI components (header, product grid, cart, checkout)
  data/            # Product catalog
  utils/           # Helpers (VND currency formatting)
  App.tsx          # Page layout
  main.tsx         # App entry point
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment:
`install` runs `npm ci`, and a `dev` terminal serves the app on port 5173.

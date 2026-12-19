# CODER'S HUB

A focused learning space for developers: follow structured roadmaps and challenge your knowledge in a planned multiplayer Q&A playground.

## The two main areas

- **Roadmaps (`/roadmaps`)** — search a catalogue of learning paths, open a roadmap, and follow its ordered steps. Curated documentation links are provided where available; other steps link to a relevant search.
- **Playground (`/playground`)** — the planned real-time multiplayer computer science Q&A arena. The current page is a design preview only; rooms, matchmaking, live questions, scoring and leaderboards are not implemented yet.

The homepage (`/`) introduces both areas. A persistent theme control switches between the editorial dark and light palettes, and the selection is saved locally.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm test
npm run typecheck
npm run build
npm run lint
```

## Stack

- React 18 + TypeScript
- React Router 6
- Vite 5
- Plain CSS with shared semantic design tokens
- Vitest + React Testing Library

There is no backend yet. Playground functionality will be implemented in a later milestone with the planned Rust/Axum WebSocket service and PostgreSQL persistence.

## Routes

| Path              | Purpose                                 |
| ----------------- | --------------------------------------- |
| `/`               | Editorial homepage                      |
| `/roadmaps`       | Searchable roadmaps and roadmap details |
| `/playground`     | Multiplayer Q&A arena preview           |
| `/learning-paths` | Compatibility redirect to `/roadmaps`   |
| `*`               | 404 page                                |

## Project structure

```text
src/
  App.tsx, AppRoutes.tsx       # app shell and routes
  index.css                   # shared design tokens and global styles
  data/roadmaps.js             # roadmap catalogue
  data/resources.ts            # curated roadmap resource links
  hooks/                       # theme and URL query state
  pages/                       # homepage, roadmaps, playground, 404
  components/layout/           # footer, theme toggle, loading skeleton
  components/learning/         # roadmap cards and detail modal
  styles/                      # shared and page-specific styles
  utils/                       # roadmap filtering and code highlighting helpers
  test/                        # Vitest setup
```

To add or edit a roadmap, update `src/data/roadmaps.js`. To add a curated documentation URL for a roadmap step, update `src/data/resources.ts`.

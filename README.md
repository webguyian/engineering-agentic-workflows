# Engineering Agentic Workflows Course Repo

This folder contains the frontend practice project used in the Groundwork course **["Engineering Agentic Workflows with GitHub Copilot in VS Code"](https://groundwork--groundwork-curriculumgen.us-east5.hosted.app/learn/Rx6AZOCyYXpBcjp5aAUU)**.

The app is a small React + TypeScript + Vite codebase designed for workflow exercises such as strict typing, coverage analysis, SCSS-to-CSS migration, and multi-file implementation.

## Repository Overview

Within this workspace:

- `docs/` contains the course brief, module outlines, and guided exercises.
- `repo/` (this folder) contains the runnable React application used for hands-on tasks.

Inside `repo/`:

- `src/` application source code and component styles.
- `src/components/` feature components used throughout the exercises.
- `src/styles/` shared global styling.
- `coverage/` generated coverage reports from test runs.
- `eslint.config.js`, `tsconfig*.json`, and `vite.config.ts` project tooling configuration.

## Tech Stack

- React 19
- TypeScript
- Vite
- Vitest + Testing Library
- ESLint
- Sass

## Common Commands

```bash
npm install
npm run dev
```

Additional checks and build commands:

```bash
npm run check:types
npm run check:lint
npm run test:coverage
npm run build
```

## Notes

- Coverage output is written to `coverage/`.
- The project is intentionally small so workflow patterns are easy to practice and review.

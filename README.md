# Engineering Agentic Workflows Course Repo

![Agenetic workflows cover image](./public/agentic-workflow-cover.jpg)

This folder contains the frontend practice project used in the Groundwork course **["Engineering Agentic Workflows with GitHub Copilot in VS Code"](https://groundwork--groundwork-curriculumgen.us-east5.hosted.app/learn/Rx6AZOCyYXpBcjp5aAUU)**.

The app is a small React + TypeScript + Vite codebase designed for workflow exercises such as strict typing, coverage analysis, SCSS-to-CSS migration, and multi-file orchestration.

## Repository Overview

Within this repo:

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

## Available Commands

Begin by installing dependencies and running the development server:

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

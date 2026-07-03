# Layerweaver Development Guide

This is an algorithm solver repo designed to be integrated into the tscircuit
autorouter.

## Commands

- Build: `bun run build`
- Start Cosmos fixtures: `bun run start`
- Run tests: `bun test`
- Run CI check locally: `bun run ci-check`
- Run format check: `bun run format:check`
- Run typecheck: `bun run typecheck`

## Solver Conventions

- Use `@tscircuit/solver-utils` for solver classes.
- Prefer `BaseSolver` for a single incremental algorithm.
- Keep React debugger imports in fixtures only, using
  `@tscircuit/solver-utils/react`.
- Use `GraphicsObject` from `graphics-debug` for visualization output.
- Fail fast on invalid solver state. Do not add fallback logic that silently
  hides a broken invariant.

## Code Style Guidelines

- Use TypeScript with strict typing enabled.
- Use kebab-case for filenames, camelCase for variables/functions, and
  PascalCase for classes/interfaces.
- Define function return types in new code.
- Keep types close to the code that owns them.
- Avoid over-abstraction. Prefer direct code until a helper removes real
  duplication or clarifies a genuinely complex operation.
- Add comments only for non-obvious algorithmic logic.
- Use Biome for formatting.

## Testing

Use one test file per focused solver behavior. Visual solver behavior should be
tested with SVG snapshots once real geometry is added.

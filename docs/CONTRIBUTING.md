# Contributing

Thanks for contributing to the Warehouse ERP frontend foundation. This document
covers branches, commits, and the review checklist.

## Scope reminder

This repository is the **UI foundation** only. Do **not** add business modules
(Products, Inventory, Sales, Customers, Dashboard, Reports), backend calls, API
integrations, or mock business logic. Keep everything reusable and
backend-agnostic.

## Branching

- Never commit directly to `main`.
- Branch names: `feat/<scope>`, `fix/<scope>`, `docs/<scope>`,
  `chore/<scope>`, etc.
- Keep branches focused and small where possible.

## Commit messages — Conventional Commits

Enforced by **commitlint** on `commit-msg`. Format:

```
<type>(<optional scope>): <subject>
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
`build`, `ci`, `chore`, `revert`. Header ≤ 100 chars.

Examples:

```
feat(table): add server-side pagination hook
fix(button): keep focus ring visible while loading
docs(a11y): document live-region rules
test(dialog): cover Escape-to-close
```

## Pre-commit hooks (Husky)

- **pre-commit** → `lint-staged` runs ESLint `--fix` + Prettier on staged files.
- **commit-msg** → `commitlint` validates the message.

Hooks are installed automatically by the `prepare` script on `npm install`. Do
not bypass with `--no-verify` unless truly necessary.

## Before you push — quality gates

```bash
npm run lint
npm run type-check
npm run test
npm run build
```

All four must pass. CI (`.github/workflows/ci.yml`) re-runs them plus Storybook
build and Playwright e2e.

## Pull request checklist

- [ ] Scope respected (no business logic/backend)
- [ ] Tokens used (no hardcoded colors/spacing/z-index/icon sizes)
- [ ] Story added/updated with states + docs description
- [ ] JSDoc on new props
- [ ] Accessible (keyboard, focus, roles/labels; a11y panel clean)
- [ ] Unit tests added/updated
- [ ] Docs updated if behavior/API changed
- [ ] No public component API break (or clearly justified)
- [ ] `lint` + `type-check` + `test` + `build` green

## Code style

- Prettier + ESLint are the source of truth; don't hand-format.
- Follow `COMPONENT_GUIDELINES.md` and `COMPONENT_WORKFLOW.md`.
- Prefer clarity over cleverness; comment the *why*, not the *what*.

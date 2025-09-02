# Contributing Guide

Thank you for contributing! This monorepo contains a Next.js storefront and a Sanity Content Studio.

## Prerequisites
- Node.js >= 18.17
- npm >= 9

## Workspace Layout
- `ecommerce-app/` – Next.js 14 storefront (TypeScript, Tailwind, RSC, ISR)
- `sanity-workspace/` – Sanity v4 Studio

## Setup
```bash
npm install
cp ecommerce-app/env.example ecommerce-app/.env.local
```

## Development
- Storefront: `npm run dev -w ecommerce-app`
- Studio: `npm run dev -w sanity-workspace`
- Both: `npm run dev:all`

## Coding Standards
- TypeScript strict mode; no `any` unless justified
- Descriptive names; avoid cryptic abbreviations
- Prefer pure functions and early returns
- Keep components focused; extract reusable UI to `components/`
- Add small, meaningful docstrings where non-obvious

## Linting & Tests
```bash
npm run lint -w ecommerce-app
npm run test -w ecommerce-app
```

## Commit Convention (Conventional Commits)
- `feat: ...` new feature
- `fix: ...` bug fix
- `docs: ...` documentation only
- `refactor: ...` no behavior change
- `perf: ...` performance improvement
- `test: ...` tests only
- `chore: ...` tooling, deps, config

Examples:
- `feat(products): add related products carousel`
- `fix(auth): handle missing cookie in middleware`

## Pull Request Checklist
- App builds locally: `npm run build -w ecommerce-app`
- Lint and tests pass
- Screenshots for UI changes
- Update docs/README if behavior or commands changed
- Small, focused PRs are preferred

## Environment
- Sanity: set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_PREVIEW_SECRET`
- Storefront: set `NEXT_PUBLIC_SITE_URL` for sitemap/robots

## Releases & Deployment
- Storefront: Vercel recommended; see `ecommerce-app/DEPLOYMENT-GUIDE.md`
- Studio: `npm run deploy -w sanity-workspace`

## Security
- Do not commit secrets
- Use environment variables

Happy hacking! 
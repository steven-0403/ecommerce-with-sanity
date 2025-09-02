# Modern Ecommerce Monorepo

A unified monorepo housing a production-ready Next.js ecommerce web app and a Sanity Content Studio. This structure lets you develop content and the storefront side-by-side with consistent tooling and docs.

## Structure

```
EcommerceAppWithSanity/
├── ecommerce-app/          # Next.js 14 storefront (TypeScript, Tailwind, RSC, ISR)
├── sanity-workspace/       # Sanity v4 Content Studio (schemas, studio)
└── README.md               # You are here
```

## Requirements

- Node.js ≥ 18.17
- npm ≥ 9 (or pnpm/yarn if you prefer; scripts assume npm)
- A Sanity project (projectId, dataset)

## Getting Started

1) Install dependencies for both workspaces

```bash
npm install
```

2) Configure environment variables

- Copy `ecommerce-app/env.example` to `ecommerce-app/.env.local` and fill values:
  - `NEXT_PUBLIC_SANITY_PROJECT_ID`
  - `NEXT_PUBLIC_SANITY_DATASET`
  - `SANITY_API_VERSION`
  - `SANITY_API_TOKEN` (optional for public reads; required for drafts)
  - `SANITY_PREVIEW_SECRET`
  - `NEXT_PUBLIC_SITE_URL`

3) Start development

- Start the web app:
```bash
npm run dev -w ecommerce-app
```

- Start the Sanity Studio:
```bash
npm run dev -w sanity-workspace
```

- Or start both (from repo root):
```bash
npm run dev:all
```

Then visit:
- Storefront: http://localhost:3000
- Studio:     http://127.0.0.1:3333

## Build & Deploy

- Build the web app:
```bash
npm run build -w ecommerce-app
```

- Build the studio:
```bash
npm run build -w sanity-workspace
```

- Deploy targets are project-specific:
  - Storefront: Vercel or Docker per `ecommerce-app/DEPLOYMENT-GUIDE.md`
  - Studio: `npm run deploy -w sanity-workspace` (Sanity managed hosting)

## Useful Scripts

From repo root:
- `npm run dev`         → Start storefront only
- `npm run dev:studio`  → Start Sanity Studio only
- `npm run dev:all`     → Start both concurrently
- `npm run build`       → Build storefront
- `npm run build:studio`→ Build studio
- `npm run lint`        → Lint storefront
- `npm run test`        → Test storefront

You can also run scripts directly in each workspace (see their package.json files).

## Notes

- Image domains and ISR routes are configured in `ecommerce-app/next.config.js`.
- GROQ queries and the Sanity client live in `ecommerce-app/src/lib`.
- Ensure your Sanity schemas include a `product` type with fields expected by the storefront GROQ queries.

## Contributing

See `CONTRIBUTING.md` for conventions, branch strategy, and PR checklist. 
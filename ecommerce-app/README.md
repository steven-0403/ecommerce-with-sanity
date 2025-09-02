# 🚀 Modern Ecommerce Pro - Senior Developer Showcase

> **A comprehensive, production-ready ecommerce platform showcasing cutting-edge web technologies, beautiful UI design, and senior-level architecture patterns.**

[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.10.0-2D3748?style=for-the-badge&logo=prisma)](https://prisma.io/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

## ✨ **What Makes This Project Special**

This isn't just another ecommerce site. It's a **comprehensive showcase** of what a senior developer should know in 2024, featuring:

- 🎨 **Beautiful Glass Morphism UI** with advanced animations
- 🏗️ **Modern Architecture Patterns** (SSG, ISR, SSR, CSR)
- 🤖 **AI Integration** with OpenAI GPT for smart recommendations
- 🔐 **Enterprise-Grade Security** with NextAuth.js & best practices
- 📱 **Progressive Web App** with offline capabilities
- 🧪 **Comprehensive Testing** (Unit, Integration, E2E)
- 🐳 **Docker Containerization** for production deployment
- 📊 **Advanced Analytics** and monitoring integration

## 🎯 **Live Demo**

🌐 **[View Live Demo](https://modern-ecommerce-pro.vercel.app)**

## 🛠️ **Technology Stack**

### **Frontend Excellence**
- **Next.js 14** - App Router, Server Components, Edge Runtime
- **React 18** - Concurrent Features, Suspense, Server Components
- **TypeScript** - Strict mode, advanced type patterns
- **Tailwind CSS** - Custom design system with glass morphism
- **Framer Motion** - Advanced animations and micro-interactions
- **Shadcn/ui + Radix UI** - Accessible, beautiful components

### **Backend & Database**
- **Prisma ORM** - Type-safe database client with PostgreSQL
- **NextAuth.js** - Complete authentication solution
- **Stripe** - Payment processing with webhooks
- **Vercel KV/Postgres** - Edge database and caching
- **OpenAI GPT** - AI-powered features and recommendations
- **Sanity (Headless CMS)** - Content and product catalog management ✅

### **DevOps & Quality**
- **Docker** - Multi-stage production builds
- **GitHub Actions** - Automated CI/CD pipeline
- **Playwright** - End-to-end testing across browsers
- **Jest + RTL** - Unit and integration testing
- **Storybook** - Component documentation and testing
- **ESLint + Prettier** - Code quality and formatting
- **Husky + lint-staged** - Pre-commit hooks

### **Monitoring & Analytics**
- **Vercel Analytics** - Real-time performance insights
- **Sentry** - Error tracking and performance monitoring
- **Grafana + Prometheus** - Custom metrics dashboard

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18.17.0 or higher
- npm 9.0.0 or higher
- PostgreSQL database (or use Vercel Postgres)
- Sanity project (free) for CMS data

### **Installation**

```bash
# Clone the repository
git clone https://github.com/yourusername/modern-ecommerce-pro.git
cd modern-ecommerce-pro

# Install dependencies
npm install

# Set up environment variables
cp env.example .env.local
# Edit .env.local with your configuration

# (Optional) Set up the database
npm run db:generate
npm run db:push
npm run db:seed

# Start the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 🧩 **CMS Integration (Sanity)**

This project uses Sanity as a headless CMS for the product catalog.

- Product list page: `app/products/page.tsx` (ISR)
- Product detail page: `app/products/[slug]/page.tsx` (ISR)
- Preview mode: `GET /api/preview?secret=...&slug=/products/your-slug`
- On-demand ISR revalidation: `POST /api/revalidate?secret=...` with JSON `{ "slug": "your-slug" }`
- Sitemap/Robots: `/api/sitemap` and `/api/robots` (wired via `next.config.js` rewrites)

Configure the following env variables:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_VERSION=2024-06-01
SANITY_API_TOKEN=your-sanity-token
SANITY_PREVIEW_SECRET=a-long-random-secret
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Sanity client and queries:
- `src/lib/env.ts` – zod-validated env
- `src/lib/sanity.ts` – configured client + image URL builder
- `src/lib/queries.ts` – GROQ queries (using `groq` package)

Data model expectations (simplified):
- `product` type with fields: `name/title`, `slug`, `description`, `price`, `category` (ref->name), `brand` (ref->name), `images[]`, `inStock`, `rating`, `reviewCount`, `features[]`

## 📁 **Project Structure**

```
modern-ecommerce-pro/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── (marketing)/        # Route groups
│   │   ├── api/               # API routes (Edge/Node Runtime)
│   │   ├── products/          # CMS-backed product routes ✅
│   │   └── globals.css        # Global styles with custom animations
│   ├── components/
│   ├── lib/                   # Utility functions (env, sanity client, queries)
│   └── types/                # TypeScript type definitions
├── prisma/
├── public/
└── README.md
```

## 🧪 **Testing Strategy**

```bash
# Unit tests with Jest
npm run test

# E2E tests with Playwright
npm run test:e2e

# Type checking
npm run type-check

# Linting and formatting
npm run lint
npm run lint:fix
```

## 🐳 **Docker Deployment**

```bash
# Build production image
npm run docker:build

# Run with Docker Compose (includes PostgreSQL, Redis)
docker-compose up -d

# Production deployment
docker run -p 3000:3000 modern-ecommerce-pro
```

## 📊 **Available Scripts**

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Jest tests |
| `npm run test:e2e` | Run Playwright E2E tests |
| `npm run storybook` | Start Storybook dev server |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to database |
| `npm run db:migrate` | Prisma migrate dev |
| `npm run db:seed` | Seed database with sample data |
| `npm run analyze` | Analyze bundle size |

## 🚀 **Deployment**

### **Vercel (Recommended)**
1. Connect your GitHub repository to Vercel
2. Configure environment variables (including Sanity)
3. Deploy automatically on push
4. Configure Sanity webhook to call `/api/revalidate?secret=...`

### **Preview Mode**
- Share draft previews using `/api/preview?secret=...&slug=/products/your-slug` (set `SANITY_PREVIEW_SECRET`)

---

**Built with ❤️ to showcase modern web development practices** 
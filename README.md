# Greta's Hope Foundation - Frontend

A modern, accessible charity website built with React, TypeScript, and TailwindCSS.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and builds
- **TailwindCSS v4** for styling
- **React Router v6** for navigation
- **React Hook Form + Zod** for form validation
- **Stripe.js** for payment integration
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables

```env
VITE_API_URL=http://localhost:8000/api
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
```

## Project Structure

```
src/
├── components/
│   ├── layout/        # Header, Footer, Layout
│   ├── sections/      # Page sections (Hero, Stats, etc.)
│   └── ui/            # Reusable UI components
├── pages/             # Route pages
├── hooks/             # Custom React hooks
├── lib/               # Utilities and API client
└── styles/            # Global styles
```

## API

- **Reference:** [docs/API.md](docs/API.md) — endpoint list, request/response shapes, validation errors.
- **OpenAPI spec:** [docs/openapi.yaml](docs/openapi.yaml) — for Postman, codegen, or Swagger UI.
- **Frontend implementation:** [docs/API_IMPLEMENTATION.md](docs/API_IMPLEMENTATION.md) — how to use the API from the app (client, env, types, errors).

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Brand Colors

| Name | Hex | Usage |
|------|-----|-------|
| Hope Blue | `#4294D1` | Primary brand color |
| Deep Blue | `#4390B9` | Hover states |
| Growth Green | `#429565` | Success states |
| Hope Gold | `#DDAA4C` | Accents |
| Compassion Red | `#9E3935` | Urgent (sparingly) |

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy

The `vercel.json` is already configured for SPA routing.

### Manual

```bash
npm run build
# Deploy the `dist` folder to your hosting provider
```

## License

Copyright © 2024 Greta's Hope Foundation

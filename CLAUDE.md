# sport-roi-saas

Multi-tenant AFL/NRL sponsorship ROI and fan engagement platform.

## Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Database / Auth**: Supabase (`@supabase/supabase-js`)
- **AI**: Anthropic Claude (`@anthropic-ai/sdk`)
- **Icons**: lucide-react
- **Charts**: recharts
- **Source layout**: `src/` directory

## Project structure

```
src/
  app/          # Next.js App Router pages and layouts
  components/   # Shared UI components
  lib/          # Utility helpers (supabase client, anthropic client, etc.)
  types/        # Shared TypeScript types
```

## Environment variables

All secrets live in `.env.local` (never committed). See `.env.local` for the full list of required keys.

## Key domain concepts

- **Tenant**: an AFL or NRL club (or sponsor organisation) with its own isolated data
- **Sponsorship deal**: a contract between a club and a sponsor with tracked ROI metrics
- **Fan engagement**: events, activations, and interactions tied to a sponsorship

## Development

```bash
npm run dev     # start dev server on http://localhost:3000
npm run build   # production build
npm run lint    # ESLint
```

# Scisr

A desktop‑first, production‑grade WLW dating alternative with a warm‑black + violet aesthetic, safety tooling, and a Ledger‑inspired UI language.

## Stack
- Next.js 14 App Router + TypeScript
- Tailwind CSS + Framer Motion
- Prisma (Postgres default, SQLite fallback for local demo)
- NextAuth (credentials provider)

## Quick Start (SQLite demo)
The repo ships with a local `.env` configured for SQLite. For the fast path:

```bash
npm install
npm run dev
```

The dev script will:
- Sync the SQLite schema (first run only)
- Seed demo data
- Start Next.js

Demo logins are in `.env` (admin + 4 demo editors). You can also copy `.env.example` and adjust as needed.

## Postgres (production‑style)
1. Copy `.env.example` to `.env` and set `DATABASE_URL` to a Postgres connection.
2. Use the Postgres schema and generate the client:

```bash
cp prisma/schema.postgres.prisma prisma/schema.prisma
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

Note: `npm run dev` will swap schemas automatically based on the `DATABASE_URL` prefix (`file:` uses `prisma/schema.sqlite.prisma`).

## Scripts
- `npm run dev` – starts Next with auto SQLite bootstrap when needed
- `npm run build` – production build
- `npm run start` – start production server
- `npm run db:push` – prisma db push
- `npm run db:migrate` – prisma migrate dev
- `npm run db:seed` – prisma db seed

## Seeded Accounts
Stored in `.env` / `.env.example`:
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`
- `SEED_EDITOR1_EMAIL` / `SEED_EDITOR1_PASSWORD` (and 2–4)

## Theme + Motion Tokens
- Theme colors + typography: `src/app/globals.css`, `tailwind.config.ts`
- Motion presets: `src/lib/motion.ts`
- Bracket motif: `src/components/bracket-frame.tsx`

## Deployment (Vercel)
1. Create a Postgres database (Supabase/Neon/RDS).
2. Set env vars in Vercel:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
3. Run migrations and seed in CI or manually:

```bash
npx prisma migrate deploy
npx prisma db seed
```

## Notes
- Admin routes return 404 for unauthorized sessions.
- Audit logs are append‑only (stored as JSON string in `metadataJson`).
- 18+ acknowledgement is enforced on first login.

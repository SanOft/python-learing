# Python Mastery Companion

Strukturlangan Python curriculum (45+ hafta, Master Plan v2.0) uchun web companion ilova. Darslarni o'qish, progress kuzatish, quiz va refleksiya — bularning hammasi bir joyda.

> Asosiy Python kodi VS Code + `uv` + Python 3.13'da yoziladi (alohida `python-mastery-journey` repoda). Bu ilova ko'rsatadi va kuzatadi.

## Stack

- **Next.js 16** App Router + Turbopack
- **React 19** + **TypeScript** strict
- **Tailwind CSS v4** + shadcn-style primitives (dark, Linear/Vercel vibe)
- **MDX** kontent (`content/phases/...`)
- **next-intl** (uz + en UI)
- **Feature Sliced Design** arxitektura

Planned: Supabase (Postgres + Google OAuth), Pyodide (in-browser Python).

## Dev

```bash
pnpm install
pnpm dev
# http://localhost:3000 → /uz ga redirect
```

Birinchi dars: `http://localhost:3000/uz/foundations/week-01/types-and-variables/mavzu`

## Scripts

| Buyruq | Tavsif |
|---|---|
| `pnpm dev` | Dev server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm typecheck` | TS strict type check |
| `pnpm lint` | ESLint + FSD layer boundary check |

## Struktura

```
content/phases/<phase>/week-XX/<slug>.mdx    # Lesson kontent
src/
├── app/         # Next.js routes (thin)
├── views/       # FSD pages — screen compositions
├── widgets/     # Composite UI (sidebar, day-shell, topbar)
├── features/    # User actions (planned: toggle-task, submit-quiz, ...)
├── entities/    # Business objects (lesson, ...)
└── shared/      # UI primitives, lib, i18n, config
messages/        # UI translations (uz, en)
```

Batafsil arxitektura va kontent format uchun `CLAUDE.md` ni o'qing.

## Deploy

Vercel — `git push` orqali avtomatik preview deploy. Env vars (Supabase URL/anon key) keyingi bosqichda qo'shiladi.

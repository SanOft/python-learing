@AGENTS.md

# Python Mastery Companion — Project Rules

Strukturlangan Python curriculum (Master Plan v2.0, 45+ hafta) uchun web companion. Foydalanuvchi (sanoft) Python'ni VS Code'da `uv` + Python 3.13 bilan yozadi (alohida `python-mastery-journey` repoda); bu ilova esa darslarni ko'rsatadi, progress kuzatadi, quiz/refleksiya boshqaradi.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript strict** (noUncheckedIndexedAccess on)
- **Tailwind CSS v4** + shadcn-style primitivlar (`src/shared/ui/`), dark default (Linear/Vercel vibe)
- **MDX** kontent — `next-mdx-remote/rsc` + `gray-matter` frontmatter + `remark-gfm` + `rehype-slug`
- **next-intl** v4 — UI uz+en, lesson kontent **faqat uz**
- **Supabase** (planned) — Postgres + Google OAuth + RLS (free tier)
- **Pyodide** (planned) — inline `<CodeRunner>` + `/playground` REPL
- **Vercel** deploy

## Architecture — Feature Sliced Design (FSD)

Layer ierarxiya (yuqori → past, faqat o'zidan past qatlamga import):
```
app      → Next.js routing (src/app/*)
views    → screen compositions (src/views/*)       — FSD "pages" layer (renamed to avoid Next.js Pages Router conflict)
widgets  → composite UI blocks (src/widgets/*)
features → user interactions (src/features/*)
entities → business objects (src/entities/*)
shared   → primitives + libs (src/shared/*)
```

**Slice public API**: tashqaridan import faqat `index.ts` orqali — internal fayllar private. ESLint `boundaries/element-types` enforce qiladi.

**Server vs client splits**: `entities/lesson/api/load.ts` (fs) marked `import "server-only"`. Re-exported via `entities/lesson/server` — NOT from the main `index.ts`. Components that need lesson loaders: `import { ... } from "@entities/lesson/server"`. Client-safe types/constants: `import { ... } from "@entities/lesson"`.

## Content Pipeline

Lessons live in `content/phases/<phase>/week-XX/<slug>.mdx`. Per-lesson YAML frontmatter:

```yaml
---
phase: foundations
phaseOrder: 0
week: 1
day: 1
order: 1
slug: types-and-variables          # URL segment
title: "Type'lar va Variable'lar"  # sidebar label + page heading
goal: "..."
durationMinutes: 180
topics: [types, variables]
prerequisites: []
tasks:
  bronze: [B1, B2, B3]
  silver: [S1, S2]
  gold: [G1]
quizCount: 5
sectionOverrides: {}               # optional, e.g. Day 7 (consolidation)
---
```

The lesson body uses `## 1. Title`, `## 2. Title`, ... convention. `entities/lesson/api/parse.ts` splits at H2 boundaries and routes each section to one of 6 tabs via `lib/tab-mapping.ts`:

| Section | Tab |
|---|---|
| 1, 2, 3 | mavzu |
| 4, 5 | amaliyot |
| 6, 10, 11 | progress |
| 7 | quizlar |
| 8 | interview |
| 9, 12 | real-life |

URL pattern: `/[locale]/[phase]/week-XX/[lesson]/[tab]` — e.g. `/uz/foundations/week-01/types-and-variables/mavzu`. Sidebar shows **mavzu nomi** ("Type'lar va Variable'lar"), `Day N` as muted subtitle.

## Code Style

- **RSC-first** — `'use client'` faqat interaktivlik kerakka
- Mutations via **server actions** (kelajakda)
- File names: `kebab-case.tsx`. Components: `PascalCase`. Hooks: `useCamelCase`.
- No useless comments. No premature abstractions. No backwards-compat shims (yangi loyiha).
- Don't hardcode UI strings — use `next-intl` (`messages/*.json`)
- Path aliases: `@app/*`, `@views/*`, `@widgets/*`, `@features/*`, `@entities/*`, `@shared/*`

## Commands

- `pnpm dev` — dev server (Turbopack)
- `pnpm build` — production build
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm lint` — ESLint (includes FSD boundary checks)

## Branch

Active feature branch: `claude/python-learning-app-setup-ViGfB`. Push there.

## Out of Scope (planned, not yet built)

Supabase auth + DB, Pyodide playground, server actions for progress/quiz/reflection, dashboard streak, `/notes` + `/stats`, slash commands. Track these as TODO and surface to user.

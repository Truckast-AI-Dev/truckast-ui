# Code Style Rules — truckast-ui

## General
- TypeScript strict mode — no `any`
- Functional components only — no class components
- Server Components by default — only `'use client'` when using hooks/events

## Tailwind
- Mobile-first: base styles for mobile, `md:` tablet, `lg:` desktop
- No custom CSS unless absolutely necessary
- Use design system tokens, never raw hex values in JSX

## Colour Mapping (Design System → Tailwind)

| Token | Hex | Tailwind |
|-------|-----|----------|
| Primary Green | `#10B981` | `emerald-500` |
| Primary Dark | `#059669` | `emerald-600` |
| Primary Light | `#D1FAE5` | `emerald-100` |
| Accent Orange | `#F97316` | `orange-500` |
| Accent Amber | `#F59E0B` | `amber-500` |
| Electric Blue | `#3B82F6` | `blue-500` |
| Coral Pink | `#FB7185` | `rose-400` |
| Purple | `#8B5CF6` | `violet-500` |

## Naming
- Components: PascalCase (`Button.tsx`, `NavBar.tsx`)
- Utilities: camelCase (`utils.ts`, `formatDate.ts`)
- Pages: `page.tsx` inside route folders
- Tests: `*.test.tsx` or `__tests__/` folder

## Imports
- Use `@/` alias for `src/` imports
- Barrel exports from `src/components/index.ts`

## Commits
- Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`
- Branch naming: `issue-{N}-{description}`
- PR body: include `Closes Truckast-AI-Dev/truckast-keystone#{N}`

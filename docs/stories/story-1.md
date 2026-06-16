# Story #1 — Replace default Next.js page with Truckast landing page

**Points:** 5 | **Priority:** P2-medium | **Platform:** Web
**Branch:** issue-1-landing-page
**PR:** https://github.com/Truckast-AI-Dev/truckast-ui/pull/1
**Source:** Truckast-AI-Dev/truckast-keystone#1

---

## Story

**As a** visitor to the Truckast platform
**I want** to see a branded, professional landing page
**So that** I understand what Truckast is and feel confident in the product

---

## Design References

### Visual Layout

```
HERO (gradient: emerald-500 → blue-500)
  Truckast | Headline | Subtitle
  [ Get Started ] orange-500  [ Learn More ] ghost

FEATURES (slate-50 bg)
  3 cards: Orange icon | Blue icon | Purple icon

STATS
  100+ Users | 50+ Features | 99.9% Uptime

CTA (gradient: orange-500 → amber-500)
  Ready to get started? [ Sign Up Free ]

FOOTER (slate-800)
  Links | Social | Copyright
```

### Design Tokens

| Element | Token | Tailwind |
|---------|-------|----------|
| Hero gradient start | `#10B981` | `emerald-500` |
| Hero gradient end | `#3B82F6` | `blue-500` |
| Primary CTA | `#F97316` | `orange-500` |
| Feature icon 1 | `#F97316` | `orange-500` |
| Feature icon 2 | `#3B82F6` | `blue-500` |
| Feature icon 3 | `#8B5CF6` | `violet-500` |
| Card background | white | `white` |
| Card border | slate-200 | `border-slate-200` |
| Card radius | 12px | `rounded-xl` |
| Body text | slate-600 | `text-slate-600` |
| Headings | slate-700, semi-bold | `text-slate-700 font-semibold` |
| Footer background | slate-800 | `bg-slate-800` |
| Footer links | `#3B82F6` | `text-blue-500` |
| Font | Inter | `next/font/google` |

---

## Tasks

### UI Components

- [ ] **Hero section** — Full-width section with gradient background (`bg-gradient-to-r from-emerald-500 to-blue-500`). Contains: Truckast brand name (`text-4xl md:text-6xl font-bold text-white`), headline, subtitle (`text-white/80`). Two buttons: "Get Started" (`bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full`) and "Learn More" (ghost: `border border-white text-white hover:bg-white/10 px-8 py-3 rounded-full`). Section padding: `py-24 md:py-32 px-4`.
- [ ] **Feature cards section** — Background `bg-slate-50`, `py-16 md:py-24 px-4`. Section heading (`text-3xl font-semibold text-slate-700 text-center mb-12`). Grid of 3 cards (`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto`). Each card: `bg-white rounded-xl border border-slate-200 p-6 md:p-8`. Icon area with coloured circle (`w-12 h-12 rounded-full flex items-center justify-center`) — card 1: `bg-orange-100 text-orange-500`, card 2: `bg-blue-100 text-blue-500`, card 3: `bg-violet-100 text-violet-500`. Title: `text-xl font-semibold text-slate-700 mt-4`. Description: `text-slate-600 mt-2`.
- [ ] **Stats section** — Full-width, `py-16 md:py-20 px-4`. Three stat items in a flex/grid row (`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center`). Number: `text-4xl font-bold text-emerald-500`. Label: `text-slate-600 mt-1`. Stats: "100+ Users", "50+ Features", "99.9% Uptime".
- [ ] **CTA section** — Full-width gradient (`bg-gradient-to-r from-orange-500 to-amber-500`), `py-16 md:py-24 px-4 text-center`. Heading: `text-3xl md:text-4xl font-bold text-white`. Subtitle: `text-white/80 mt-4`. Button: "Sign Up Free" (`bg-white text-orange-500 hover:bg-white/90 px-8 py-3 rounded-full font-semibold mt-8`).
- [ ] **Footer** — `bg-slate-800 py-12 px-4 text-slate-400`. Max-width container. Links section with columns (`grid grid-cols-2 md:grid-cols-4 gap-8`). Link colour: `text-blue-500 hover:text-blue-400`. Copyright line: `text-slate-500 text-sm mt-8 border-t border-slate-700 pt-8`.

### Layout & Styling

- [ ] **Remove all default Next.js content** — Delete default `page.tsx` content, remove Vercel logo, remove `next.svg` and `vercel.svg` references. Clean up `globals.css` to remove default styles while keeping Tailwind directives.
- [ ] **Configure Inter font** — Import Inter from `next/font/google` in `layout.tsx`, apply to `<body>` via className.
- [ ] **Page structure** — Full-width sections stacking vertically. Each section is a `<section>` element. Content constrained with `max-w-6xl mx-auto` where needed.
- [ ] **Responsive layout** — Mobile-first approach: single column on mobile (`< 768px`), multi-column on `md:` breakpoint. Buttons full-width on mobile (`w-full md:w-auto`). Hero text centered on all breakpoints. Feature cards stack vertically on mobile.

### State & Interactions

- [ ] **No client-side state required** — This is a static landing page; all components are Server Components. No `'use client'` directive needed. Buttons are `<a>` links (hrefs TBD or `#` placeholder).

### Navigation & Routing

- [ ] **Root route** — Page lives at `src/app/page.tsx` (root `/` route). No new routes needed for this story.

### Testing

- [ ] **@happy-path: Visitor sees branded landing page** — Verify hero section renders with Truckast name, headline, Primary Green CTA button, and gradient background.
- [ ] **@happy-path: Landing page has feature cards** — Verify 3 feature cards render with icons, titles, and descriptions.
- [ ] **@happy-path: Landing page has footer** — Verify footer renders with dark background and links.
- [ ] **@edge-case: Landing page is responsive** — Verify all sections stack vertically on mobile and buttons are full width.
- [ ] **@edge-case: Default Next.js content is removed** — Verify no Vercel logo or default Next.js content appears.

### Accessibility

- [ ] Semantic HTML elements used (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- [ ] All images/icons have alt text
- [ ] Interactive elements (buttons/links) are keyboard accessible
- [ ] Colour contrast meets WCAG AA (white text on emerald-500/blue-500 gradients, white text on orange-500/amber-500 gradient)
- [ ] Heading hierarchy is logical (`h1` in hero, `h2` for section headings)

### Code Quality

- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] ESLint passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)

### Final Verification

- [ ] Visual matches design reference
- [ ] Responsive on mobile (< 768px)
- [ ] Responsive on tablet (768px - 1024px)
- [ ] Responsive on desktop (> 1024px)
- [ ] No console errors
- [ ] Ready for review

---

## Acceptance Criteria

```gherkin
Feature: Truckast Landing Page

  @happy-path
  Scenario: Visitor sees branded landing page
    Given the visitor navigates to the root URL
    When the page loads
    Then they see a hero section with Truckast name, headline, Primary Green CTA button, and gradient background

  @happy-path
  Scenario: Landing page has feature cards
    Given the visitor is on the landing page
    When they scroll down
    Then they see 3 feature cards with icons, titles, and descriptions

  @happy-path
  Scenario: Landing page has footer
    Given the visitor is on the landing page
    When they scroll to the bottom
    Then they see a footer with dark background and links

  @edge-case
  Scenario: Landing page is responsive
    Given the visitor is on a mobile device
    When the page loads
    Then all sections stack vertically and buttons are full width

  @edge-case
  Scenario: Default Next.js content is removed
    Given the page is deployed
    When the visitor views the page
    Then there is no Vercel logo and no default Next.js content
```

# Story #1 — Replace default Next.js page with Truckast landing page

**Points:** 5 | **Priority:** P2-medium | **Platform:** Web
**Branch:** issue-1-landing-page
**PR:** https://github.com/Truckast-AI-Dev/truckast-ui/pull/2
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
  [ Get Started ] orange-500  [ Learn More ] ghost/outline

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

| Element | Hex | Tailwind |
|---------|-----|----------|
| Hero gradient start | `#10B981` | `emerald-500` |
| Hero gradient end | `#3B82F6` | `blue-500` |
| Primary CTA button | `#F97316` | `orange-500` |
| CTA gradient start | `#F97316` | `orange-500` |
| CTA gradient end | `#F59E0B` | `amber-500` |
| Feature icon 1 | `#F97316` | `orange-500` |
| Feature icon 2 | `#3B82F6` | `blue-500` |
| Feature icon 3 | `#8B5CF6` | `violet-500` |
| Card background | white | `bg-white` |
| Card border | slate-200 | `border-slate-200` |
| Card radius | 12px | `rounded-xl` |
| Body text | slate-600 | `text-slate-600` |
| Headings | slate-700 | `text-slate-700 font-semibold` |
| Footer background | slate-800 | `bg-slate-800` |
| Footer links | `#3B82F6` | `text-blue-500` |
| Font | Inter | `next/font/google` |

---

## Tasks

### UI Components
- [ ] **Hero section** — full-width section with `bg-gradient-to-r from-emerald-500 to-blue-500`, white text, Truckast brand name, headline, subtitle
- [ ] **Hero CTA buttons** — "Get Started" button with `bg-orange-500 hover:bg-orange-600 text-white rounded-lg px-6 py-3`; "Learn More" ghost button with `border border-white text-white hover:bg-white/10 rounded-lg px-6 py-3`
- [ ] **Feature card component** — reusable card with `bg-white border border-slate-200 rounded-xl p-6 shadow-sm`, icon (coloured circle), title (`text-slate-700 font-semibold`), description (`text-slate-600`)
- [ ] **3 feature cards** — render 3 cards with orange (`text-orange-500`), blue (`text-blue-500`), and purple (`text-violet-500`) icons respectively
- [ ] **Stats section** — 3 stat items: "100+ Users", "50+ Features", "99.9% Uptime" with large numbers (`text-emerald-500 font-bold text-4xl`) and labels (`text-slate-600`)
- [ ] **CTA section** — full-width section with `bg-gradient-to-r from-orange-500 to-amber-500`, white text headline "Ready to get started?", white CTA button
- [ ] **Footer** — `bg-slate-800 text-white` with navigation links (`text-blue-500 hover:text-blue-400`), social links, copyright text

### Layout & Styling
- [ ] **Page structure** — replace all default Next.js content in `src/app/page.tsx` with sections: Hero, Features, Stats, CTA, Footer
- [ ] **Remove Vercel defaults** — delete all default Next.js/Vercel logos, styles, and boilerplate content from `page.tsx`
- [ ] **Clean globals.css** — remove default Next.js styles, keep Tailwind directives and any custom utility layers
- [ ] **Inter font setup** — configure Inter font via `next/font/google` in `src/app/layout.tsx`, apply to body
- [ ] **Responsive: mobile (<768px)** — all sections stack vertically, feature cards in single column, CTA buttons full width (`w-full`), padding `px-4 py-8`
- [ ] **Responsive: tablet (768px–1024px)** — feature cards in 2-column grid (`md:grid-cols-2`), hero text centred, buttons inline
- [ ] **Responsive: desktop (>1024px)** — feature cards in 3-column grid (`lg:grid-cols-3`), max-width container (`max-w-7xl mx-auto`), generous padding

### State & Interactions
- [ ] **Button hover states** — orange CTA: `hover:bg-orange-600 transition-colors`; ghost button: `hover:bg-white/10 transition-colors`
- [ ] **Card hover effect** — `hover:shadow-md transition-shadow` on feature cards
- [ ] **Smooth scroll** — "Learn More" button scrolls to features section via `scroll-smooth` on html and anchor href

### Navigation & Routing
- [ ] **Root page** — landing page renders at `/` via `src/app/page.tsx` (Server Component, no `'use client'`)
- [ ] **Section anchors** — add `id` attributes to sections (e.g. `id="features"`, `id="stats"`) for in-page navigation
- [ ] **Footer nav links** — placeholder links for future pages (About, Contact, etc.)

### Testing
- [ ] **Test: Visitor sees branded landing page** (@happy-path) — verify hero section renders with Truckast name, headline, green CTA button, gradient background
- [ ] **Test: Landing page has feature cards** (@happy-path) — verify 3 feature cards render with icons, titles, and descriptions
- [ ] **Test: Landing page has footer** (@happy-path) — verify footer renders with dark background and links
- [ ] **Test: Landing page is responsive** (@edge-case) — verify sections stack vertically on mobile viewport, buttons are full width
- [ ] **Test: Default Next.js content is removed** (@edge-case) — verify no Vercel logo or default Next.js content exists on page

### Accessibility
- [ ] Semantic HTML elements used (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- [ ] All images/icons have `alt` text or `aria-label`
- [ ] Interactive elements (buttons, links) are keyboard accessible with visible focus rings
- [ ] Colour contrast meets WCAG AA — white text on `emerald-500` (check), white text on `orange-500` (check), `blue-500` links on `slate-800` (check)
- [ ] Skip-to-content link for keyboard users

### Code Quality
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] ESLint passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)

### Final Verification
- [ ] Visual matches design reference layout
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

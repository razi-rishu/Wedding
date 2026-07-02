# EverAfter — Roadmap

A phased, incremental plan. Each phase is shippable on its own and leaves the
codebase clean. Commits stay small and focused; UI work begins only after the
foundation is approved.

_Last updated: 2026-06-29_

---

## Guiding principles

- **Foundation before features** — design system and conventions first, so every feature reuses shared parts.
- **Mobile-first, then up** — every screen designed at ~375px first.
- **Vertical slices** — one complete feature beats many half-built ones.
- **No placeholders in `main`** — anything merged is production-quality.
- **Accessibility & performance are acceptance criteria**, not afterthoughts.

---

## Phase 1 — Foundation ✅ Completed (2026-06-29)

**Goal:** Turn the bare scaffold into an opinionated, scalable foundation.

- [x] Introduce `src/` layering: `components/{ui,motion}`, `lib/utils`, `config` (`hooks`, `types`, `features` added when they hold real code).
- [x] Define design tokens in Tailwind v4 `@theme` — **locked brand:** warm ivory canvas, near-black ink, **deep emerald** primary accent, **soft gold** secondary.
- [x] Add an elegant **serif display font** (Cormorant Garamond) via `next/font` alongside Geist body text.
- [x] Add Framer Motion (`motion/react`) + class-composition utils (`clsx` + `tailwind-merge`, `cn()`).
- [x] Build core UI primitives: `Button`, `Card`, `Container`, `Section`, `Heading`, `Text`.
- [x] Reusable motion primitives (`FadeIn`, `Reveal`, `Stagger`) that respect `prefers-reduced-motion`.
- [x] Replace boilerplate metadata; add Prettier formatting + `format` scripts.

**Deliverable:** ✅ a documented component kit and themed app shell, verified by `next build`; previewable at `/preview` (dev-only).

> _Note:_ import auto-sorting was left out (needs an extra Prettier/ESLint plugin) — optional, revisit if wanted.

---

## Phase 2 — Public Invitation

**Goal:** The guest-facing, shareable invitation at `/i/[slug]` — the heart of the product.

- [ ] Define the **invitation content model** (TypeScript types) + typed fixtures (no backend yet).
- [ ] Build section blocks: `Hero`, `OurStory`, `Schedule`, `Venue`, `Gallery`, `Registry`, `Faq`.
- [ ] Compose blocks into a server-rendered `/i/[slug]` page driven by the content model.
- [ ] Per-invitation theming (color/font tokens flow from data → CSS variables).
- [ ] Per-invitation metadata + `opengraph-image` for rich link sharing.
- [ ] Scroll & entrance animations via the motion primitives.

**Deliverable:** one beautiful, fully responsive demo invitation rendered from mock data.

---

## Phase 3 — RSVP

**Goal:** Let guests respond and leave wishes (UI + validation; persistence arrives in Phase 4).

- [ ] RSVP form as a Client island with `zod` validation and accessible form semantics.
- [ ] Wishes / guestbook UI.
- [ ] Submission wired through **Server Actions** against a temporary in-memory/mock store.
- [ ] Success / error / optimistic states.

**Deliverable:** a working RSVP flow end-to-end on mock data, ready to attach to Firebase.

---

## Phase 4 — Firebase

**Goal:** Make data real — persistence, storage, and auth foundations via Firebase.

- [ ] Initialize Firebase project; add client SDK (`firebase`) and server **Admin SDK** (`firebase-admin`).
- [ ] **Firestore** schema for invitations, RSVPs, and wishes; security rules.
- [ ] Swap Phase 3 mock store for Firestore reads (RSC) and writes (Server Actions via Admin SDK).
- [ ] **Firebase Storage** for gallery/photo uploads.
- [ ] **Firebase Authentication** scaffolding (session-cookie verification server-side) for the upcoming dashboard.
- [ ] Environment-variable handling and secret hygiene (`server-only`, no secrets client-side).

**Deliverable:** invitations and RSVPs persist in Firestore; images served from Storage.

---

## Phase 5 — Admin Dashboard

**Goal:** Authenticated management of invitations and responses.

- [ ] Sign-in flow with Firebase Auth; protected `(dashboard)` route group.
- [ ] Invitation editor (edit the content model, pick template/theme).
- [ ] Guest list & RSVP tracking view (live updates via Firestore listeners).
- [ ] Publish flow (draft → live slug).

**Deliverable:** an admin can create, edit, publish an invitation and monitor RSVPs.

---

## Phase 6 — Final Polish

**Goal:** Make it production-grade and launch-ready.

- [ ] Performance pass (Core Web Vitals; image/font budgets).
- [ ] Accessibility audit (contrast, keyboard, screen reader).
- [ ] SEO, sitemap, analytics.
- [ ] Error / empty / loading states everywhere; tests on critical paths (RSVP, auth, publish).
- [ ] Deployment hardening and monitoring.

**Deliverable:** a polished, accessible, performant release candidate.

---

## Current focus

> **Phase 1 complete; design system locked (deep emerald + soft gold).** Awaiting
> approval to begin **Phase 2 — Public Invitation**. No Phase 2 work starts until then.

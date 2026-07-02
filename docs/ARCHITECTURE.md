# EverAfter — Architecture

The technical blueprint: structure, organization, and the strategies for state,
styling, and animation — plus the reasoning behind the major decisions. This is the
source of truth for **how** we build; [`ROADMAP.md`](./ROADMAP.md) covers **when**.

_Last updated: 2026-06-28_

---

## Stack & Next.js 16 specifics (read first)

Runs **Next.js 16.2.9 · React 19.2.4 · Tailwind v4 · TypeScript 5 (strict)**.
`AGENTS.md` warns this Next.js differs from older versions — verified from the bundled
docs in `node_modules/next/dist/docs`:

- **`middleware.ts` → `proxy.ts`** — request interception is a single `proxy.ts` at the
  project/`src` root. _("Starting with Next.js 16, Middleware is now called Proxy.")_
- **Async dynamic APIs** — `params` / `searchParams` are `Promise`s and must be awaited
  (`const { slug } = await params`); same for `cookies()` / `headers()`.
- **Server Components by default** — interactivity lives in `'use client'` islands.
- **Tailwind v4 is CSS-configured** — tokens live in `globals.css`; **no `tailwind.config.js`**.
- **Turbopack** is the default bundler.

> Backend (from the roadmap): **Firebase** — Firestore (data), Authentication (admin),
> Storage (media), introduced in Phase 4. The client SDK (`firebase`) is used in client
> islands; the Admin SDK (`firebase-admin`) is used in Server Components / Server Actions.

---

## Folder structure

`app/` stays **routing-only**; everything reusable lives in sibling folders under `src/`,
per Next.js guidance to keep the route tree thin.

**Current (as scaffolded)**

```
everafter/
├─ docs/                  # this documentation
├─ public/                # static assets (currently boilerplate SVGs)
├─ src/app/
│  ├─ layout.tsx          # root layout: fonts, <html>/<body>
│  ├─ page.tsx            # boilerplate landing (to be replaced)
│  ├─ globals.css         # Tailwind import + theme tokens
│  └─ favicon.ico
├─ next.config.ts · tsconfig.json (@/* → ./src/*) · eslint.config.mjs · postcss.config.mjs
└─ package.json
```

**Proposed (Phase 1 onward)**

```
src/
├─ app/
│  ├─ (marketing)/                # public site — own layout
│  ├─ (dashboard)/                # authenticated admin workspace (Phase 5)
│  ├─ i/[slug]/                   # PUBLIC invitation viewer (the shared link)
│  │  ├─ page.tsx
│  │  ├─ opengraph-image.tsx      # per-invitation share image
│  │  └─ not-found.tsx
│  ├─ layout.tsx · globals.css · not-found.tsx
├─ components/
│  ├─ ui/                         # design-system primitives (Button, Card, …)
│  ├─ motion/                     # animation primitives (FadeIn, Reveal, Stagger)
│  └─ invitation/                 # section blocks (Hero, OurStory, Rsvp, …)
├─ features/                      # feature modules (rsvp, builder, guests)
├─ lib/
│  ├─ firebase/                   # client + admin SDK init, data access (Phase 4)
│  ├─ utils/                      # cn() and helpers
│  └─ validation/                 # zod schemas
├─ hooks/                         # shared client hooks
├─ types/                         # shared domain types (Invitation, Guest, Rsvp, …)
├─ config/                        # site config, nav, constants
└─ proxy.ts                       # only when request interception is needed
```

- **Route groups** `(marketing)` / `(dashboard)` give each surface its own layout without URL noise.
- **Private folders** (`_components`, `_lib`) colocate route-specific, non-routable code.
- **Section blocks** in `components/invitation/*` are the composable units of an invitation, driven entirely by the content model.

---

## Component organization

A layered system; styling decisions live only in the lowest layer.

1. **UI primitives** (`components/ui`) — `Button`, `Card`, `Container`, `Section`,
   `Heading`, `Text`. Style with Tailwind tokens + the `cn()` helper. No business logic.
2. **Motion primitives** (`components/motion`) — thin `'use client'` wrappers around
   Framer Motion that take server-rendered `children`. Used everywhere for consistent animation.
3. **Invitation sections** (`components/invitation`) — `Hero`, `OurStory`, `Schedule`,
   `Venue`, `Gallery`, `Registry`, `Rsvp`, `Faq`. Compose primitives; receive typed data props.
4. **Feature modules** (`features/*`) — self-contained slices (e.g. `rsvp`, `builder`)
   owning their components, hooks, and actions.
5. **Pages** (`app/**`) — Server Components that fetch data and compose sections; minimal logic.

**Rules:** components are `PascalCase`; default to Server Components and add `'use client'`
only to interactive leaves; pass Server-rendered content into client islands via `children`
to keep the tree mostly server-side.

---

## State management strategy

Deliberately minimal — most "state" is server data.

- **Server state (primary)** — data is read in **Server Components** (Firestore via the
  Admin SDK from Phase 4) and mutated through **Server Actions** (`zod`-validated). No
  bespoke API routes unless a public/3rd-party endpoint is required.
- **Local UI state** — `useState` / `useReducer` inside client islands (form fields,
  toggles, lightbox). Kept at the lowest component that needs it.
- **Shared client state** — React **Context** only for genuinely global concerns (theme).
  Providers wrap `{children}`, not `<html>`, to preserve static optimization.
- **Real-time state** — the admin RSVP view subscribes to Firestore with the client SDK
  (`onSnapshot`) for live updates (Phase 5).
- **URL state** — filters, steps, and shareable view state live in the URL/search params.
- **No global store by default** — introduce one (e.g. Zustand) only if a concrete need proves it.

---

## Styling strategy

- **Tailwind CSS v4, CSS-first** — design tokens (color, typography scale, spacing, radii,
  shadows) are CSS variables in `globals.css` via `@theme inline`; consumed through utilities.
  There is intentionally no `tailwind.config.js`.
- **Per-invitation theming** — each invitation's palette + font pairing flow from its content
  model into CSS custom properties on a wrapping element, so the same components re-skin per
  couple without code changes.
- **Typography** — Geist for UI/body; an elegant **serif display** (via `next/font`, zero
  layout shift) for headings to achieve the premium editorial feel.
- **Composition** — a `cn()` helper (`clsx` + `tailwind-merge`) for safe conditional classes;
  raw styling lives only in `components/ui`.
- **Mobile-first** — base styles target ~375px; layered breakpoints scale up. No inline magic numbers.

---

## Animation strategy

- **Library** — Framer Motion via `motion/react` (current, non-deprecated package).
- **Primitives** — `FadeIn`, `Reveal` (scroll-triggered), `Stagger`, `Parallax` in
  `components/motion`, reused everywhere for a consistent motion language.
- **RSC boundary** — animation is client-only; primitives are small `'use client'` wrappers
  that accept server-rendered `children`, so the surrounding tree stays on the server.
- **Reduced motion** — every primitive checks `prefers-reduced-motion` and degrades to a
  static/opacity-only state. Motion is enhancement, never required for content.
- **Performance** — animate `transform`/`opacity` only; avoid layout-affecting properties;
  lazy-mount heavy animated sections.

---

## Decision log (ADR-lite)

| #   | Decision                                      | Rationale                                                                       |
| --- | --------------------------------------------- | ------------------------------------------------------------------------------- |
| 1   | App Router + RSC-first                        | Less client JS, faster FCP, modern Next.js default                              |
| 2   | Route groups per surface                      | Independent layouts for marketing / dashboard / viewer without URL noise        |
| 3   | Public invitation at `i/[slug]`               | Short, shareable, human-friendly link                                           |
| 4   | Content-model-driven sections                 | One render path re-themed per couple; enables an editor later                   |
| 5   | **Firebase** backend (Firestore/Auth/Storage) | Per roadmap Phase 4; managed data + auth + media, fast to ship                  |
| 6   | Admin SDK on server, client SDK on client     | Keeps privileged access server-side; client SDK only for auth state / real-time |
| 7   | `motion/react` (not `framer-motion`)          | Stay on the non-deprecated package                                              |
| 8   | Tailwind v4 CSS-first tokens                  | Matches v4; enables per-invitation theming via CSS variables                    |
| 9   | Server Actions for mutations                  | Type-safe, fewer endpoints than REST for first-party forms                      |
| 10  | Mock data before Firebase                     | Build & validate UI/UX (Phases 2–3) before wiring persistence (Phase 4)         |

---

## Open questions (for owner input)

1. **Firebase hosting vs. Vercel** — where do we deploy the Next.js SSR/RSC app?
2. **Admin model** — single operator, or self-service accounts per couple?
3. **Templates** — how many at launch, and fixed sections vs. a freeform builder?
4. **i18n** — single-language at launch, or multi-language invitations from day one?

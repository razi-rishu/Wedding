# EverAfter — Project Overview

> Premium digital wedding invitations that feel as crafted as the day itself.

_Last updated: 2026-06-28 · Status: **Foundation / pre-implementation**_

---

## Project vision

**EverAfter** is a premium platform for creating, sharing, and managing beautiful
**digital wedding invitations**. A couple personalizes a refined template with their
story, schedule, and photos, then shares a single elegant link. Guests open an
immersive, animated invitation, RSVP in seconds, and find every detail in one place.

The product bar is **"premium"**: typography, motion, spacing, and performance should
feel like a high-end editorial site — not a form builder with a theme bolted on.

## Goals

1. **Beauty by default** — every template is launch-ready and looks great with zero configuration.
2. **Mobile-first** — flawless on a phone first (most guests open a shared link on mobile), then scale up.
3. **Frictionless RSVP** — a guest can respond in seconds with no account required.
4. **Effortless management** — an admin dashboard to edit invitations and track responses.
5. **Fast & accessible** — sub-second first paint on the public invitation; WCAG-minded contrast, semantics, keyboard & screen-reader support.
6. **Clean & scalable** — a reusable component system and clear conventions so features compound instead of accumulating debt.

## Target audience

| Audience                 | Role                                                     | What they need                                   |
| ------------------------ | -------------------------------------------------------- | ------------------------------------------------ |
| **The couple** (primary) | Create & manage their invitation, track RSVPs            | Beautiful templates, effortless editing, control |
| **Guests**               | Open the invitation, RSVP, find venue/time, view gallery | Fast load, clarity, mobile-first, zero friction  |
| **Admin / operator**     | Manage invitations and responses via dashboard           | Secure auth, an overview of RSVPs and content    |

## Tech stack

**In place today**

| Layer      | Technology                                  | Version  |
| ---------- | ------------------------------------------- | -------- |
| Framework  | Next.js (App Router, RSC-first)             | `16.2.9` |
| UI runtime | React                                       | `19.2.4` |
| Language   | TypeScript (strict)                         | `^5`     |
| Styling    | Tailwind CSS (CSS-first config)             | `^4`     |
| Linting    | ESLint (flat config) + `eslint-config-next` | `^9`     |
| Fonts      | `next/font` (Geist, Geist Mono)             | bundled  |

**Planned (introduced in the phase noted — _not installed yet_)**

| Purpose                      | Technology                                          | Phase |
| ---------------------------- | --------------------------------------------------- | ----- |
| Animation                    | Framer Motion (`motion` / `motion/react`)           | 1     |
| Class composition            | `clsx` + `tailwind-merge` (`cn()` helper)           | 1     |
| Backend: data, auth, storage | **Firebase** (Firestore · Authentication · Storage) | 4     |
| Form validation              | `zod`                                               | 3     |

> **Why `motion/react` and not `framer-motion`:** Framer Motion now ships as the
> `motion` package; `framer-motion` is the legacy import path. We use the current one
> to satisfy the "no deprecated APIs" standard below.

> **Next.js 16 note:** this version has breaking changes from older Next.js
> (`middleware.ts` → `proxy.ts`, async route `params`, Tailwind v4 CSS-first). See
> `AGENTS.md` and `ARCHITECTURE.md`.

## Coding standards

- **Production-quality only** — no placeholder/stub code, no `TODO`-ware merged to main.
- **No deprecated APIs** — verify against the bundled Next.js 16 docs before using a framework API.
- **Reusable over duplicated** — shared primitives in the design system; no copy-paste components.
- **Mobile-first responsive** — design at ~375px first, enhance upward.
- **Strict TypeScript** — no unjustified `any`; shared domain types in `types/`.
- **Accessibility is acceptance criteria** — semantic HTML, labelled controls, visible focus, AA contrast.
- **Elegant, restrained motion** — animations enhance, never block; always honour `prefers-reduced-motion`.
- **Consistent style** — Tailwind tokens (no magic numbers), `@/` import alias, Prettier formatting.
- **Small, focused commits** — one concern per commit.
- **Explain before building** — major architectural decisions are proposed and approved before implementation.

## Related documents

- [`ROADMAP.md`](./ROADMAP.md) — development phases and current focus.
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — technical structure, strategies, and decisions.

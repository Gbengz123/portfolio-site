# Portfolio — Daniel Olugbenga

A dark, chaptered engineering portfolio built with Next.js 16, TypeScript and the
Scroll Craft runtime. The page argues one thing: capability accumulated, stage by
stage, from hand-written markup to a typed full-stack system.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run typecheck
```

## Structure

```
public/engine/            Scroll Craft runtime (unmodified)
src/app/                  layout, page, global + site CSS
src/components/
  Engine.tsx              mounts the runtime
  Rail.tsx                the Refactor Rail (desktop) + trail (mobile)
  rail/useRailProgress.ts passive scroll reader, 0..5
  Reveal.tsx              Framer Motion entrance only
  peak/ClientServer.tsx   GSAP client/server signal (the peak)
  sections/               Hero, Origin, Journey, Featured, Craft, Field, Record, Contact
src/content/              all copy and project data, separate from presentation
```

## The signature move

The margin rail is a small technical drawing of the codebase the story
describes. It refactors itself as you scroll and never resets:

1. hand-placed markup ticks
2. bracketed component clusters
3. type annotations and a schema outline
4. two lanes with request/response arcs
5. one composed system block

It reads the engine's scroll position passively and never becomes a second
scroll controller. On mobile it becomes a horizontal hairline under the folio.

## Motion budget

- **Scroll Craft** — page composition and scroll position. The only scroll controller.
- **GSAP** — one bespoke sequence: the client/server signal in the peak spread.
- **Framer Motion** — entrance only, on the hero lines.

All three respect `prefers-reduced-motion`; the rail snaps to whole stages and
the signal renders in its final state.

## Verification (actually run)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | pass, 0 errors |
| `npm run build` | pass, static `/` prerendered |
| Desktop 1440×900 | hero, journey, featured, peak, education, contact inspected |
| Mobile 390×844 | hero, journey, featured inspected; rail replaced by trail |
| Reduced motion | rail snaps, signal renders complete, reveals skipped |

**Not run:** ESLint. This project has no ESLint config and `next lint` was
removed in Next 16, so the old `lint` script was deleted rather than left
broken. Add `eslint` + `eslint-config-next` and a flat config if you want it.

**macOS note:** Scroll Craft's own verification scripts are not tested on macOS
and were not used. Verification was done with headless Chrome over the DevTools
protocol, capturing real rendered states at both breakpoints.

## Placeholders to fill before publishing

- `src/content/site.ts` — LinkedIn URL, CV file (`#` today)
- `src/components/sections/Record.tsx` — university name, graduation year
- Project repository / live links where marked `placeholder`
- Screenshots for the four featured projects (none are fabricated)

## Accuracy notes

- The NigComSat Staff Management System is described as internship experience,
  not a public product; the repository is no longer available.
- The NMS prototype is labelled a prototype, not a deployed production system.
- Authentication in the blog is JWT only; no session-based flow is claimed.
- Early projects are presented as learning milestones, not polished products.
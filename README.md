# ITI CSS Course — Presentation Studio

A slide deck for the ITI Menoufia **CSS course**, built as a web app. It shares the ITI identity (logo, red palette, Cairo / DM Sans / JetBrains Mono) but uses its own "Inspector" visual language: box-model colours, selector-style kickers, browser mockups and live previews.

- **Canvas:** 1920×1080, scaled to fit any window
- **Lecture order:** the shown deck is **400 frames** (incl. new float, background and closing slides), ordered by `src/slides/lecture.ts` (sections, original frame ranges, and a `HIDDEN` list of deferred topics: pseudo-classes, combinators, pseudo-elements, border radius, box sizing, flexbox, grid, responsive, positioning, CSS variables). Nothing is deleted; all 672 source frames stay in `ALL_FRAMES`, and a deferred topic is restored by moving its range into `SECTIONS`.
- **Status:** Batches 1–9 complete (**672 source frames**: Batch 1 = frames 1–111, Batch 2 = frames 112–258, Batch 3 = frames 259–374, Batch 4 = frames 375–387, Batch 5 = frames 388–465, Batch 6 = frames 466–488, Batch 7 = frames 489–569, Batch 8 = frames 570–580, Batch 9 = frames 581–672; Batch 5 files: `b5-container.tsx`, `b5-width.tsx`, `b5-height-units.tsx`, `kit4.tsx`; Batch 6 file: `b6-rems-vw-vars.tsx`; Batch 7 files: `b7-flex-a.tsx`, `b7-flex-b.tsx`, `b7-flex-c.tsx`, `b7-mocks.tsx`, `kit5.tsx`; Batch 8 file: `b8-flex-children.tsx`; Batch 9 files: `b9-a.tsx` … `b9-f.tsx`, `kit6.tsx`)
- **Stack:** TanStack Start, React 19, Tailwind v4, Vite, Vitest

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000 (or the port Vite prints)
```

If your environment has no IPv6, bind explicitly: `npx vite dev --host 127.0.0.1 --port 5203`.

| Command                 | What it does                                                     |
| ----------------------- | ---------------------------------------------------------------- |
| `npm run dev`           | Dev server                                                       |
| `npm run build`         | Production build                                                 |
| `npm run lint`          | ESLint                                                           |
| `npx tsc --noEmit`      | Type check                                                       |
| `npm test`              | Vitest (routing and viewer tests)                                |
| `npm run scan:overflow` | Overflow / clipping scan over every frame (needs the dev server) |
| `npm run export:pdf`    | Export every frame to a PDF (needs the dev server)               |

## Viewer controls

`←` / `→` / `Space` step through frames, `Home` / `End` jump to the first / last, `F` toggles fullscreen. Touch swipe works on mobile. The slide list panel jumps to any frame, and the current frame is in the URL as `?slide=N`.

## Architecture

```
src/
  routes/index.tsx        Viewer shell: navigation, fullscreen, slide list, print mode
  routes/__root.tsx       HTML head, fonts
  styles.css              Tokens, Inspector slide CSS, viewer and print CSS
  slides/
    kit.tsx               Shared building blocks (Slide, Title, Code, Decl, Panel, Win, openers, ...)
    mocks.tsx             Original mock websites (Fernly homepage, Maya's hikes list, generic Hero)
    slides.tsx            Registry: SLIDES, FRAMES, TOTAL_FRAMES
    b1-*.tsx              Batch 1 slide files, one per topic group
    b2-color.tsx, b2-sel-a..d.tsx   Batch 2 slide files (Color, Module 03 Selectors, Module 04 opener)
    b4-display.tsx                  Batch 4 slide file (Module 04 Display)
    b3-box-a..d.tsx                 Batch 3 slide files (Module 04 CSS Box Model)
    kit3.tsx                        Batch 3 additive components (BoxDiagram, Dim, RadiusDemo, ScaleBars, Poster)
    kit2.tsx, mocks2.tsx  Batch 2 additive components (RGB mixer, DOM tree, CodeX, SectionOpener2) and fictional-brand mocks
scripts/
  overflow-scan.mjs       Playwright overflow / clipping scan
  export-pdf.mjs          Playwright PDF export
```

## Slides and frames

A slide is a `SlideDef`:

```ts
{
  title: string;
  steps: number;
  render: (step: number, n: number) => JSX.Element;
}
```

`steps` is the number of builds. `render(step, n)` draws that build, where `n` is the global frame number shown in the footer.

`slides.tsx` flattens every slide into frames, one per step:

```ts
export const FRAMES = SLIDES.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);
export const TOTAL_FRAMES = FRAMES.length;
```

`?slide=N` is the 1-based index into `FRAMES`. Because new batches are appended, existing frame numbers never change.

Design rules: pick the composition per teaching purpose, avoid repeating layouts, use step builds instead of crowding, and never use real brands in mockups (use the fictional ones in `mocks.tsx` or invent new ones).

## Adding a new PDF batch

1. Read the PDF and plan the slides. One PDF page is **not** one slide: group, split and build as the teaching needs. Keep every technical detail and keep CSS syntax exact.
2. Create `src/slides/bN-<topic>.tsx` files that export an array, for example `export const BATCH2_COLOR: SlideDef[] = [...]`.
3. Append them in `src/slides/slides.tsx`, after the existing batches. Never reorder earlier slides.
4. Rebuild real-site screenshots as original mocks with fictional brands. Do not add source-footer branding.
5. Run the QA steps below and update the batch note in `roadmap.md`.

## QA checklist (per batch)

```bash
npx prettier --write src scripts
npx tsc --noEmit && npm run lint && npm test && npm run build
npx vite dev --host 127.0.0.1 --port 5203 &     # keep running
npm run scan:overflow                            # must report 0 frames with issues
npm run export:pdf                               # page count must equal TOTAL_FRAMES
```

Then render contact sheets of all frames and review them by eye. Also check `Home`, `End` and the arrow keys.

## Print / PDF

Open `/?print=1` to render every frame as a 1920×1080 page (`@page` is set in `styles.css`). Use the browser's _Print → Save as PDF_ with backgrounds on, or run `npm run export:pdf`, which writes `iti-css-course.pdf` (a 16:9 page per frame). PDFs are git-ignored.

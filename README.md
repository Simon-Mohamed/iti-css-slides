# ITI CSS Course Presentation Studio

An interactive CSS course deck for ITI Menoufia. The source archive includes Batch 1, with 111 slide frames covering CSS fundamentals, text styling, spacing, typography, and color. The later batches mentioned in the source roadmap were not included in the archive.

## Run locally

```bash
bun install
bun run dev
```

Useful checks:

```bash
bun run test
bun run build
```

## Presentation controls

- Use the arrow keys or Space to move between frames; Home and End jump to the beginning and end.
- Press F to enter or leave fullscreen presentation mode.
- Open **Slides** to jump to a frame, **Share** to copy its URL, and **Print / PDF** for a print-ready deck.
- The current frame is shareable with `/?slide=N`; the print view is `/?print=1`.
- On touch screens, swipe left or right to navigate.

## Structure

- `src/routes/index.tsx` — presentation viewer and print view.
- `src/slides/` — slide definitions, original CSS examples, and shared slide building blocks.
- `src/slides/slides.tsx` — ordered slide registry; append future batches to keep existing frame numbers stable.
- `src/styles.css` — the ITI red-and-charcoal design system, slide layouts, viewer, and print styles.

The app is a static presentation: it has no user accounts, saved records, or external service integrations.
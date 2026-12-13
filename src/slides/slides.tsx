import { BATCH1_INTRO } from "./b1-intro";
import { BATCH1_TEXT_STYLE } from "./b1-text-style";
import { BATCH1_TEXT_SPACING } from "./b1-text-spacing";
import { BATCH1_TEXT_SIZE_FONT } from "./b1-text-size-font";
import { BATCH1_COLOR } from "./b1-color";
export type { SlideDef } from "./kit";
import type { SlideDef } from "./kit";

/**
 * One file per topic group; each source PDF batch appends its files here.
 * Frame numbers stay stable as batches are added after the existing ones.
 * Batch 1 = source PDF pages 1–92.
 */
export const SLIDES: SlideDef[] = [
  ...BATCH1_INTRO,
  ...BATCH1_TEXT_STYLE,
  ...BATCH1_TEXT_SPACING,
  ...BATCH1_TEXT_SIZE_FONT,
  ...BATCH1_COLOR,
];

/** One entry per page (build step) of the deck: `?slide=N` is the frame index. */
export const FRAMES = SLIDES.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);
export const TOTAL_FRAMES = FRAMES.length;

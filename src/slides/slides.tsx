import { BATCH1_INTRO } from "./b1-intro";
import { BATCH1_TEXT_STYLE } from "./b1-text-style";
import { BATCH1_TEXT_SPACING } from "./b1-text-spacing";
import { BATCH1_TEXT_SIZE_FONT } from "./b1-text-size-font";
import { BATCH1_COLOR } from "./b1-color";
import { BATCH2_COLOR } from "./b2-color";
import { BATCH2_SELECTORS_A } from "./b2-sel-a";
import { BATCH2_SELECTORS_B } from "./b2-sel-b";
import { BATCH2_SELECTORS_C } from "./b2-sel-c";
import { BATCH2_SELECTORS_D } from "./b2-sel-d";
export type { SlideDef } from "./kit";
import type { SlideDef } from "./kit";
import { SECTIONS, expand } from "./lecture";
import { BATCH3_BOX_A } from "./b3-box-a";
import { BATCH3_BOX_B } from "./b3-box-b";
import { BATCH3_BOX_C } from "./b3-box-c";
import { BATCH3_BOX_D } from "./b3-box-d";
import { BATCH4_DISPLAY } from "./b4-display";
import { BATCH5_CONTAINER } from "./b5-container";
import { BATCH5_WIDTH } from "./b5-width";
import { BATCH5_HEIGHT_UNITS } from "./b5-height-units";
import { BATCH6_REMS_VW_VARS } from "./b6-rems-vw-vars";
import { BATCH7_A } from "./b7-flex-a";
import { BATCH7_B } from "./b7-flex-b";
import { BATCH7_C } from "./b7-flex-c";
import { BATCH8_FLEX_CHILDREN } from "./b8-flex-children";
import { BATCH9_A } from "./b9-a";
import { BATCH9_B } from "./b9-b";
import { BATCH9_C } from "./b9-c";
import { BATCH9_D1 } from "./b9-d";
import { BATCH9_E } from "./b9-e";
import { BATCH9_F } from "./b9-f";
import { LEC_BG, LEC_END, LEC_FLOAT } from "./lec-new";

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
  ...BATCH2_COLOR,
  ...BATCH2_SELECTORS_A,
  ...BATCH2_SELECTORS_B,
  ...BATCH2_SELECTORS_C,
  ...BATCH2_SELECTORS_D,
  ...BATCH3_BOX_A,
  ...BATCH3_BOX_B,
  ...BATCH3_BOX_C,
  ...BATCH3_BOX_D,
  ...BATCH4_DISPLAY,
  ...BATCH5_CONTAINER,
  ...BATCH5_WIDTH,
  ...BATCH5_HEIGHT_UNITS,
  ...BATCH6_REMS_VW_VARS,
  ...BATCH7_A,
  ...BATCH7_B,
  ...BATCH7_C,
  ...BATCH8_FLEX_CHILDREN,
  ...BATCH9_A,
  ...BATCH9_B,
  ...BATCH9_C,
  ...BATCH9_D1,
  ...BATCH9_E,
  ...BATCH9_F,
  ...LEC_FLOAT,
  ...LEC_BG,
  ...LEC_END,
];

/** Every frame in its ORIGINAL order (frame number = index + 1). Never reordered. */
export const ALL_FRAMES = SLIDES.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);

/** The active lecture: frames picked and ordered by the manifest in `lecture.ts`. */
export const FRAMES = SECTIONS.flatMap((section) => expand(section.ranges)).map((orig) => ({
  ...ALL_FRAMES[orig - 1]!,
  orig,
}));
export const TOTAL_FRAMES = FRAMES.length;

/**
 * Lecture manifest.
 *
 * Every slide keeps its original position in `ALL_SLIDES` (that index is its permanent id) and every
 * frame keeps its ORIGINAL frame number (1–672, the numbering of the source order). This file only
 * decides which original frames are shown and in what order. Nothing is deleted: to restore a
 * deferred topic, move its range from `HIDDEN` into the right place in `SECTIONS`.
 *
 * Ranges are inclusive original frame numbers.
 */
export type Range = readonly [number, number];

export const SECTIONS: { name: string; ranges: Range[] }[] = [
  {
    name: "1 · CSS introduction",
    // cover, course map, opener · "What is CSS?" cards (stands for) · HTML/CSS/JS (styles the page, plain → styled)
    // · the three words (Sheets, Style, Cascading) · expectations
    ranges: [
      [1, 3],
      [4, 4],
      [8, 10],
      [5, 7],
    ],
  },
  {
    name: "2 · Adding CSS to HTML",
    // opener, methods · properties (declarations) · inline · rules (selector + declarations) · internal · external
    ranges: [
      [27, 28],
      [18, 21],
      [29, 30],
      [22, 25],
      [31, 32],
      [33, 34],
    ],
  },
  { name: "3 · CSS cascade", ranges: [[156, 161]] },
  { name: "4 · ID and class selectors", ranges: [[168, 185]] },
  { name: "5 · Selector specificity", ranges: [[214, 228]] },
  {
    name: "6 · Text and typography",
    // CSS Text, font-weight, text-decoration, font-style, text-transform, list-style, Fernly recap,
    // text-align (+ parent/child), inheritance, line-height, letter-spacing, font-size
    ranges: [
      [35, 58],
      [59, 63],
      [240, 242],
      [229, 229],
      [231, 239],
      [64, 74],
      [75, 84],
    ],
  },
  {
    name: "7 · Units, type scale and font family",
    ranges: [
      [444, 480],
      [85, 89],
      [90, 105],
    ],
  },
  {
    name: "8 · Colors",
    // color … color guidance · background color · Fernly colors and style guide
    ranges: [
      [106, 133],
      [272, 283],
      [134, 145],
    ],
  },
  {
    name: "9 · CSS box model",
    // opener, intro, boxes · width & height (+ min/max) · padding · margin (+ reset, container) · border
    ranges: [
      [257, 258],
      [11, 12],
      [261, 271],
      [284, 297],
      [298, 314],
      [358, 374],
      [394, 408],
      [315, 327],
    ],
  },
  {
    name: "10 · Display, visibility and opacity",
    ranges: [
      [375, 393],
      [13, 17],
    ],
  },
  { name: "11 · Float", ranges: [[673, 681]] },
  { name: "12 · Background images", ranges: [[682, 699]] },
  {
    name: "13 · Remaining basic selectors",
    // type selector · grouping selectors · universal selector
    ranges: [
      [147, 149],
      [152, 155],
      [162, 167],
      [243, 248],
    ],
  },
  { name: "14 · Thank you", ranges: [[700, 700]] },
];

/** Deferred for a later lecture. Kept in the source, not shown. */
export const HIDDEN: { name: string; ranges: Range[] }[] = [
  {
    name: 'Removed "More difficult" slides (former positions 100, 271, 283)',
    ranges: [
      [230, 230],
      [410, 410],
      [422, 422],
    ],
  },
  {
    name: 'Removed slide "Expectations with CSS" (former position 11)',
    ranges: [[26, 26]],
  },
  {
    name: "Max / min width and height (hidden by request)",
    ranges: [
      [409, 409],
      [411, 421],
      [423, 443],
    ],
  },
  {
    name: "Selectors opener and range overview (lists deferred topics)",
    ranges: [
      [146, 146],
      [150, 151],
    ],
  },
  { name: "Pseudo-classes", ranges: [[186, 200]] },
  { name: "Combinators (advanced selectors)", ranges: [[201, 213]] },
  { name: "Pseudo-elements", ranges: [[249, 256]] },
  { name: "Border radius", ranges: [[328, 344]] },
  { name: "Box sizing", ranges: [[345, 357]] },
  {
    name: "Duplicate: CSS properties families (first copy kept in section 2)",
    ranges: [[259, 260]],
  },
  {
    name: "CSS functions, variables, calculations (not in this lecture's sequence)",
    ranges: [[481, 489]],
  },
  { name: "Flexbox", ranges: [[490, 586]] },
  { name: "CSS Grid (not in this lecture's sequence)", ranges: [[587, 634]] },
  { name: "Responsive design (not in this lecture's sequence)", ranges: [[635, 662]] },
  { name: "Positioning (not in this lecture's sequence)", ranges: [[663, 672]] },
];

export function expand(ranges: readonly Range[]): number[] {
  return ranges.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i));
}

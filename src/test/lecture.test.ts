import { describe, expect, it } from "vitest";

import { ALL_FRAMES, FRAMES, SLIDES } from "@/slides/slides";
import { HIDDEN, SECTIONS, expand } from "@/slides/lecture";

const active = SECTIONS.flatMap((s) => expand(s.ranges));
const hidden = HIDDEN.flatMap((s) => expand(s.ranges));

describe("lecture manifest", () => {
  it("accounts for every original frame exactly once (nothing lost or duplicated)", () => {
    const all = [...active, ...hidden].sort((a, b) => a - b);
    expect(all).toEqual(Array.from({ length: ALL_FRAMES.length }, (_, i) => i + 1));
  });

  it("keeps original frames 35–145 in their original relative order", () => {
    const kept = active.filter((n) => n >= 35 && n <= 145);
    expect(kept).toEqual([...kept].sort((a, b) => a - b));
    expect(kept).toHaveLength(111);
  });

  it("never splits a multi-step slide that is shown (all or nothing, except the intro cards)", () => {
    const shown = new Set(active);
    SLIDES.forEach((slide, id) => {
      const frames = ALL_FRAMES.map((f, i) => (f.slide === id ? i + 1 : 0)).filter(Boolean);
      const n = frames.filter((f) => shown.has(f)).length;
      expect(n === 0 || n === frames.length).toBe(true);
    });
  });

  it("builds the active frame list from the manifest", () => {
    expect(FRAMES).toHaveLength(active.length);
  });
});

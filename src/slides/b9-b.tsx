import { Columns3, StretchHorizontal } from "lucide-react";
import type { ReactNode } from "react";
import type { SlideDef } from "./kit";
import { Browser, Cap, Dbl, FX, Lab } from "./kit5";
import { GRID, GridBox, opener6, S6 as S, Skel } from "./kit6";

const colsOpener = opener6(
  GRID,
  "CSS Grid",
  "Grid columns & rows",
  "grid-columns-rows",
  ["grid-template-cols-rows", "fractional-unit", "repeat-function", "column-row-guidance"],
  <Columns3 size={50} />,
);

const empty = (n: number, c?: string) => Array.from({ length: n }, () => (c ? { c } : {}));

/* ---------- 21. Default: single column ---------- */
const singleCol: SlideDef = {
  title: "Grid items appear in a single column",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Grid columns & rows"
      lead="Grid items will appear in a single column by default."
    >
      <div className="relative" style={{ height: 520, paddingLeft: 520, paddingTop: 24 }}>
        <Lab x={700} y={-16} c={FX.gray} size={22}>
          display: grid;
        </Lab>
        <GridBox
          cols={[560]}
          rows={Array(8).fill(30)}
          rg={10}
          pad={14}
          m={0}
          items={empty(8)}
          style={{ marginTop: 14 }}
        />
        <Lab x={250} y={20} c={FX.purple} size={22} w={230} align="right">
          grid container
        </Lab>
        <Lab x={240} y={250} c={FX.red} size={22} w={240} align="right">
          height of grid container is sum of grid items
        </Lab>
        <Lab x={1130} y={190} c={FX.green} size={22}>
          grid items
        </Lab>
        <Lab x={1110} y={430} c={FX.red} size={22} w={240}>
          block elements extend full width
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 22 / 23. Template columns / rows ---------- */
const templateCols: SlideDef = {
  title: "grid-template-columns",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Grid template columns"
      lead="Sets the number of columns and width of each."
    >
      <div className="relative" style={{ height: 420 }}>
        <Lab x={620} y={60} c={FX.red} size={24}>
          COLUMN 1
        </Lab>
        <Lab x={860} y={60} c={FX.red} size={24}>
          COLUMN 2
        </Lab>
        <div className="absolute" style={{ left: 330, top: 160 }}>
          <Cap prop="grid-template-columns" value="100px 200px" size={42} />
        </div>
        <Lab x={760} y={240} c={FX.red} size={24}>
          WIDTH
        </Lab>
        <div className="absolute" style={{ left: 620, top: 290 }}>
          <GridBox cols={[100, 200]} rows={[60]} m={6} items={empty(2)} />
        </div>
      </div>
    </S>
  ),
};
const templateRows: SlideDef = {
  title: "grid-template-rows",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Grid template rows"
      lead="Sets the number of rows and height of each."
    >
      <div className="relative" style={{ height: 520 }}>
        {[0, 1, 2, 3].map((i) => (
          <Lab key={i} x={270 + i * 110} y={20} c={FX.red} size={24}>
            ROW {i + 1}
          </Lab>
        ))}
        <div className="absolute" style={{ left: 120, top: 100 }}>
          <Cap prop="grid-template-rows" value="50px 100px 200px 300px" size={42} />
        </div>
        <Lab x={560} y={180} c={FX.red} size={24}>
          HEIGHT
        </Lab>
        <div className="absolute" style={{ left: 680, top: 240 }}>
          <GridBox cols={[220]} rows={[20, 40, 80, 120]} m={5} items={empty(4)} />
        </div>
        <Lab x={930} y={250} c={FX.gray} size={20}>
          50 · 100 · 200 · 300px (scaled)
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 24. Fractional unit ---------- */
const frUnit: SlideDef = {
  title: "Fractional unit",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Fractional unit"
      lead="The fraction of available space in the grid container."
    >
      <div className="relative" style={{ height: 560 }}>
        <Lab x={900} y={-70} c={FX.red} size={22}>
          ← very commonly used in CSS Grid
        </Lab>
        <div className="absolute" style={{ left: 480, top: 10 }}>
          <Cap prop="grid-template-columns" value="1fr 3fr 4fr" size={36} />
        </div>
        <Lab x={560} y={70} c={FX.red} size={22}>
          total fractions = 1 + 3 + 4 = 8
        </Lab>
        <div className="absolute" style={{ left: 230, top: 200 }}>
          <Lab x={0} y={-50} c={FX.green} size={22}>
            1fr
          </Lab>
          <Lab x={190} y={-50} c={FX.green} size={22}>
            3fr
          </Lab>
          <Lab x={600} y={-50} c={FX.green} size={22}>
            4fr
          </Lab>
          <GridBox
            cols={[100, 300, 400]}
            rows={[90]}
            m={8}
            items={[{}, {}, {}]}
            style={{ width: 800 }}
          />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <i
              key={i}
              className="absolute"
              style={{ left: i * 100, top: -4, height: 98, borderLeft: `3px dashed ${FX.red}` }}
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Lab key={i} x={i * 100 + 14} y={110} c={FX.green} size={20}>
              125px
            </Lab>
          ))}
          <Dbl x={0} y={170} len={800} c={FX.purple} />
          <Lab x={340} y={188} c={FX.purple} size={22}>
            1000px
          </Lab>
        </div>
        <Lab x={20} y={360} c={FX.red} size={22} w={240}>
          1000px / 8 = 125px
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 25 / 26. fr and rows ---------- */
const frRowsSet: SlideDef = {
  title: "Fractional unit and rows (height set)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Fractional unit and rows"
      lead="If height is set on a grid container, fr units proportionally distribute space to the grid items."
    >
      <div className="relative" style={{ height: 510 }}>
        <Lab x={1010} y={-60} c={FX.red} size={22}>
          ← expected
        </Lab>
        <div className="absolute" style={{ left: 560, top: 0 }}>
          <Cap prop="grid-template-rows" value="1fr 2fr 2fr" size={34} />
        </div>
        <Lab x={440} y={60} c={FX.red} size={22}>
          total fractions = 1 + 2 + 2 = 5
        </Lab>
        <Lab x={1000} y={60} c={FX.red} size={22}>
          1000px / 5 = 200px
        </Lab>
        <div className="absolute" style={{ left: 480, top: 120 }}>
          <GridBox
            cols={[560]}
            rows={[70, 140, 140]}
            m={8}
            items={[{}, {}, {}]}
            style={{ marginTop: 0 }}
          />
          <Lab x={-70} y={22} c={FX.green} size={22}>
            1fr
          </Lab>
          <Lab x={-70} y={122} c={FX.green} size={22}>
            2fr
          </Lab>
          <Lab x={-70} y={262} c={FX.green} size={22}>
            2fr
          </Lab>
          {["200px", "400px", "400px"].map((t, i) => (
            <Lab key={t + i} x={600} y={[22, 122, 262][i]!} c={FX.red} size={22}>
              {t}
            </Lab>
          ))}
          <Dbl x={720} y={0} len={350} vertical c={FX.purple} />
          <Lab x={748} y={165} c={FX.purple} size={22}>
            1000px
          </Lab>
        </div>
      </div>
    </S>
  ),
};
const frRowsAuto: SlideDef = {
  title: "Fractional unit and rows (no height)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Fractional unit and rows"
      lead="If no height is set on a grid container, fr units use the height of the grid items to set height and space on the grid container."
    >
      <div className="relative" style={{ height: 500 }}>
        <Lab x={1090} y={-60} c={FX.red} size={22}>
          ← unexpected
        </Lab>
        <div className="absolute" style={{ left: 560, top: 0 }}>
          <Cap prop="grid-template-rows" value="1fr 3fr 4fr" size={34} />
        </div>
        <div className="absolute" style={{ left: 520, top: 110 }}>
          <GridBox cols={[520]} rows={[30, 90, 120]} m={6} items={[{}, {}, {}]} />
          <Lab x={-470} y={40} c={FX.red} size={22} w={300} align="right">
            no height set on grid container: height is sum of content
          </Lab>
          <Dbl x={570} y={0} len={240} vertical c={FX.purple} />
          <Lab x={600} y={100} c={FX.purple} size={22}>
            80px
          </Lab>
          <Lab x={-70} y={5} c={FX.red} size={20}>
            10px
          </Lab>
          <Lab x={-70} y={60} c={FX.red} size={20}>
            30px
          </Lab>
          <Lab x={-70} y={150} c={FX.red} size={20}>
            40px
          </Lab>
        </div>
        <Lab x={440} y={380} c={FX.red} size={22}>
          total fractions = 1 + 3 + 4 = 8
        </Lab>
        <Lab x={360} y={420} c={FX.red} size={22}>
          total height = (10px × 1) + (10px × 3) + (10px × 4) = 80px
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 27. repeat() ---------- */
const repeatFn: SlideDef = {
  title: "Repeat function",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Repeat function"
      lead="Used to repeat rows or column dimensions when they are recurring."
    >
      <div className="relative" style={{ height: 420 }}>
        <Lab x={560} y={40} c={FX.red} size={22} w={240} align="center">
          number of col or rows
        </Lab>
        <Lab x={940} y={40} c={FX.red} size={22} w={180} align="center">
          size value
        </Lab>
        <div className="absolute" style={{ left: 400, top: 160 }}>
          <Cap prop="grid-template-columns" value="repeat(4, 1fr)" size={42} />
        </div>
        <div className="absolute" style={{ left: 600, top: 270 }}>
          <GridBox cols={[120, 120, 120, 120]} rows={[60]} m={6} items={empty(4)} />
        </div>
      </div>
    </S>
  ),
};

/* ---------- 28-30. Column and row guidance (3 steps) ---------- */
function Testimonials({ step }: { step: number }) {
  const names = ["Amira N.", "Rob K.", "Lena S.", "Tomas B.", "Priya V.", "Omar H."];
  return (
    <div className="relative" style={{ paddingLeft: 340 }}>
      <div className="absolute" style={{ left: 0, top: 60, width: 320 }}>
        <Lab x={0} y={0} c={FX.green} size={22} w={300} align="right">
          {step === 0
            ? "3 columns set with fr units"
            : "3 columns with 6 grid items automatically creates 2 × 3 grid"}
        </Lab>
      </div>
      <Browser url="retainly.example/customers" w={900} h={500}>
        <div className="p-8">
          <div className="mx-auto text-center text-[22px] font-bold">What customers say</div>
          <div className="mt-4 flex justify-around">
            {["1fr", "1fr", "1fr"].map((t, i) => (
              <span key={i} className="mono text-[18px] font-bold" style={{ color: "#2f9e44" }}>
                ←{t}→
              </span>
            ))}
          </div>
          <div
            className="mt-2 grid"
            style={{
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "repeat(2, 130px)",
              gap: 0,
              padding: 10,
              background: "#d0bfff",
              border: `4px solid ${FX.purple}`,
            }}
          >
            {names.map((nm) => (
              <div
                key={nm}
                className="m-2 p-3"
                style={{ background: "#d3f9d8", border: "3px solid #51cf66", borderRadius: 8 }}
              >
                <div className="text-[16px] font-bold">{nm}</div>
                <Skel w="90%" h={8} style={{ marginTop: 8 }} />
                <Skel w="75%" h={8} style={{ marginTop: 6 }} />
                <Skel w="80%" h={8} style={{ marginTop: 6 }} />
              </div>
            ))}
          </div>
        </div>
      </Browser>
      <Lab x={0} y={400} c={FX.purple} size={22} w={300} align="right">
        grid container width extends full width of page
      </Lab>
      {step === 2 && (
        <Lab x={1260} y={230} c={FX.red} size={22} w={260}>
          ← height of grid container is sum of the height of the grid items
        </Lab>
      )}
    </div>
  );
}
const colRowGuide: SlideDef = {
  title: "Column and row guidance",
  steps: 3,
  render: (step, n) => {
    const leads = [
      "Columns are often set with fr units and the width of grid container is usually not set but extends width of the page.",
      "The number of rows are not usually set but are automatically defined by the number of grid items.",
      "The height of the grid container is not usually set but defined by the sum of the height of the grid items.",
    ];
    return (
      <S n={n} z={1} module={GRID} title="Column and row guidance" lead={leads[step]!}>
        <Testimonials step={step} />
      </S>
    );
  },
};

/* ---------- 31. Fernly homepage (rows/columns) ---------- */
const QROWS = [
  [
    "Care for all your plants in a few taps",
    "Capture the simplicity of daily plant care and say goodbye to guesswork.",
  ],
  [
    "Beautifully displayed and neatly organised",
    "Your entries are sorted by day, mood and topic automatically.",
  ],
  [
    "Water and track from anywhere in the world",
    "Write on the train, at home or abroad and keep every memory.",
  ],
];
function Phone({ c }: { c: string }) {
  return (
    <div
      className="mx-auto"
      style={{
        width: 70,
        height: 120,
        borderRadius: 14,
        background: "#fff",
        border: `4px solid ${c}`,
        padding: 8,
      }}
    >
      <Skel w="100%" h={8} />
      <Skel w="70%" h={8} style={{ marginTop: 6 }} />
      <Skel w="100%" h={36} c={c} style={{ marginTop: 10, opacity: 0.5 }} />
    </div>
  );
}
function FernlyGrid({ gap = 0, gaps = false }: { gap?: number; gaps?: boolean }) {
  const items: ReactNode[] = [];
  QROWS.forEach(([t, d], r) => {
    const text = (
      <div key={`t${r}`} className="flex h-full flex-col justify-center p-3 text-left">
        <div className="text-[19px] font-bold leading-tight">{t}</div>
        <div className="mt-1 text-[13px] leading-snug text-gray-600">{d}</div>
      </div>
    );
    const img = (
      <div key={`i${r}`} className="grid h-full place-items-center">
        <Phone c={["#74c0fc", "#b197fc", "#69db7c"][r]!} />
      </div>
    );
    items.push(r % 2 === 0 ? text : img, r % 2 === 0 ? img : text);
  });
  return (
    <GridBox
      cols={[400, 400]}
      rows={[150, 150, 150]}
      cg={gap}
      rg={gap}
      gaps={gaps}
      color={FX.blue}
      m={0}
      items={items.map((label) => ({
        label,
        c: "#ffffff",
        style: { color: "#212529", border: "none", background: "#fff" },
      }))}
    />
  );
}
const fernlyRows: SlideDef = {
  title: "Fernly homepage (grid)",
  steps: 1,
  render: (_s, n) => (
    <S n={n} z={1} module={GRID} title="Fernly homepage" lead="">
      <div className="relative" style={{ height: 620, paddingLeft: 420, paddingTop: 90 }}>
        <Lab x={20} y={-50} c={FX.green} size={22} w={340}>
          2 columns with 6 grid items automatically creates 3 × 2 grid
        </Lab>
        <Lab x={820} y={-50} c={FX.purple} size={22} w={320}>
          grid container width extends full width of page
        </Lab>
        <Lab x={20} y={230} c={FX.red} size={22} w={340}>
          height of grid container set by height of images
        </Lab>
        <FernlyGrid />
      </div>
    </S>
  ),
};

/* ---------- 32. Grid gap opener ---------- */
const gapOpener = opener6(
  GRID,
  "CSS Grid",
  "Grid gap",
  "grid-gap",
  ["default-grid-spacing", "gap-property", "gap-design-guidance"],
  <StretchHorizontal size={50} />,
);

/* ---------- 33. Default spacing ---------- */
const defaultSpacing: SlideDef = {
  title: "Default spacing between grid items",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Default spacing between grid items"
      lead="By default, grid items are placed next to each other with no spacing between them."
    >
      <div className="relative" style={{ height: 480, paddingLeft: 560, paddingTop: 50 }}>
        <Lab x={330} y={10} c={FX.red} size={24}>
          NO SPACING ↷
        </Lab>
        <GridBox
          cols={[150, 150, 150]}
          rows={[130, 130]}
          m={0}
          items={empty(6, FX.green)}
          style={{ marginTop: 40 }}
        />
      </div>
    </S>
  ),
};

/* ---------- 34 / 35. gap property ---------- */
const gapProp = (two: boolean): SlideDef => ({
  title: two ? "gap shorthand" : "row-gap and column-gap",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Gap property"
      lead="The gap property creates space between grid rows and columns."
    >
      <div className="relative" style={{ height: 520 }}>
        <div className="absolute" style={{ left: two ? 640 : 330, top: 10 }}>
          {two ? (
            <Cap prop="gap" value="40px" size={34} />
          ) : (
            <>
              <Cap prop="row-gap" value="20px" size={34} />
              <span style={{ marginLeft: 150 }} />
              <Cap prop="column-gap" value="40px" size={34} />
            </>
          )}
        </div>
        {two && (
          <Lab x={960} y={0} c={FX.red} size={22} w={280}>
            ← value for row &amp; column gap
          </Lab>
        )}
        <div className="absolute" style={{ left: 560, top: 130 }}>
          <GridBox
            cols={[120, 120, 120]}
            rows={[110, 110]}
            cg={40}
            rg={two ? 40 : 20}
            gaps
            m={0}
            color={FX.blue}
            items={empty(6, FX.blue)}
          />
          {[0, 1].map((i) => (
            <Lab key={i} x={120 + i * 160} y={-40} c={FX.orange} size={20}>
              40px
            </Lab>
          ))}
          <Lab x={-90} y={two ? 100 : 105} c={FX.red} size={20}>
            {two ? "40px" : "20px"}
          </Lab>
        </div>
      </div>
    </S>
  ),
});

/* ---------- 36 / 37. gap guidance ---------- */
function Feat({ t, c }: { t: string; c: string }) {
  return (
    <div className="p-3 text-left" style={{ color: "#212529" }}>
      <div className="mb-2 h-7 w-7 rounded-full" style={{ background: c }} />
      <div className="text-[16px] font-bold leading-tight">{t}</div>
      <Skel w="90%" h={7} style={{ marginTop: 8 }} />
      <Skel w="70%" h={7} style={{ marginTop: 5 }} />
    </div>
  );
}
const gapGuide1: SlideDef = {
  title: "Gap guidance (sections)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Gap guidance"
      lead="Commonly used to space grid items in major sections."
    >
      <div className="relative flex justify-center" style={{ height: 500 }}>
        <Browser url="demoly.example" w={900} h={500}>
          <div className="p-6">
            <GridBox
              cols={[400, 400]}
              rows={[130, 130]}
              cg={30}
              rg={50}
              gaps
              m={0}
              color={FX.blue}
              items={[
                {
                  label: <Feat t="Enhance your product demos with generative AI" c="#74c0fc" />,
                  c: "#ffffff",
                },
                { label: <Feat t="Record once, share everywhere" c="#b197fc" />, c: "#ffffff" },

                {
                  label: <Feat t="Share everywhere to drive adoption" c="#69db7c" />,
                  c: "#ffffff",
                },
                { label: <Feat t="Analytics for every viewer" c="#ffa94d" />, c: "#ffffff" },
              ].map((x) => (x ? { ...x, style: { border: "none", background: "#fff" } } : null))}
            />
          </div>
        </Browser>
      </div>
    </S>
  ),
};
const gapGuide2: SlideDef = {
  title: "Gap guidance (cards)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Gap guidance"
      lead="Commonly used for spacing in card layouts such as testimonials and features."
    >
      <div className="relative flex justify-center" style={{ height: 500 }}>
        <Browser url="demoly.example/features" w={900} h={500}>
          <div className="p-6 text-center">
            <div className="text-[26px] font-bold">Scale how your team demonstrates products</div>
            <div className="mt-4 flex justify-center">
              <GridBox
                cols={[230, 230, 230]}
                rows={[110, 110]}
                cg={20}
                rg={36}
                gaps
                m={0}
                color={FX.blue}
                items={[
                  "Branding & showcases",
                  "Advanced analytics",
                  "Team workspaces",
                  "Blur & annotations",
                  "Auto-translation",
                  "AI voiceovers",
                ].map((t, i) => ({
                  label: <Feat t={t} c={["#74c0fc", "#b197fc", "#69db7c"][i % 3]!} />,
                  c: "#ffffff",
                  style: { border: "none", background: "#fff" },
                }))}
              />
            </div>
          </div>
        </Browser>
      </div>
    </S>
  ),
};

/* ---------- 38. Fernly homepage (gap) ---------- */
const fernlyGap: SlideDef = {
  title: "Fernly homepage (gap)",
  steps: 1,
  render: (_s, n) => (
    <S n={n} z={1} module={GRID} title="Fernly homepage" lead="">
      <div className="relative" style={{ height: 620, paddingLeft: 480, paddingTop: 60 }}>
        <Lab x={760} y={0} c={FX.orange} size={22}>
          ↓ column gap
        </Lab>
        <Lab x={150} y={250} c={FX.red} size={22} w={200}>
          row gap ↘
        </Lab>
        <FernlyGrid gap={36} gaps />
      </div>
    </S>
  ),
};

export const BATCH9_B: SlideDef[] = [
  colsOpener,
  singleCol,
  templateCols,
  templateRows,
  frUnit,
  frRowsSet,
  frRowsAuto,
  repeatFn,
  colRowGuide,
  fernlyRows,
  gapOpener,
  defaultSpacing,
  gapProp(false),
  gapProp(true),
  gapGuide1,
  gapGuide2,
  fernlyGap,
];

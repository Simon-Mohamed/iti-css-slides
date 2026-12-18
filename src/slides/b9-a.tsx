import { LayoutGrid } from "lucide-react";
import type { SlideDef } from "./kit";
import { Browser, Btn, Cap, Dbl, FX, Lab } from "./kit5";
import { GRID, GridBox, hl, opener6, S6 as S, Skel, Tile, WrapBox } from "./kit6";

const FLEX = "flexbox";

/** Dashed "values" panel from the source. */
function Values({ vals, w = 520, def: d }: { vals: string[]; w?: number; def?: string }) {
  return (
    <div
      className="mono relative text-center"
      style={{ width: w, border: `3px dashed ${FX.gray}`, padding: "30px 20px 22px" }}
    >
      <span
        className="absolute left-1/2 -translate-x-1/2 bg-[#1b1b1f] px-3 text-[22px] font-bold"
        style={{ top: -18, color: FX.gray }}
      >
        VALUES
      </span>
      <div className="flex justify-center gap-8 text-[30px] font-bold" style={{ color: FX.green }}>
        {vals.map((v) => (
          <span key={v} style={v === d ? { textDecoration: "underline" } : undefined}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 1. Shrinking behavior ---------- */
const shrinking: SlideDef = {
  title: "Shrinking behavior",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={FLEX}
      title="Shrinking behavior"
      lead="If flex items are larger than their container, by default they will shrink to fit inside."
    >
      <div
        className="relative flex gap-16"
        style={{ height: 500, paddingLeft: 70, paddingTop: 70 }}
      >
        {[
          { v: "1", note: "default value", ov: false, lab: "250px" },
          { v: "0", note: "removes shrinking behavior", ov: true, lab: "300px" },
        ].map((d) => (
          <div key={d.v} className="relative" style={{ width: 640 }}>
            <Cap prop="flex-shrink" value={d.v} size={28} />
            <Lab x={0} y={40} c={FX.red} size={22}>
              ↑ {d.note}
            </Lab>
            <div className="relative" style={{ marginTop: 110 }}>
              <Dbl x={0} y={-22} len={156} c={FX.green} />
              <Lab x={50} y={-62} c={FX.green} size={22}>
                {d.lab}
              </Lab>
              <WrapBox
                w={520}
                h={130}
                wrap="nowrap"
                gap={0}
                pad={0}
                n={4}
                iw={156}
                ih={60}
                shrink={d.ov ? 0 : 1}
                style={{ alignItems: "flex-start", overflow: "visible" }}
              />
              <Dbl x={0} y={170} len={520} c={FX.purple} />
              <Lab x={215} y={190} c={FX.purple} size={22}>
                1000px
              </Lab>
            </div>
          </div>
        ))}
      </div>
    </S>
  ),
};

/* ---------- 2. Flex-wrap ---------- */
const wrapProp: SlideDef = {
  title: "Flex-wrap",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={FLEX}
      title="Flex-wrap"
      lead="Pushes flex items onto multiple lines instead of being forced to fit on a single line when they exceed the container."
    >
      <div className="relative" style={{ height: 520 }}>
        <div className="absolute" style={{ left: 640, top: 150 }}>
          <Cap prop="flex-wrap" value="wrap" size={46} />
        </div>
        <Lab x={420} y={50} c={FX.red} size={26}>
          PROPERTY ↘
        </Lab>
        <Lab x={1100} y={50} c={FX.red} size={26}>
          ↙ VALUE
        </Lab>
        <Lab x={400} y={250} c={FX.red} size={24} w={260}>
          set on the flex-container ↗
        </Lab>
        <div className="absolute" style={{ left: 600, top: 340 }}>
          <Values vals={["nowrap", "wrap", "wrap-reverse"]} def="nowrap" w={640} />
        </div>
        <Lab x={400} y={330} c={FX.red} size={24}>
          default value ↘
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 3. Flex-wrap: block container vs container with a set height ---------- */
const wrapBehaviour: SlideDef = {
  title: "Flex-wrap behavior",
  steps: 1,
  render: (_s, n) => (
    <S n={n} module={FLEX} title="Flex-wrap" lead="">
      <div
        className="relative flex gap-10"
        style={{ height: 560, paddingLeft: 130, marginTop: -30 }}
      >
        <div className="relative">
          <div className="mono mb-10 text-[30px] font-bold" style={{ color: FX.purple }}>
            General block container
          </div>
          <WrapBox w={520} n={4} iw={150} ih={44} />
          <Lab x={-190} y={150} c={FX.red} size={22} w={170}>
            container expands ↕
          </Lab>
          <Lab x={0} y={200} c={FX.gray} size={20}>
            height comes from the content
          </Lab>
        </div>
        <div className="relative" style={{ marginLeft: 20 }}>
          <div className="mono mb-10 text-[30px] font-bold" style={{ color: FX.purple }}>
            Container with a set height
          </div>
          <WrapBox w={520} h={280} n={4} iw={150} ih={44} />
          <Lab x={540} y={130} c={FX.red} size={22} w={170}>
            ↔ rows divide equally
          </Lab>
          <Lab x={0} y={330} c={FX.gray} size={20}>
            height: 280px (leftover space is shared)
          </Lab>
        </div>
      </div>
    </S>
  ),
};

/* ---------- 4. Align-content ---------- */
const alignContent: SlideDef = {
  title: "Align-content",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={FLEX}
      title="Align-content"
      lead="Controls the alignment of flex items along the cross-axis when there are multiple rows of flex items."
    >
      <div className="relative" style={{ height: 540 }}>
        <Lab x={1010} y={130} c={FX.red} size={24} w={260}>
          ← do not confuse with align-items
        </Lab>
        <div className="absolute" style={{ left: 560, top: 30 }}>
          <Cap prop="align-content" value="flex-start" size={42} />
        </div>
        <Lab x={420} y={0} c={FX.red} size={22}>
          PROPERTY ↘
        </Lab>
        <Lab x={1010} y={0} c={FX.red} size={22}>
          ↙ VALUE
        </Lab>
        <Lab x={170} y={170} c={FX.red} size={22} w={300}>
          set on the flex-container ↘
        </Lab>
        <Lab x={20} y={310} c={FX.orange} size={22} w={220}>
          alignment of flex items on the cross-axis
        </Lab>
        <div className="absolute" style={{ left: 520, top: 170 }}>
          <WrapBox w={460} h={290} n={5} iw={120} ih={46} ac="flex-start" axes />
        </div>
      </div>
    </S>
  ),
};

/* ---------- 5. Align-content values ---------- */
const alignValues: SlideDef = {
  title: "Align-content values",
  steps: 1,
  render: (_s, n) => {
    const v = ["stretch", "center", "flex-start", "space-between", "flex-end", "space-around"];
    return (
      <S n={n} module={FLEX} title="Align-content values" lead="">
        <div
          className="grid grid-cols-2 gap-x-24 gap-y-3"
          style={{ width: 1300, margin: "-20px auto 0" }}
        >
          {v.map((x) => (
            <div key={x}>
              <div className="mono mb-1 text-[22px] font-bold">
                <span style={{ color: FX.blue }}>align-content: </span>
                <span style={{ color: FX.green }}>{x};</span>
                {x === "stretch" && (
                  <span style={{ color: FX.red, marginLeft: 14 }}>← default value</span>
                )}
              </div>
              <WrapBox w={560} h={120} n={4} iw={150} ih={26} gap={6} pad={4} ac={x} axes />
            </div>
          ))}
        </div>
      </S>
    );
  },
};

/* ---------- 6. Flex-wrap guidance ---------- */
const LOGOS = ["Northwind", "Brightly", "Orbit", "Fableco", "Stackly", "Lumen"];
function LogoSite({ w, wrap }: { w: number; wrap: boolean }) {
  return (
    <Browser url="fairpoint.example" w={w} h={440}>
      <div className="px-8 pt-8 text-center">
        <div className="flex justify-center gap-10">
          {[
            ["$1B+", "trading volume"],
            ["900,000+", "orders executed"],
            ["3M+", "backtests run"],
          ].map(([a, b]) => (
            <div key={a}>
              <div className="text-[24px] font-bold">{a}</div>
              <div className="text-[14px] text-gray-500">{b}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 text-[13px] text-gray-400">Featured in</div>
        <div
          className="mx-auto mt-2 flex flex-wrap justify-center gap-x-6 gap-y-3 p-3"
          style={{ ...hl(), width: wrap ? 360 : 560, maxWidth: "100%" }}
        >
          {LOGOS.slice(0, wrap ? 6 : 6).map((l) => (
            <span key={l} className="text-[20px] font-bold" style={{ color: "#495057" }}>
              {l}
            </span>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <Skel w={180} h={14} />
        </div>
      </div>
    </Browser>
  );
}
const wrapGuidance: SlideDef = {
  title: "Flex-wrap guidance",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={FLEX}
      title="Flex-wrap guidance"
      lead="Wrapping is useful for simple linear layouts when elements need to wrap onto multiple lines."
    >
      <div className="relative flex items-start justify-center gap-16" style={{ marginTop: 20 }}>
        <Lab x={640} y={470} c={FX.red} size={24}>
          ↑ not often required
        </Lab>
        <LogoSite w={700} wrap={false} />
        <LogoSite w={520} wrap />
      </div>
    </S>
  ),
};

/* ---------- 7-8. CSS Grid openers ---------- */
const gridModule = opener6(
  GRID,
  "CSS Grid",
  "CSS Grid",
  "css-grid",
  ["intro-to-css-grid", "grid-columns-and-rows", "grid-gap", "grid-alignment", "grid-items"],
  <LayoutGrid size={50} />,
);
const gridIntroOpener = opener6(
  GRID,
  "CSS Grid",
  "Introduction to CSS Grid",
  "intro-to-css-grid",
  ["what-is-css-grid", "grid-terminology", "grid-design-guidance", "grid-vs-flexbox"],
  <LayoutGrid size={50} />,
);

/* ---------- 9. What is CSS Grid? ---------- */
const whatIsGrid: SlideDef = {
  title: "What is CSS Grid?",
  steps: 1,
  render: (_s, n) => (
    <S
      z={1}
      n={n}
      module={GRID}
      title="What is CSS Grid?"
      lead="CSS Grid is a two-dimensional layout model, making it simple to arrange items in rows and columns."
    >
      <div className="relative" style={{ height: 540, paddingLeft: 260 }}>
        <Lab x={80} y={230} c={FX.red} size={26}>
          CSS GRID ↷
        </Lab>
        <Browser url="plumline.example/features" w={1160} h={540}>
          <div
            className="grid h-full"
            style={{
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "minmax(0,1fr) minmax(0,1fr)",
              gap: 0,
            }}
          >
            {[
              ["#fff9db", "Visualize your schedule", 3],
              ["#f1f3f5", "See every project at a glance", 0],
              ["#e6fcf5", "Forecast your income", 4],
              ["#f8f0fc", "Track what is overdue", 2],
            ].map(([bg, t, k], i) => (
              <div
                key={i}
                className="p-7"
                style={{ background: bg as string, ...hl(), boxSizing: "border-box" }}
              >
                <div className="text-[26px] font-bold">{t as string}</div>
                <Skel w="80%" h={10} style={{ marginTop: 14 }} />
                <Skel w="60%" h={10} style={{ marginTop: 8 }} />
                <div className="mt-6 flex items-end gap-3" style={{ height: 90 }}>
                  {Array.from({ length: (k as number) + 3 }).map((_, j) => (
                    <div
                      key={j}
                      style={{
                        width: 34,
                        height: 30 + ((j * 37 + i * 23) % 90),
                        background: ["#4c6ef5", "#51cf66", "#ff922b", "#9775fa"][(j + i) % 4],
                        borderRadius: 4,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Browser>
      </div>
    </S>
  ),
};

/* ---------- 10. Terminology: components ---------- */
const GC = [70, 70, 70, 70];
const termComponents: SlideDef = {
  title: "CSS Grid terminology",
  steps: 1,
  render: (_s, n) => (
    <S n={n} module={GRID} title="CSS Grid terminology" lead="CSS Grid has two main components.">
      <div className="relative" style={{ height: 500, paddingLeft: 520, paddingTop: 40 }}>
        <GridBox
          cols={[110, 110, 110, 110]}
          rows={[110, 110]}
          cg={30}
          rg={30}
          pad={30}
          m={0}
          items={Array.from({ length: 8 }, () => ({}))}
        />
        <Lab x={820} y={-62} c={FX.purple} size={26} w={300}>
          grid container (parent)
        </Lab>
        <Lab x={300} y={150} c={FX.green} size={26} w={210} align="right">
          grid items (children)
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 11. Two axes ---------- */
const termAxes: SlideDef = {
  title: "CSS Grid axes",
  steps: 1,
  render: (_s, n) => (
    <S n={n} module={GRID} title="CSS Grid terminology" lead="CSS Grid has two axes.">
      <div className="relative" style={{ height: 520, paddingLeft: 600, paddingTop: 40 }}>
        <Lab x={1040} y={-30} c={FX.red} size={24} w={330}>
          ← can't change the direction of the axis
        </Lab>
        <GridBox
          cols={[110, 110, 110, 110]}
          rows={[110, 110]}
          cg={30}
          rg={30}
          pad={30}
          m={0}
          axes
          items={Array.from({ length: 8 }, () => ({}))}
        />
      </div>
    </S>
  ),
};

/* ---------- 12. Grid lines and cells ---------- */
const termLines: SlideDef = {
  title: "Grid lines and cells",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="CSS Grid terminology"
      lead="The grid is divided into grid cells by grid lines."
    >
      <div className="relative" style={{ height: 580, paddingLeft: 520, paddingTop: 54 }}>
        <GridBox
          cols={[150, 150, 150, 150]}
          rows={[150, 150]}
          lines
          negs
          axes
          cells
          m={22}
          items={Array.from({ length: 8 }, () => ({}))}
        />
        <Lab x={1180} y={-40} c={FX.red} size={24}>
          grid lines
        </Lab>
        <Lab x={1210} y={200} c={FX.blue} size={24}>
          ← grid cell
        </Lab>
        <Lab x={50} y={440} c={FX.blue} size={22} w={340} align="right">
          grid cells can have no grid items
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 13. Grid tracks ---------- */
const termTracks: SlideDef = {
  title: "Grid tracks",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="CSS Grid terminology"
      lead="Grid lines define grid tracks (rows & columns)."
    >
      <div className="relative" style={{ height: 560, paddingLeft: 640, paddingTop: 100 }}>
        <GridBox
          cols={[150, 150, 150, 150]}
          rows={[150, 150]}
          axes
          cells
          m={26}
          color={FX.purple}
          items={Array.from({ length: 8 }, () => ({ c: FX.orange }))}
        />
        <Lab x={760} y={20} c={FX.purple} size={26}>
          grid columns
        </Lab>
        {[0, 1, 2, 3].map((i) => (
          <i
            key={i}
            className="absolute"
            style={{
              left: 640 + i * 150 + 6,
              top: 82,
              width: 138,
              height: 12,
              border: `3px solid ${FX.purple}`,
              borderBottom: "none",
            }}
          />
        ))}
        <i
          className="absolute"
          style={{
            left: 1260,
            top: 100,
            width: 14,
            height: 150,
            border: `3px solid ${FX.yellow}`,
            borderLeft: "none",
          }}
        />
        <Lab x={1290} y={160} c={FX.yellow} size={26}>
          grid row
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 14. Gaps ---------- */
const termGaps: SlideDef = {
  title: "Grid gaps",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="CSS Grid terminology"
      lead="Grid rows and columns can have spacing between them."
    >
      <div className="relative" style={{ height: 580, paddingLeft: 460, paddingTop: 54 }}>
        <GridBox
          cols={[130, 130, 130, 130]}
          rows={[130, 130]}
          cg={34}
          rg={34}
          gaps
          lines
          axes
          m={0}
          items={Array.from({ length: 8 }, () => ({}))}
        />
        <Lab x={1150} y={160} c={FX.red} size={24} w={220}>
          ← horizontal gap
        </Lab>
        <Lab x={760} y={500} c={FX.orange} size={24}>
          ↑ vertical gap
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 15. display: grid ---------- */
const displayGrid: SlideDef = {
  title: "display: grid",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Display grid"
      lead="The display property on a container element will activate Grid layout features on children elements."
    >
      <div className="relative" style={{ height: 500 }}>
        <Lab x={480} y={20} c={FX.red} size={24} w={340} align="center">
          declared on grid container (parent)
        </Lab>
        <div className="absolute" style={{ left: 560, top: 140 }}>
          <Cap prop="display" value="grid" size={56} />
        </div>
        <div className="absolute" style={{ left: 480, top: 290 }}>
          <Values vals={["block", "inline", "inline-block", "flex", "grid"]} w={860} />
        </div>
      </div>
    </S>
  ),
};

/* ---------- 16-18. Guidance (fictional site mocks) ---------- */
const guide1: SlideDef = {
  title: "CSS Grid guidance 1",
  steps: 1,
  render: (_s, n) => (
    <S
      z={1}
      n={n}
      module={GRID}
      title="CSS Grid guidance"
      lead="CSS Grid can be used for complex two-dimensional layouts."
    >
      <div className="relative" style={{ paddingLeft: 280, height: 560 }}>
        <Lab x={20} y={60} c={FX.red} size={24} w={230}>
          text spanning grid cells ↘
        </Lab>
        <Lab x={1400} y={250} c={FX.red} size={24} w={230}>
          ← images spanning cells
        </Lab>
        <Browser url="moodboard.example" w={1100} h={560}>
          <div className="relative h-full p-6">
            <div className="flex items-center justify-between">
              <Skel w={90} h={14} />
              <div className="flex gap-4">
                <Skel w={60} h={10} />
                <Skel w={60} h={10} />
                <Skel w={60} h={10} />
              </div>
            </div>
            <div
              className="mt-6 grid gap-0"
              style={{
                gridTemplateColumns: "repeat(5, 1fr)",
                gridTemplateRows: "70px 70px 120px 120px",
              }}
            >
              <div style={{ gridColumn: "1 / 4", gridRow: "1 / 3", ...hl() }} className="p-4">
                <div className="text-[34px] font-bold leading-tight">
                  Manage your creative assets and process in one place.
                </div>
                <div className="mt-3">
                  <Btn>Get started</Btn>
                </div>
              </div>
              {[
                ["#ffd8a8", "1 / 3"],
                ["#b2f2bb", "1 / 2"],
              ].map(([c, r], i) => (
                <Tile
                  key={i}
                  c={c as string}
                  style={{ gridColumn: i === 0 ? "4" : "5", gridRow: r as string, ...hl() }}
                />
              ))}
              {[
                "#ffc9c9",
                "#a5d8ff",
                "#d0bfff",
                "#c3fae8",
                "#ffec99",
                "#ffd8a8",
                "#b2f2bb",
                "#eebefa",
              ].map((c, i) => (
                <Tile key={i} c={c} style={{ ...hl(), gridRow: i < 4 ? "3" : "4" }} />
              ))}
            </div>
          </div>
        </Browser>
      </div>
    </S>
  ),
};

const guide2: SlideDef = {
  title: "CSS Grid guidance 2",
  steps: 1,
  render: (_s, n) => (
    <S
      z={1}
      n={n}
      module={GRID}
      title="CSS Grid guidance"
      lead="Grid is also commonly used for major sections."
    >
      <div className="relative flex justify-center" style={{ height: 560 }}>
        <Browser url="clearcast.example" w={1100} h={560}>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-bold">Clearcast</span>
              <div className="flex gap-4">
                <Skel w={60} h={10} />
                <Skel w={60} h={10} />
                <Btn>Login</Btn>
              </div>
            </div>
            <div
              className="mt-5 grid"
              style={{ gridTemplateColumns: "1fr 1fr", gridTemplateRows: "185px 185px" }}
            >
              <div style={hl()} className="grid place-items-center">
                <div
                  className="grid place-items-center rounded-full text-[26px] font-bold"
                  style={{ width: 150, height: 150, background: "#d0ebff", color: "#1c7ed6" }}
                >
                  20+
                </div>
              </div>
              <div style={hl()} className="p-6">
                <div className="text-[28px] font-bold leading-tight">
                  Remove filler words in 20+ languages
                </div>
                <Skel w="90%" h={10} style={{ marginTop: 14 }} />
                <Skel w="70%" h={10} style={{ marginTop: 8 }} />
              </div>
              <div style={hl()} className="p-6">
                <div className="text-[28px] font-bold leading-tight">
                  Automatic audio enhancement
                </div>
                <Skel w="90%" h={10} style={{ marginTop: 14 }} />
                <Skel w="70%" h={10} style={{ marginTop: 8 }} />
              </div>
              <div style={hl()} className="flex items-center justify-center gap-1">
                {Array.from({ length: 28 }).map((_, i) => (
                  <i
                    key={i}
                    style={{
                      width: 6,
                      height: 14 + ((i * 41) % 90),
                      background: "#7048e8",
                      borderRadius: 3,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Browser>
      </div>
    </S>
  ),
};

const Step123 = ({ t, k }: { t: string; k: number }) => (
  <div
    style={hl()}
    className="flex flex-col items-center justify-center gap-4 p-4 text-center text-[22px] font-bold"
  >
    <span
      className="grid place-items-center rounded-2xl text-[40px]"
      style={{ width: 90, height: 90, background: ["#dbe4ff", "#e5dbff", "#d3f9d8"][k] }}
    >
      {["⬆", "⚙", "⬇"][k]}
    </span>
    {t}
  </div>
);
const guide3: SlideDef = {
  title: "CSS Grid guidance 3",
  steps: 1,
  render: (_s, n) => (
    <S
      z={1}
      n={n}
      module={GRID}
      title="CSS Grid guidance"
      lead="Grid is also commonly used for UI elements with consistent spacing in a one-dimensional row or column."
    >
      <div className="relative flex justify-center" style={{ height: 540 }}>
        <Lab x={1420} y={-96} c={FX.red} size={24} w={200}>
          ← could also use flexbox
        </Lab>
        <Browser url="clearcast.example" w={1100} h={540}>
          <div className="p-6 text-center">
            <div className="text-[34px] font-bold">Easy as 1-2-3</div>
            <div
              className="mt-6 grid"
              style={{ gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "320px", gap: 26 }}
            >
              <Step123 k={0} t="Upload your audio file(s)" />
              <Step123 k={1} t="The AI does the cleaning" />
              <Step123 k={2} t="Download or export the results" />
            </div>
          </div>
        </Browser>
      </div>
    </S>
  ),
};

/* ---------- 19. Grid vs Flexbox ---------- */
const vsList = (items: string[], c: string) => (
  <div className="mono mt-4 flex flex-col gap-3 text-[28px] font-bold" style={{ color: c }}>
    {items.map((i) => (
      <span key={i}>{i}</span>
    ))}
  </div>
);
const gridVsFlex: SlideDef = {
  title: "CSS Grid vs. Flexbox",
  steps: 1,
  render: (_s, n) => (
    <S n={n} module={GRID} title="CSS Grid vs. Flexbox" lead="">
      <div className="relative flex justify-center gap-48" style={{ height: 560, marginTop: -10 }}>
        {[
          {
            ui: "smaller UI",
            name: "FLEXBOX",
            code: "flex",
            dim: "One-dimensional (row or column)",
            c: FX.purple,
            list: [
              "navigation bars",
              "footers",
              "components (buttons, callouts inside cards)",
              "hero sections",
              "forms",
            ],
          },
          {
            ui: "larger UI",
            name: "GRID",
            code: "grid",
            dim: "Two-dimensional (row and column)",
            c: FX.purple,
            list: ["complex 2D layouts", "features", "cards"],
          },
        ].map((d) => (
          <div key={d.name} className="text-center" style={{ width: 560 }}>
            <div className="mono text-[24px] font-bold" style={{ color: FX.red }}>
              {d.ui} ↓
            </div>
            <div className="text-[56px] font-bold" style={{ color: d.c }}>
              {d.name}
            </div>
            <Cap prop="display" value={d.code} size={30} />
            <div className="mono mt-8 text-[26px] font-bold" style={{ color: FX.gray }}>
              {d.dim}
            </div>
            <div className="flex flex-col items-center">{vsList(d.list, FX.purple)}</div>
          </div>
        ))}
      </div>
    </S>
  ),
};

export const BATCH9_A: SlideDef[] = [
  shrinking,
  wrapProp,
  wrapBehaviour,
  alignContent,
  alignValues,
  wrapGuidance,
  gridModule,
  gridIntroOpener,
  whatIsGrid,
  termComponents,
  termAxes,
  termLines,
  termTracks,
  termGaps,
  displayGrid,
  guide1,
  guide2,
  guide3,
  gridVsFlex,
];

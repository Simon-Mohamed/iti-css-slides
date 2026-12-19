import { AlignCenterHorizontal, LayoutPanelLeft } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { SlideDef } from "./kit";
import { Browser, Cap, cont, FX, itm, Lab } from "./kit5";
import { GRID, GridBox, hl, opener6, S6 as S, Skel } from "./kit6";

const empty = (n: number, c?: string) => Array.from({ length: n }, () => (c ? { c } : {}));

const alignOpener = opener6(
  GRID,
  "CSS Grid",
  "Grid alignment",
  "grid-alignment",
  ["justify-content", "align-content", "items-vs-content"],
  <AlignCenterHorizontal size={50} />,
);

/* ---------- 40. Grid alignment ---------- */
const alignIntro: SlideDef = {
  title: "Grid alignment",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Grid alignment"
      lead="Entire grid tracks can be aligned and distributed when there is extra space in the grid container."
    >
      <div className="relative" style={{ height: 520, paddingLeft: 520, paddingTop: 40 }}>
        <div className="relative" style={{ width: 560, height: 400 }}>
          <div className="absolute inset-0" style={cont()} />
          <div className="absolute" style={{ left: 0, top: 0 }}>
            <GridBox
              cols={[100, 100, 100]}
              rows={[70, 70]}
              m={0}
              color={FX.orange}
              items={empty(6, FX.orange)}
              style={{ width: 300, height: 140 }}
              cells
            />
          </div>
          <Lab x={80} y={-34} c={FX.orange} size={22}>
            COLUMNS
          </Lab>
          <Lab x={-110} y={50} c={FX.orange} size={22}>
            ROWS
          </Lab>
          <Lab x={340} y={50} c={FX.green} size={22}>
            ← SPACE
          </Lab>
          <Lab x={110} y={200} c={FX.green} size={22}>
            ↑ SPACE
          </Lab>
        </div>
      </div>
    </S>
  ),
};

/* helper: container with real justify-content / align-content */
function TrackBox({
  w,
  h,
  jc,
  ac,
  cols = 3,
  rows = 1,
  cw = 44,
  rh = 44,
  axes = false,
  gap = 0,
  cellColor = FX.orange,
}: {
  w: number;
  h: number;
  jc?: string;
  ac?: string;
  cols?: number;
  rows?: number;
  cw?: number;
  rh?: number;
  axes?: boolean;
  gap?: number;
  cellColor?: string;
}) {
  const st: CSSProperties = {
    ...cont(),
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cw}px)`,
    gridTemplateRows: `repeat(${rows}, ${rh}px)`,
    gap,
    width: w,
    height: h,
    boxSizing: "border-box",
    ...(jc ? { justifyContent: jc } : {}),
    ...(ac ? { alignContent: ac } : {}),
  };
  return (
    <div className="relative" style={{ width: w, height: h }}>
      <div style={st}>
        {Array.from({ length: cols * rows }).map((_, i) => (
          <div key={i} style={{ ...itm(cellColor), boxSizing: "border-box", margin: 0 }} />
        ))}
      </div>
      {axes && (
        <>
          <i
            className="absolute"
            style={{ left: 0, bottom: -28, width: w, borderTop: `3px solid ${FX.orange}` }}
          />
          <Lab x={w - 120} y={h + 2} c={FX.orange} size={20}>
            row axis
          </Lab>
        </>
      )}
    </div>
  );
}

/* ---------- 41. justify-content ---------- */
const justifyContent: SlideDef = {
  title: "justify-content",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Justify content"
      lead="Aligns entire grid columns along the row axis."
    >
      <div className="relative" style={{ height: 520 }}>
        <Lab x={1010} y={-84} c={FX.red} size={22}>
          ← same as flexbox
        </Lab>
        <div className="absolute" style={{ left: 480, top: 0 }}>
          <Cap prop="justify-content" value="space-evenly" size={38} />
        </div>
        <div className="absolute" style={{ left: 420, top: 100 }}>
          <TrackBox w={760} h={300} jc="space-evenly" cols={3} rows={2} cw={110} rh={100} axes />
        </div>
      </div>
    </S>
  ),
};

/* ---------- 42 / 44. values ---------- */
const VALS = ["start", "end", "center", "space-between", "space-around", "space-evenly"];
const valuesSlide = (prop: "justify-content" | "align-content", title: string): SlideDef => ({
  title,
  steps: 1,
  render: (_s, n) => (
    <S n={n} module={GRID} title={title} lead="">
      <div
        className="grid grid-cols-2 gap-x-24 gap-y-3"
        style={{ width: 1160, margin: "-26px auto 0" }}
      >
        {VALS.map((v) => (
          <div key={v}>
            <div className="mono mb-1 text-[22px] font-bold">
              <span style={{ color: FX.blue }}>{prop}: </span>
              <span style={{ color: FX.green }}>{v};</span>
              {v === "start" && <span style={{ color: FX.red, marginLeft: 14 }}>← default</span>}
            </div>
            <TrackBox
              w={540}
              h={prop === "justify-content" ? 96 : 150}
              {...(prop === "justify-content" ? { jc: v } : { ac: v })}
              cols={prop === "justify-content" ? 3 : 2}
              rows={prop === "justify-content" ? 1 : 2}
              cw={prop === "justify-content" ? 60 : 110}
              rh={prop === "justify-content" ? 50 : 34}
            />
          </div>
        ))}
      </div>
    </S>
  ),
});

/* ---------- 43. align-content ---------- */
const alignContent: SlideDef = {
  title: "align-content",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Align content"
      lead="Aligns entire grid rows along the column axis."
    >
      <div className="relative" style={{ height: 540 }}>
        <Lab x={1010} y={-84} c={FX.red} size={22}>
          ← same as flexbox
        </Lab>
        <div className="absolute" style={{ left: 620, top: 0 }}>
          <Cap prop="align-content" value="center" size={38} />
        </div>
        <Lab x={290} y={300} c={FX.red} size={22}>
          column axis
        </Lab>
        <i
          className="absolute"
          style={{ left: 480, top: 100, height: 330, borderLeft: `3px solid ${FX.red}` }}
        />
        <div className="absolute" style={{ left: 540, top: 100 }}>
          <TrackBox w={540} h={330} ac="center" cols={1} rows={2} cw={340} rh={90} />
        </div>
      </div>
    </S>
  ),
};

/* ---------- 45. Items vs content ---------- */
function Half({
  head,
  sub,
  lines,
  vals,
  cap,
  children,
}: {
  head: [string, string];
  sub: string;
  lines: [string, string];
  vals: [string[], string[]];
  cap: [string, string];
  children: ReactNode;
}) {
  return (
    <div className="text-center" style={{ width: 760 }}>
      <div className="flex justify-around text-[36px] font-bold" style={{ color: FX.purple }}>
        <span>{head[0]}</span>
        <span>{head[1]}</span>
      </div>
      <div className="mono mt-2 text-[22px] font-bold leading-snug" style={{ color: FX.orange }}>
        {sub}
      </div>
      <div className="mt-4 flex justify-around text-[22px] font-bold" style={{ color: FX.gray }}>
        <span>ROW AXIS</span>
        <span>COLUMN</span>
      </div>
      <div className="mono mt-3 flex justify-around text-[20px] font-bold">
        {[0, 1].map((i) => (
          <div key={i}>
            <div style={{ color: FX.blue }}>{lines[i]}</div>
            <div
              className="mt-2 flex flex-wrap justify-center gap-x-4"
              style={{ color: FX.green, maxWidth: 320 }}
            >
              {vals[i]!.map((v) => (
                <span key={v}>{v}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-center">{children}</div>
      <div className="mono mt-3 text-[20px] font-bold leading-snug">
        <div style={{ color: FX.green }}>
          <span style={{ color: FX.blue }}>{cap[0].split(":")[0]}: </span>
          {cap[0].split(": ")[1]}
        </div>
        <div style={{ color: FX.green }}>
          <span style={{ color: FX.blue }}>{cap[1].split(":")[0]}: </span>
          {cap[1].split(": ")[1]}
        </div>
      </div>
    </div>
  );
}
const itemsVsContent: SlideDef = {
  title: "Items vs. content",
  steps: 1,
  render: (_s, n) => (
    <S n={n} z={1.08} module={GRID} title="Items vs. content" lead="">
      <div className="relative flex justify-center gap-16" style={{ height: 640, marginTop: -20 }}>
        <Lab x={220} y={-40} c={FX.red} size={22}>
          more common ↓
        </Lab>
        <Lab x={1100} y={-40} c={FX.purple} size={22}>
          flexbox ↓
        </Lab>
        <Half
          head={["justify-items", "align-items"]}
          sub="Aligns grid items when grid cells have extra space"
          lines={["justify-items", "align-items"]}
          vals={[["start", "end", "center"], ["stretch"]]}
          cap={["justify-items: center;", "align-items: end;"]}
        >
          <GridBox
            cols={[100, 100, 100]}
            rows={[70, 70]}
            cells
            m={0}
            items={Array.from({ length: 6 }, () => ({
              c: FX.green,
              style: { width: 34, height: 34, alignSelf: "end", justifySelf: "center" },
            }))}
          />
        </Half>
        <i style={{ width: 4, background: FX.red, alignSelf: "stretch" }} />
        <Half
          head={["justify-content", "align-content"]}
          sub="Aligns grid tracks when the grid itself has extra space"
          lines={["justify-content", "align-content"]}
          vals={[["start", "end", "center", "space-around", "space-evenly", "space-between"], []]}
          cap={["justify-content: center;", "align-content: end;"]}
        >
          <TrackBox w={300} h={150} jc="center" ac="end" cols={2} rows={2} cw={60} rh={30} />
        </Half>
      </div>
    </S>
  ),
};

/* ---------- 46. Grid items opener ---------- */
const itemsOpener = opener6(
  GRID,
  "CSS Grid",
  "Grid items",
  "grid-items",
  ["placing-grid-items", "spanning-grid-cells", "aligning-grid-items"],
  <LayoutPanelLeft size={50} />,
);

/* ---------- 47. Placing: automatic ---------- */
const HTML6 = Array.from(
  { length: 6 },
  (_, i) => `  <div class="grid-item-${i + 1}">${i + 1}</div>`,
);
const placeAuto: SlideDef = {
  title: "Placing grid items",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Placing grid items"
      lead="Grid items are automatically placed in a grid based on the order they appear in the HTML."
    >
      <div
        className="relative flex gap-16"
        style={{ height: 540, paddingLeft: 40, paddingTop: 50 }}
      >
        <Lab x={40} y={-6} c={FX.red} size={22}>
          HTML ORDER
        </Lab>
        <div className="flex flex-col gap-4" style={{ width: 620 }}>
          <pre
            className="mono text-[19px] leading-[1.5]"
            style={{ border: `3px solid ${FX.gray}`, padding: 16, color: "#ced4da" }}
          >
            {`<div class="grid-container">\n${HTML6.join("\n")}\n</div>`}
          </pre>
          <pre
            className="mono text-[19px] leading-[1.5]"
            style={{ border: `3px solid ${FX.gray}`, padding: 16, color: "#ced4da" }}
          >
            {`.grid-container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n}`}
          </pre>
        </div>
        <div className="relative" style={{ marginLeft: 40 }}>
          <Lab x={80} y={-34} c={FX.red} size={22}>
            ↓ fills up left to right, row by row
          </Lab>
          <GridBox
            cols={[180, 180, 180]}
            rows={[130, 130]}
            m={8}
            size={30}
            items={Array.from({ length: 6 }, (_, i) => ({ label: String(i + 1) }))}
          />
        </div>
      </div>
    </S>
  ),
};

/* ---------- 48. Placing: moved ---------- */
const placeMoved: SlideDef = {
  title: "Placing grid items (moved)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Placing grid items"
      lead="Grid items can be moved to different cells."
    >
      <div className="relative" style={{ height: 540, paddingLeft: 600, paddingTop: 70 }}>
        <div className="absolute" style={{ left: 40, top: 60 }}>
          <div className="text-[32px] font-bold" style={{ color: FX.purple }}>
            Grid item 6
          </div>
          <div className="mt-8">
            <Cap prop="grid-row" value="1 / 2" size={30} />
          </div>
          <Lab x={0} y={140} c={FX.orange} size={20}>
            start line ↗ end line
          </Lab>
          <div className="mt-24">
            <Cap prop="grid-column" value="2 / 3" size={30} />
          </div>
          <Lab x={0} y={210} c={FX.red} size={20}>
            ↑ set on grid item
          </Lab>
        </div>
        <Lab x={720} y={0} c={FX.red} size={22} w={360}>
          moves to this column ↓
        </Lab>
        <Lab x={1130} y={90} c={FX.orange} size={22} w={200}>
          ← moves to this row
        </Lab>
        <GridBox
          cols={[150, 150, 150]}
          rows={[120, 120]}
          lines
          negs
          cells
          m={10}
          size={26}
          items={[
            { label: "1" },
            { label: "2" },
            { label: "3" },
            { label: "4" },
            { label: "5" },
            { label: "6", row: "1 / 2", col: "2 / 3" },
          ]}
        />
        <Lab x={600} y={470} c={FX.purple} size={22}>
          other grid items move automatically
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 49. Placing guidance ---------- */
function Pane({ w, nums, cols }: { w: number; nums: number[]; cols: 1 | 2 }) {
  return (
    <div
      className="grid"
      style={{
        width: w,
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 10,
        padding: 10,
        background: "#f1f3f5",
        borderRadius: 10,
      }}
    >
      {nums.map((k) => {
        const img = k % 2 === 0;
        return (
          <div
            key={k}
            className="relative grid place-items-center"
            style={{
              height: cols === 2 ? 120 : 100,
              background: img ? "#a5d8ff" : "#d3f9d8",
              ...hl("#51cf66"),
            }}
          >
            {!img && (
              <div className="absolute left-3 top-3 w-3/4">
                <Skel w="100%" h={9} />
                <Skel w="70%" h={9} style={{ marginTop: 6 }} />
              </div>
            )}
            <span className="text-[34px] font-bold">{k}</span>
          </div>
        );
      })}
    </div>
  );
}
const placeGuide: SlideDef = {
  title: "Placing grid items guidance",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      z={1.1}
      module={GRID}
      title="Placing grid items guidance"
      lead="Placing grid items is used to achieve specific layouts."
    >
      <div className="relative flex items-start gap-10" style={{ height: 500, paddingLeft: 160 }}>
        <Lab x={20} y={-20} c={FX.red} size={22}>
          ALTERNATING TEXT &amp; IMAGE IN EACH ROW
        </Lab>
        <Lab x={720} y={-20} c={FX.red} size={22}>
          GRID ITEMS NEED TO CHANGE POSITION ON MOBILE
        </Lab>
        <div style={{ marginTop: 40 }}>
          <Pane w={560} cols={2} nums={[1, 2, 4, 3, 5, 6]} />
        </div>
        <div style={{ marginTop: 40, marginLeft: 50 }}>
          <Pane w={210} cols={1} nums={[1, 3, 2, 4]} />
        </div>
        <div style={{ marginTop: 40 }}>
          <Pane w={210} cols={1} nums={[5, 6, 4, 3]} />
        </div>
      </div>
    </S>
  ),
};

/* ---------- 50 / 51. Spanning ---------- */
const spanSlide = (kind: "cols" | "rows"): SlideDef => ({
  title: kind === "cols" ? "Spanning grid cells (columns)" : "Spanning grid cells (span)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Spanning grid cells"
      lead="grid-row and grid-column can be used to have grid items span multiple rows or columns."
    >
      <div className="relative" style={{ height: 540, paddingLeft: 720, paddingTop: 40 }}>
        <div className="absolute" style={{ left: 60, top: 60 }}>
          <div className="text-[32px] font-bold" style={{ color: FX.purple }}>
            Grid item 1
          </div>
          <div className="mt-8" style={{ marginBottom: 10 }}>
            {kind === "cols" ? (
              <Cap prop="grid-column" value="1 / 4" size={30} />
            ) : (
              <Cap prop="grid-row" value="1 / span 2" size={30} />
            )}
          </div>
          <Lab x={0} y={140} c={FX.orange} size={20}>
            {kind === "cols" ? "start line ↗ end line" : "start line ↗ cells to span"}
          </Lab>
        </div>
        <GridBox
          cols={[150, 150, 150]}
          rows={[100, 100, 100]}
          lines
          negs
          m={8}
          size={26}
          items={[
            kind === "cols" ? { label: "1", col: "1 / 4" } : { label: "1", row: "1 / span 2" },
            ...[2, 3, 4, 5, 6].map((k) => ({ label: String(k) })),
          ]}
        />
        <Lab x={720} y={400} c={FX.red} size={22}>
          the other items move to another row automatically
        </Lab>
      </div>
    </S>
  ),
});

/* ---------- 52. Spanning guidance ---------- */
const spanGuide: SlideDef = {
  title: "Spanning grid cells guidance",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      z={1.1}
      module={GRID}
      title="Spanning grid cells guidance"
      lead="Grid cells can be spanned to create visually interesting designs."
    >
      <div className="relative" style={{ height: 520, paddingLeft: 260 }}>
        <Lab x={420} y={-10} c={FX.red} size={22}>
          SPANS 2 COLUMNS
        </Lab>
        <Lab x={1130} y={200} c={FX.red} size={22} w={140}>
          SPANS 2 ROWS
        </Lab>
        <div className="pt-8">
          <Browser url="fathomly.example/customers" w={860} h={450}>
            <div
              className="grid h-full gap-3 p-4"
              style={{ gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr" }}
            >
              {[
                {
                  c: "#fff3bf",
                  s: { gridColumn: "1 / 3" },
                  t: "Analysts using Fathomly can get up to 400% ROI",
                },
                {
                  c: "#d0ebff",
                  s: { gridColumn: "3", gridRow: "1 / 3" },
                  t: "Break the script, start delivering extraordinary customer experiences",
                },
                { c: "#d3f9d8", s: {}, t: "The generative toolkit for customer service leaders" },
                { c: "#ffe3e3", s: {}, t: "Support for 100+ countries" },
              ].map((x) => (
                <div
                  key={x.t}
                  className="p-4 text-[17px] font-bold leading-snug"
                  style={{ background: x.c, ...hl(), ...(x.s as CSSProperties) }}
                >
                  {x.t}
                  <Skel w="80%" h={8} style={{ marginTop: 10 }} />
                  <Skel w="60%" h={8} style={{ marginTop: 6 }} />
                </div>
              ))}
            </div>
          </Browser>
        </div>
      </div>
    </S>
  ),
};

/* ---------- 53. Aligning grid items ---------- */
const alignItems: SlideDef = {
  title: "Aligning grid items",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={GRID}
      title="Aligning grid items"
      lead="Grid cell alignment can be overridden for individual items."
    >
      <div className="relative" style={{ height: 540, paddingLeft: 760, paddingTop: 60 }}>
        <Lab x={1080} y={-70} c={FX.red} size={22}>
          ← not too common
        </Lab>
        <div className="absolute" style={{ left: 40, top: 30 }}>
          <div className="text-[30px] font-bold" style={{ color: FX.purple }}>
            Grid container
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Cap prop="justify-items" value="center" size={26} />
            <Cap prop="align-items" value="center" size={26} />
          </div>
          <div className="mt-8 text-[30px] font-bold" style={{ color: FX.purple }}>
            Grid item 2
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Cap prop="justify-self" value="end" size={26} />
            <Cap prop="align-self" value="start" size={26} />
          </div>
          <Lab x={300} y={210} c={FX.orange} size={20}>
            ← row axis
          </Lab>
          <Lab x={300} y={260} c={FX.red} size={20}>
            ← column axis
          </Lab>
          <div
            className="mono relative mt-10 text-[20px] font-bold"
            style={{ color: FX.gray, width: 440 }}
          >
            <div
              style={{
                border: `3px dashed ${FX.gray}`,
                padding: "20px 16px 10px",
                position: "relative",
              }}
            >
              <span
                className="absolute px-2"
                style={{ top: -16, left: 150, background: "#1b1b1f" }}
              >
                VALUES
              </span>
              <span style={{ color: FX.green }}>start end center </span>
              <span style={{ color: FX.green, textDecoration: "underline" }}>stretch</span>
            </div>
            <Lab x={330} y={-36} c={FX.red} size={20}>
              default ↓
            </Lab>
          </div>
        </div>
        <GridBox
          cols={[150, 150, 150]}
          rows={[130, 130]}
          lines
          negs
          cells
          m={0}
          size={26}
          style={{}}
          items={[1, 2, 3, 4, 5, 6].map((k) => ({
            label: String(k),
            style: {
              width: 70,
              height: 70,
              justifySelf: k === 2 ? "end" : "center",
              alignSelf: k === 2 ? "start" : "center",
            },
          }))}
        />
      </div>
    </S>
  ),
};

/* ---------- 54. Fernly homepage: place image ---------- */
const fernlyPlace: SlideDef = {
  title: "Fernly homepage (placing)",
  steps: 1,
  render: (_s, n) => {
    const rows = [
      ["Care for all your plants in a few taps", "text"],
      ["", "img"],
      ["", "img"],
      ["Beautifully displayed and neatly organised", "text"],
      ["Water and track from anywhere in the world", "text"],
      ["", "img"],
    ];
    return (
      <S n={n} z={1} module={GRID} title="Fernly homepage" lead="">
        <div className="relative flex justify-center" style={{ height: 600 }}>
          <GridBox
            cols={[420, 420]}
            rows={[150, 150, 150]}
            pad={12}
            m={8}
            color={FX.purple}
            items={rows.map(([t, k], i) => ({
              c: k === "img" ? FX.green : FX.green,
              label:
                k === "text" ? (
                  <div className="p-2 text-left text-[22px] font-bold leading-tight">{t}</div>
                ) : (
                  <div
                    className="rounded-lg"
                    style={{
                      width: 90,
                      height: 110,
                      background: "#fff",
                      opacity: 0.9,
                      border: `4px solid ${["#74c0fc", "#b197fc", "#69db7c"][i % 3]}`,
                    }}
                  />
                ),
              style: i === 2 ? { outline: `4px solid ${FX.red}` } : {},
            }))}
          />
          <Lab x={760} y={180} c={FX.red} size={24}>
            PLACE IMAGE ↗
          </Lab>
        </div>
      </S>
    );
  },
};

export const BATCH9_C: SlideDef[] = [
  alignOpener,
  alignIntro,
  justifyContent,
  valuesSlide("justify-content", "Justify content values"),
  alignContent,
  valuesSlide("align-content", "Align content values"),
  itemsVsContent,
  itemsOpener,
  placeAuto,
  placeMoved,
  placeGuide,
  spanSlide("cols"),
  spanSlide("rows"),
  spanGuide,
  alignItems,
  fernlyPlace,
];

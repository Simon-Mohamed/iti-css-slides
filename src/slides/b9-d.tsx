import { LayoutGrid, Ruler, Smartphone } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Panel } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX } from "./kit2";
import { Arrow, Browser, Btn, Dbl, FX, Lab } from "./kit5";
import { opener6, RESP, S6 as S, Skel } from "./kit6";

const P = "#e5dbff"; // device screen tint
/* ---------- device drawings (pure CSS) ---------- */
function Phone({
  w = 70,
  h = 130,
  dot,
  dotSize = 14,
  style,
}: {
  w?: number;
  h?: number;
  dot?: boolean;
  dotSize?: number;
  style?: CSSProperties;
}) {
  return (
    <div
      className="relative"
      style={{
        width: w,
        height: h,
        borderRadius: Math.max(10, w * 0.16),
        background: "#7048e8",
        padding: Math.max(4, w * 0.06),
        boxSizing: "border-box",
        ...style,
      }}
    >
      <div
        className="relative h-full w-full"
        style={{ background: "#f8f0fc", borderRadius: Math.max(6, w * 0.1) }}
      >
        <i
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: 0,
            width: w * 0.36,
            height: h * 0.035,
            background: "#7048e8",
            borderRadius: "0 0 8px 8px",
          }}
        />
        {dot && (
          <i
            className="absolute"
            style={{ left: "22%", top: "42%", width: dotSize, height: dotSize, background: FX.red }}
          />
        )}
      </div>
    </div>
  );
}
function Monitor({ w = 260, h = 170 }: { w?: number; h?: number }) {
  return (
    <div className="flex flex-col items-center">
      <div
        style={{
          width: w,
          height: h,
          background: "#7048e8",
          borderRadius: 12,
          padding: 8,
          boxSizing: "border-box",
        }}
      >
        <div className="h-full w-full" style={{ background: "#f8f0fc", borderRadius: 4 }} />
      </div>
      <i style={{ width: w * 0.12, height: h * 0.14, background: "#7048e8" }} />
      <i style={{ width: w * 0.34, height: 10, background: "#7048e8", borderRadius: 4 }} />
    </div>
  );
}
function Laptop({ w = 200, h = 130 }: { w?: number; h?: number }) {
  return (
    <div className="flex flex-col items-center">
      <div
        style={{
          width: w * 0.86,
          height: h,
          background: "#7048e8",
          borderRadius: "10px 10px 0 0",
          padding: 7,
          boxSizing: "border-box",
        }}
      >
        <div className="h-full w-full" style={{ background: "#f8f0fc" }} />
      </div>
      <i style={{ width: w, height: 12, background: "#7048e8", borderRadius: "0 0 14px 14px" }} />
    </div>
  );
}
function Tablet({ w = 110, h = 150 }: { w?: number; h?: number }) {
  return (
    <div
      style={{
        width: w,
        height: h,
        background: "#7048e8",
        borderRadius: 12,
        padding: 7,
        boxSizing: "border-box",
      }}
    >
      <div className="h-full w-full" style={{ background: "#f8f0fc", borderRadius: 4 }} />
    </div>
  );
}

/* ---------- 55-56 openers ---------- */
const respModule = opener6(
  RESP,
  "Responsive design",
  "Responsive design",
  "responsive-design",
  ["intro-to-responsive", "breakpoints", "css-physical-pixels"],
  <Smartphone size={50} />,
);
const respIntroOpener = opener6(
  RESP,
  "Responsive design",
  "Intro to Responsive Design",
  "intro-to-responsive",
  ["responsive-design", "media-queries", "relative-units", "fluid-layouts"],
  <Smartphone size={50} />,
);

/* ---------- 57. desktop only ---------- */
const desktopOnly: SlideDef = {
  title: "Responsive design (desktop only)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Responsive design"
      lead="Webpages were originally designed only for desktop computers, as they were the only devices available to access the internet."
    >
      <div className="relative flex justify-center" style={{ height: 480, paddingTop: 20 }}>
        <Lab x={1180} y={30} c={FX.purple} size={22}>
          desktop computer ↷
        </Lab>
        <Monitor w={560} h={360} />
      </div>
    </S>
  ),
};

/* ---------- 58. variety of devices ---------- */
const variety: SlideDef = {
  title: "Responsive design (variety of devices)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Responsive design"
      lead="Today there are a variety of devices with different screen sizes so webpages need to adapt for a more functional user experience."
    >
      <div className="relative" style={{ height: 520 }}>
        <Lab x={420} y={20} c={FX.red} size={24}>
          webpage appears different between different devices
        </Lab>
        <div className="absolute flex items-end gap-24" style={{ left: 300, top: 110 }}>
          {[
            ["desktop", <Monitor key="d" w={300} h={200} />],
            ["laptop", <Laptop key="l" w={250} h={150} />],
            ["tablet", <Tablet key="t" w={130} h={190} />],
            ["mobile", <Phone key="m" w={80} h={170} />],
          ].map(([t, el]) => (
            <div key={t as string} className="flex flex-col items-center gap-4">
              {el as ReactNode}
              <span className="mono text-[24px] font-bold" style={{ color: FX.purple }}>
                {(t as string).toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </S>
  ),
};

/* ---------- 59. three pillars ---------- */
const pillars: SlideDef = {
  title: "Responsive design pillars",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Responsive design"
      lead="Responsive design is powered by three main pillars."
    >
      <div className="relative flex justify-center gap-40" style={{ height: 460, paddingTop: 50 }}>
        {[
          ["relative units", <Ruler key="r" size={150} color="#74c0fc" />],
          ["fluid layouts", <LayoutGrid key="f" size={150} color="#74c0fc" />],
          ["media queries", <Smartphone key="m" size={150} color="#74c0fc" />],
        ].map(([t, i]) => (
          <div key={t as string} className="flex flex-col items-center gap-6">
            {i as ReactNode}
            <span className="mono text-[34px] font-bold" style={{ color: FX.purple }}>
              {(t as string).toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </S>
  ),
};

/* ---------- 60. media query syntax ---------- */
const mqSyntax: SlideDef = {
  title: "Media queries",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Media queries"
      lead="Applies styles to a webpage based on specific conditions."
    >
      <div className="relative" style={{ height: 520 }}>
        <Lab x={540} y={20} c={FX.red} size={24}>
          at-rule
        </Lab>
        <Lab x={820} y={10} c={FX.red} size={24}>
          condition
        </Lab>
        <div className="absolute mono text-[40px] font-bold" style={{ left: 500, top: 80 }}>
          <span style={{ color: FX.orange }}>@media</span>
          <span style={{ color: FX.green }}> (max-width: 500px) </span>
          <span style={{ color: FX.gray }}>{"{"}</span>
          <div
            style={{
              paddingLeft: 40,
              marginTop: 14,
              border: `3px solid ${FX.red}`,
              width: 520,
              padding: 18,
            }}
          >
            <span style={{ color: FX.blue }}>h2</span> <span style={{ color: FX.gray }}>{"{"}</span>
            <div style={{ paddingLeft: 40 }}>
              <span style={{ color: FX.blue }}>font-size: </span>
              <span style={{ color: FX.green }}>14px;</span>
            </div>
            <span style={{ color: FX.gray }}>{"}"}</span>
          </div>
          <span style={{ color: FX.gray }}>{"}"}</span>
        </div>
        <Lab x={150} y={250} c={FX.red} size={22} w={320} align="right">
          when page is less than 500px apply these rules →
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 61 / 62. staircase ---------- */
const Q = (px: number, fs: number) =>
  `@media (max-width: ${px}px) {\n  h2 {\n    font-size: ${fs}px;\n  }\n}`;
function Stairs({ sc, viewport }: { sc: number; viewport?: boolean }) {
  const layers: [number, number, number, number][] = [
    [500, 0, 52, 14],
    [1000, 58, 90, 18],
    [1500, 154, 130, 24],
  ];
  const W = 1500 * sc;
  return (
    <div className="relative" style={{ width: W + 40, height: 440, marginTop: 40 }}>
      {layers.map(([px, top, h, fs], i) => (
        <div
          key={px}
          className="absolute grid place-items-center"
          style={{
            left: 0,
            top: 10 + top,
            width: px * sc,
            height: h,
            background: "#2f9e44",
            border: `3px solid ${FX.green}`,
            boxSizing: "border-box",
            fontSize: fs * 1.15,
            zIndex: 3 - i,
          }}
        >
          Get started now
        </div>
      ))}
      {[500, 1000, 1500].map((px) => (
        <i
          key={px}
          className="absolute"
          style={{
            left: px * sc,
            top: -6,
            height: 360,
            borderLeft: `3px dashed ${FX.orange}`,
            zIndex: 5,
          }}
        />
      ))}
      <Arrow x={0} y={372} len={W + 30} c={FX.orange} />
      {[0, 500, 1000, 1500].map((px) => (
        <Lab key={px} x={px * sc - 4} y={384} c={FX.red} size={20}>
          {px}px
        </Lab>
      ))}
      {[500, 1000, 1500].map((px) => (
        <Lab key={`l${px}`} x={px * sc - 56} y={-36} c={FX.red} size={20}>
          {`<${px}px`}
        </Lab>
      ))}
      {viewport && (
        <>
          <div
            className="absolute"
            style={{
              left: 0,
              top: -6,
              width: 300 * sc,
              height: 360,
              background: "#9775fa55",
              border: `3px solid ${FX.purple}`,
              zIndex: 6,
            }}
          />
          <Lab x={0} y={-70} c={FX.purple} size={20}>
            ← 300px →
          </Lab>
        </>
      )}
      <Dbl x={0} y={430} len={W + 30} c={FX.red} />
      <Lab x={W / 2 - 170} y={440} c={FX.red} size={20}>
        some global styles like color &amp; fonts
      </Lab>
    </div>
  );
}
const Mini = ({ code, w }: { code: string; w: number }) => (
  <Panel title="media.css" className="dk" style={{ width: w, flexShrink: 0 }}>
    <div className="p-4">
      <CodeX size={16} lh={1.25} code={code} />
    </div>
  </Panel>
);
const mqStairs: SlideDef = {
  title: "Media queries (ranges)",
  steps: 1,
  render: (_s, n) => (
    <S n={n} z={1.15} module={RESP} title="Media queries" lead="">
      <div
        className="relative flex gap-16"
        style={{ height: 560, paddingLeft: 60, marginTop: -30 }}
      >
        <Stairs sc={0.58} />
        <div className="flex flex-col gap-4" style={{ paddingTop: 10 }}>
          <Mini w={420} code={Q(500, 14)} />
          <Mini w={420} code={Q(1000, 18)} />
          <Mini w={420} code={Q(1500, 24)} />
        </div>
      </div>
    </S>
  ),
};
const mqOrder: SlideDef = {
  title: "Media queries (order)",
  steps: 1,
  render: (_s, n) => (
    <S n={n} z={1.15} module={RESP} title="Media queries" lead="">
      <div
        className="relative flex gap-12"
        style={{ height: 560, paddingLeft: 80, marginTop: -30 }}
      >
        <Stairs sc={0.44} viewport />
        <div className="relative" style={{ marginLeft: 10, paddingTop: 10 }}>
          <div className="mono mb-2 text-[20px] font-bold" style={{ color: FX.red }}>
            DESC order · smaller screen always last
          </div>
          <Panel title="media-queries.css" className="dk" style={{ width: 400 }}>
            <div className="p-4">
              <CodeX
                size={17}
                lh={1.4}
                code={`${Q(1500, 24)}\n\n${Q(1000, 18)}\n\n${Q(500, 14)}`}
              />
            </div>
          </Panel>
        </div>
      </div>
    </S>
  ),
};

/* ---------- 63. relative units ---------- */
const relUnits: SlideDef = {
  title: "Relative units",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      z={1.1}
      module={RESP}
      title="Relative units"
      lead="Elements scale proportionally based on parent container size or scalable reference points."
    >
      <div className="relative flex items-center justify-center gap-10" style={{ height: 520 }}>
        <Browser url="linkly.example" w={820} h={500}>
          <div
            className="relative p-6"
            style={{ margin: 24, outline: `4px solid ${FX.red}`, height: 390 }}
          >
            <div className="flex justify-between">
              <Skel w={80} h={12} />
              <div className="flex gap-4">
                <Skel w={50} h={10} />
                <Skel w={50} h={10} />
                <Skel w={50} h={10} />
              </div>
            </div>
            <div
              className="mx-auto mt-10 w-[420px] text-center text-[44px] font-bold leading-tight"
              style={{ outline: `4px solid ${FX.green}`, padding: 12 }}
            >
              Build backlinks. On auto-pilot.
            </div>
            <div className="mt-6 flex justify-center">
              <Btn>Start free</Btn>
            </div>
          </div>
        </Browser>
        <div className="mono flex flex-col gap-5 text-[24px] font-bold">
          <div style={{ color: FX.red, fontSize: 22 }}>percentages</div>
          <div style={{ color: FX.green, fontSize: 22 }}>rems</div>
          {[
            ["← margin", FX.green],
            ["← text", FX.green],
            ["← container", FX.red],
            ["← images", FX.red],
          ].map(([t, c]) => (
            <span key={t} style={{ color: c as string }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </S>
  ),
};

/* ---------- 64-66. rems inside media queries ---------- */
const codeBox = (title: string, code: string, w = 500, size = 22) => (
  <Panel title={title} className="dk" style={{ width: w }}>
    <div className="p-4">
      <CodeX size={size} lh={1.35} code={code} />
    </div>
  </Panel>
);
const Pill = ({ children, c = FX.purple }: { children: ReactNode; c?: string }) => (
  <div
    className="mono inline-block text-[22px] font-bold"
    style={{ border: `3px solid ${c}`, padding: "4px 14px", color: c }}
  >
    {children}
  </div>
);
const CSS_BASE = `html {\n  font-size: 62.5%;\n}\n\nh1 {\n  font-size: 10rem;\n  padding: 5rem;\n}`;
const CSS_MQ = `@media (max-width: 62.5rem) {\n  html {\n    font-size: 50%;\n  }\n\n  a {\n    padding: 2rem 4rem;\n  }\n}`;
const remCond: SlideDef = {
  title: "Rems inside media query conditions",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Rems inside media query conditions"
      lead="The rem value inside a media query condition is always based on the default browser font size."
    >
      <div className="relative flex gap-8" style={{ height: 520, paddingLeft: 30, paddingTop: 10 }}>
        <div>
          <div className="mono mb-2 text-[22px] font-bold" style={{ color: FX.purple }}>
            CSS
          </div>
          {codeBox(
            "style.css",
            `html {\n  font-size: 62.5%;\n}\n\nh1 {\n  font-size: 4rem;\n}\n\np {\n  font-size: 2rem;\n}`,
            420,
          )}
        </div>
        <div
          className="mono flex flex-col justify-center gap-6 text-[22px] font-bold"
          style={{ color: FX.red, width: 250, flexShrink: 0, whiteSpace: "nowrap" }}
        >
          <span>62.5% × 16px = 10px</span>
          <Pill c={FX.red}>1rem = 10px</Pill>
        </div>
        <div className="relative" style={{ marginLeft: 40 }}>
          <div className="mono mb-2 text-[22px] font-bold" style={{ color: FX.purple }}>
            MEDIA QUERY CONDITION
          </div>
          {codeBox("media.css", `@media (max-width: 31.25rem) {\n  \n}`, 520, 22)}
          <Lab x={150} y={-26} c={FX.red} size={20}>
            inside brackets ↓
          </Lab>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Pill c={FX.green}>1rem = 16px</Pill>
            <div className="mono text-[20px] font-bold" style={{ color: FX.green }}>
              default browser font size
            </div>
            <div className="mono text-[22px] font-bold" style={{ color: FX.green }}>
              31.25rem × 16px = 500px
            </div>
          </div>
        </div>
      </div>
    </S>
  ),
};

const remScale: SlideDef = {
  title: "Rems inside media queries",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Rems inside media queries"
      lead="Rem values scale proportionally, adjusting both existing and new values based on the updated root font size."
    >
      <div className="relative flex gap-8" style={{ height: 520, paddingLeft: 30 }}>
        <div>
          <div className="mono mb-2 text-[20px] font-bold" style={{ color: FX.purple }}>
            CSS
          </div>
          {codeBox("style.css", CSS_BASE, 380, 20)}
          <div className="mono mt-3 text-[18px] font-bold" style={{ color: FX.red }}>
            62.5% × 16px = 10px
          </div>
          <div className="mt-2">
            <Pill>1rem = 10px</Pill>
          </div>
        </div>
        <div>
          <div className="mono mb-2 text-[20px] font-bold" style={{ color: FX.purple }}>
            MEDIA QUERY
          </div>
          {codeBox("media.css", CSS_MQ, 440, 20)}
          <div className="mono mt-3 text-[18px] font-bold" style={{ color: FX.red }}>
            50% × 16px = 8px
          </div>
          <div className="mt-2 flex items-center gap-4">
            <Pill>1rem = 8px</Pill>
            <span className="mono text-[18px] font-bold" style={{ color: FX.orange }}>
              8px / 10px = 80%
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-5" style={{ width: 430, marginLeft: 10 }}>
          {[
            [
              "EXISTING PROPERTIES USING REMS",
              "All properties using rems will automatically shrink to 80% of their original size.",
            ],
            [
              "NEW PROPERTIES INSIDE MEDIA QUERY",
              "New properties added with rem will be based on new pixel value, not 10px.",
            ],
          ].map(([h, t], i) => (
            <div key={h} className="mono" style={{ border: `3px solid ${FX.purple}`, padding: 16 }}>
              <div className="text-[20px] font-bold" style={{ color: FX.purple }}>
                {h}
              </div>
              <div className="mt-2 text-[18px] font-bold" style={{ color: FX.gray }}>
                {t}
              </div>
              {i === 1 && (
                <div className="mt-2 text-[22px] font-bold" style={{ color: FX.red }}>
                  painful!
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </S>
  ),
};

const remNew: SlideDef = {
  title: "Rems inside media queries (guidance)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Rems inside media queries"
      lead="When adding new rem values inside a media query select values you would use for the base case and it will scale automatically."
    >
      <div className="relative flex gap-8" style={{ height: 520, paddingLeft: 30 }}>
        <div>
          <div className="mono mb-2 text-[20px] font-bold" style={{ color: FX.purple }}>
            CSS
          </div>
          {codeBox("style.css", CSS_BASE, 380, 20)}
        </div>
        <div className="relative">
          <div className="mono mb-2 text-[20px] font-bold" style={{ color: FX.purple }}>
            MEDIA QUERY
          </div>
          {codeBox("media.css", CSS_MQ, 440, 20)}
        </div>
        <div className="flex flex-col gap-6" style={{ width: 430, marginLeft: 10 }}>
          <div className="mono text-[20px] font-bold" style={{ color: FX.red }}>
            ← think as if: 1rem = 10px
          </div>
          <div
            className="mono"
            style={{ border: `3px solid ${FX.purple}`, padding: 18, color: FX.purple }}
          >
            <div className="text-[22px] font-bold leading-snug">
              Don't worry about exact pixel values for each media query, focus on what you would do
              on the base case.
            </div>
          </div>
        </div>
      </div>
    </S>
  ),
};

/* ---------- 67. fluid layouts ---------- */
function Cards({ cols, rows }: { cols: number; rows: number }) {
  return (
    <div
      className="grid gap-3 p-4"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        height: "100%",
      }}
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <div key={i} className="p-2" style={{ background: "#4c6ef5", borderRadius: 6 }}>
          <div style={{ background: "#fff", height: "55%", borderRadius: 3 }} />
          <Skel w="80%" h={6} c="#bac8ff" style={{ marginTop: 8 }} />
        </div>
      ))}
    </div>
  );
}
const fluid: SlideDef = {
  title: "Fluid layouts",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      z={1.12}
      module={RESP}
      title="Fluid layouts"
      lead="Using flexbox & CSS Grid allow layouts to dynamically adjust in size and position easily."
    >
      <div className="relative flex items-start justify-center gap-24" style={{ height: 520 }}>
        <div className="text-center">
          <div className="mb-2 text-[28px] font-bold">Plug-and-play templates</div>
          <Browser url="templates.example" w={780} h={400}>
            <div
              className="h-[340px] pt-2"
              style={{ outline: `4px solid ${FX.red}`, outlineOffset: -8 }}
            >
              <Cards cols={4} rows={2} />
            </div>
          </Browser>
          <div className="mono mt-3 text-[24px] font-bold" style={{ color: FX.red }}>
            4 × 2 grid
          </div>
        </div>
        <div className="text-center">
          <div className="mb-2 text-[22px] font-bold">Plug-and-play templates</div>
          <Browser url="templates.example" w={330} h={400}>
            <div
              className="h-[340px] pt-2"
              style={{ outline: `4px solid ${FX.red}`, outlineOffset: -8 }}
            >
              <Cards cols={2} rows={4} />
            </div>
          </Browser>
          <div className="mono mt-3 text-[24px] font-bold" style={{ color: FX.red }}>
            2 × 4 grid
          </div>
        </div>
      </div>
    </S>
  ),
};

export const BATCH9_D1: SlideDef[] = [
  respModule,
  respIntroOpener,
  desktopOnly,
  variety,
  pillars,
  mqSyntax,
  mqStairs,
  mqOrder,
  relUnits,
  remCond,
  remScale,
  remNew,
  fluid,
];
export { Phone, Monitor, Laptop, Tablet };

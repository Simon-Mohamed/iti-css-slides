import { BoxSelect, Ruler } from "lucide-react";
import { Chip, Decl, Panel, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";
import { BOX, BoxDiagram, ScaleBars } from "./kit3";
import { FernlyCta, FernlyFeature, FernlyHero } from "./mocks";

const MOD = "css-box-model";
const bare = { border: "none", background: "transparent" } as const;

function QWin({ children }: { children: React.ReactNode }) {
  return (
    <Win url="fernly.app" className="absolute bottom-0 left-0" style={{ width: 1500, height: 572 }}>
      <div className="relative" style={{ width: 1500, height: 520 }}>
        {children}
      </div>
    </Win>
  );
}

/* ---------- Box sizing ---------- */
const bsOpener: SlideDef = {
  title: "Box sizing",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="Box sizing"
      selector="box-sizing"
      items={["total-dimensions", "compare-values", "guidance"]}
      icon={<BoxSelect size={50} />}
    />
  ),
};

const bsTotal: SlideDef = {
  title: "Total box dimensions",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="By default the width and height only set the content — padding and border are added on top."
      >
        Total box dimensions
      </Title>
      <div className="mt-6 grid grid-cols-[760px_1fr] gap-10">
        <div
          className="card grid place-items-center !p-6"
          style={{ height: 500, background: "#fff" }}
        >
          <BoxDiagram
            cw={500}
            ch={200}
            k={step === 0 ? 1.3 : 0.95}
            pad={step > 0 ? 50 : 0}
            bor={step > 0 ? 10 : 0}
            layers={["content", "padding", "border"]}
            text="500 × 200"
            style={bare}
          />
        </div>
        <div className="flex flex-col gap-5">
          <Panel title="app.css" className="dk">
            <div className="p-6">
              <CodeX
                size={27}
                lh={1.4}
                code={`.box {\n  width: 500px;\n  height: 200px;${step > 0 ? "\n  padding: 50px;\n  border: 10px solid red;" : ""}\n}`}
              />
            </div>
          </Panel>
          {step === 2 && (
            <>
              <div className="card !p-5">
                <span className="mono text-[26px] font-bold">
                  width = 10 + 50 + 500 + 50 + 10 = <span style={{ color: BOX.border }}>620px</span>
                </span>
              </div>
              <div className="card !p-5">
                <span className="mono text-[26px] font-bold">
                  height = 10 + 50 + 200 + 50 + 10 ={" "}
                  <span style={{ color: BOX.border }}>320px</span>
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </Slide>
  ),
};

const bsProblem: SlideDef = {
  title: "Default sizing problem",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="With the default sizing, the box ends up bigger than the width you set."
      >
        The default sizing problem
      </Title>
      <div className="mt-10 grid grid-cols-2 gap-10">
        <div className="panel dk flex flex-col gap-6 !p-10">
          <span className="text-[40px] font-bold" style={{ color: "#74c0fc" }}>
            You write
          </span>
          <span className="mono text-[64px] font-bold">width: 500px</span>
        </div>
        <div className="panel dk flex flex-col gap-6 !p-10" style={{ borderColor: BOX.border }}>
          <span className="text-[40px] font-bold" style={{ color: BOX.border }}>
            You get
          </span>
          <span className="mono text-[64px] font-bold">620px</span>
          <span className="text-[26px] opacity-80">
            Every padding and border has to be added by hand to find the real size.
          </span>
        </div>
      </div>
    </Slide>
  ),
};

const bsProp: SlideDef = {
  title: "box-sizing property",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Controls how the width and height of an element are calculated.">
        The box-sizing property
      </Title>
      <div className="mt-14 flex flex-col gap-10">
        <Decl tips={false} prop="box-sizing" value="border-box" size={84} className="!mx-0" />
        <div className="grid grid-cols-2 gap-8">
          <div className="card !p-8">
            <span className="mono text-[40px] font-bold">content-box</span>
            <div className="mt-3">
              <Chip kind="soft">default</Chip>
            </div>
          </div>
          <div className="card !p-8" style={{ borderColor: "var(--primary)" }}>
            <span className="mono text-[40px] font-bold">border-box</span>
            <div className="mt-3">
              <Chip kind="good">commonly used</Chip>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  ),
};

const bsCompare: SlideDef = {
  title: "content-box vs border-box",
  steps: 2,
  render: (step, n) => {
    const bb = step === 1;
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title
          size="md"
          lead={
            bb
              ? "border-box: width and height include the padding and border."
              : "content-box: width and height apply to the content only."
          }
        >
          content-box vs border-box
        </Title>
        <div className="mt-6 grid grid-cols-[760px_1fr] gap-10">
          <div
            className="card grid place-items-center !p-6"
            style={{ height: 500, background: "#fff" }}
          >
            <BoxDiagram
              cw={bb ? 380 : 500}
              ch={bb ? 80 : 200}
              k={0.95}
              pad={50}
              bor={10}
              layers={["content", "padding", "border"]}
              text={bb ? "380 × 80" : "500 × 200"}
              style={bare}
            />
          </div>
          <div className="flex flex-col gap-5">
            <Panel title="app.css" className="dk">
              <div className="p-6">
                <CodeX
                  size={27}
                  lh={1.4}
                  code={`.box {\n  box-sizing: ${bb ? "border-box" : "content-box"};\n  width: 500px;\n  height: 200px;\n  padding: 50px;\n  border: 10px solid red;\n}`}
                />
              </div>
            </Panel>
            <Chip kind="solid">total: {bb ? "500 × 200" : "620 × 320"}</Chip>
          </div>
        </div>
      </Slide>
    );
  },
};

const bsCalc: SlideDef = {
  title: "border-box calculator",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="With border-box the content shrinks to make room, so the total stays exactly as written."
      >
        The border-box calculation
      </Title>
      <div className="mt-6 grid grid-cols-[760px_1fr] gap-10">
        <div
          className="card grid place-items-center !p-6"
          style={{ height: 500, background: "#fff" }}
        >
          <BoxDiagram
            cw={380}
            ch={80}
            k={0.95}
            pad={50}
            bor={10}
            layers={["content", "padding", "border"]}
            text="380 × 80"
            style={bare}
          />
        </div>
        <div className="flex flex-col gap-4">
          <Panel title="app.css" className="dk">
            <div className="p-6">
              <CodeX
                size={21}
                lh={1.3}
                code={`.btn {\n  box-sizing: border-box;\n  width: 500px;\n  height: 200px;\n  padding: 50px;\n  border: 10px solid blue;\n}`}
              />
            </div>
          </Panel>
          {step >= 0 && (
            <div className="card !px-4 !py-2">
              <span className="mono text-[24px] font-bold">
                content width = 500 − 2×(50 + 10) ={" "}
                <span style={{ color: BOX.content }}>380px</span>
              </span>
            </div>
          )}
          {step >= 1 && (
            <div className="card !px-4 !py-2">
              <span className="mono text-[24px] font-bold">
                content height = 200 − 2×(50 + 10) ={" "}
                <span style={{ color: BOX.content }}>80px</span>
              </span>
            </div>
          )}
          {step >= 2 && (
            <div className="card !px-4 !py-2" style={{ borderColor: "var(--primary)" }}>
              <span className="mono text-[24px] font-bold">total = 500 × 200 ✓</span>
            </div>
          )}
        </div>
      </div>
    </Slide>
  ),
};

const bsUniversal: SlideDef = {
  title: "Universal border-box",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="One of the first things to do in a new CSS document.">
        Apply border-box everywhere
      </Title>
      <div className="mt-10 flex flex-col gap-8">
        <Panel title="app.css" className="dk">
          <div className="p-10">
            <CodeX size={60} lh={1.4} code={`* {\n  box-sizing: border-box;\n}`} />
          </div>
        </Panel>
        <div className="flex gap-4">
          <Chip kind="solid">* matches every element</Chip>
          <Chip kind="soft">widths and heights now mean what they say</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const fernlyBs: SlideDef = {
  title: "Fernly homepage — box-sizing",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title
        size="md"
        lead="With border-box, the card keeps the width we set even with padding and border."
      >
        Fernly homepage
      </Title>
      <QWin>
        <FernlyCta m={{ mark: ["ctab"], notes: { ctab: "box-sizing" }, below: ["ctab"] }} />
      </QWin>
    </Slide>
  ),
};

/* ---------- Margin ---------- */
const mgOpener: SlideDef = {
  title: "Margin",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Box Model"
      title="Margin"
      selector="margin"
      items={["what-is-margin", "longhand-shorthand", "guidance"]}
      icon={<Ruler size={50} />}
    />
  ),
};

const mgWhat: SlideDef = {
  title: "What is margin",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Margin is the space outside the element, separating it from other elements."
      >
        Margin
      </Title>
      {step === 0 ? (
        <div className="mt-14 flex flex-col items-center gap-8">
          <div className="flex items-center gap-[70px]">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="grid place-items-center text-[30px] font-bold text-white"
                style={{ width: 420, height: 230, background: BOX.content }}
              >
                box
              </div>
            ))}
          </div>
          <Chip kind="solid">margin: space between the boxes</Chip>
        </div>
      ) : (
        <div className="mt-8 flex justify-center">
          <div
            className="card grid place-items-center !p-6"
            style={{ background: "#fff", width: 860, height: 440 }}
          >
            <BoxDiagram
              cw={110}
              ch={50}
              k={3}
              pad={14}
              bor={4}
              mar={22}
              layers={["content", "padding", "border", "margin"]}
              label="margin"
              text="content"
              style={{ border: "none" }}
            />
          </div>
        </div>
      )}
    </Slide>
  ),
};

const mgLong: SlideDef = {
  title: "Longhand margin",
  steps: 2,
  render: (step, n) => {
    const lines = [
      ["margin-top", "5px"],
      ["margin-right", "20px"],
      ["margin-bottom", "5px"],
      ["margin-left", "20px"],
    ];
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title size="md" lead="Sets the margin on individual sides.">
          Longhand margin
        </Title>
        <div className="mt-6 grid grid-cols-[760px_1fr] gap-10">
          <div
            className="card grid place-items-center !p-6"
            style={{ height: 480, background: "#fff" }}
          >
            <BoxDiagram
              cw={60}
              ch={26}
              k={7}
              mar={{ t: 5, r: 20, b: 5, l: 20 }}
              layers={["content", "margin"]}
              label="margin"
              text=""
              style={{ border: "none" }}
            />
          </div>
          <div className="flex flex-col gap-3">
            {lines.map(([p, v], i) => {
              const on = step === 0 ? i % 2 === 0 : i % 2 === 1;
              return (
                <div
                  key={p}
                  className="card !px-6 !py-4 transition-all duration-500"
                  style={{
                    opacity: on ? 1 : 0.35,
                    borderColor: on ? BOX.margin : undefined,
                    borderWidth: 3,
                  }}
                >
                  <span className="mono text-[32px] font-bold" style={{ color: "#1c7ed6" }}>
                    {p}: <span style={{ color: "#2f9e44" }}>{v}</span>;
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Slide>
    );
  },
};

const MS = [
  { t: "All sides", c: "common", code: "margin: 20px;", m: [20, 20, 20, 20] },
  { t: "Vertical & horizontal", c: "common", code: "margin: 10px 20px;", m: [10, 20, 10, 20] },
  {
    t: "Top, horizontal & bottom",
    c: "uncommon",
    code: "margin: 10px 20px 5px;",
    m: [10, 20, 5, 20],
  },
  { t: "Each side", c: "kind of common", code: "margin: 10px 20px 5px 15px;", m: [10, 20, 5, 15] },
];
const mgShort: SlideDef = {
  title: "Shorthand margin",
  steps: 4,
  render: (step, n) => {
    const [t, r, b, l] = MS[step]!.m as [number, number, number, number];
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead="Sets the margin on all sides at once.">
          Shorthand margin
        </Title>
        <div className="mt-6 grid grid-cols-[1fr_700px] gap-10">
          <div className="grid grid-cols-2 gap-5">
            {MS.map((x, i) => (
              <div
                key={x.code}
                className="panel dk flex flex-col gap-3 !p-6 transition-all duration-500"
                style={{
                  opacity: i === step ? 1 : 0.35,
                  borderColor: i === step ? BOX.margin : undefined,
                }}
              >
                <span
                  className="mono text-[22px] font-bold"
                  style={{ color: i < 2 ? "#69db7c" : "#ffa94d" }}
                >
                  {x.c}
                </span>
                <span className="text-[28px] font-bold">{x.t}</span>
                <span className="mono text-[26px] font-bold" style={{ color: "#74c0fc" }}>
                  {x.code}
                </span>
              </div>
            ))}
          </div>
          <div
            className="card grid place-items-center !p-6"
            style={{ height: 480, background: "#fff" }}
          >
            <BoxDiagram
              cw={70}
              ch={30}
              k={4}
              mar={{ t, r, b, l }}
              layers={["content", "margin"]}
              label="margin"
              text=""
              style={{ border: "none" }}
            />
          </div>
        </div>
      </Slide>
    );
  },
};

const mgGuide: SlideDef = {
  title: "Margin guidance",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          [
            "Commonly used to add whitespace between groups of elements.",
            "Commonly used to add whitespace between sections.",
            "There are other techniques for modern spacing, which we will see later.",
          ][step]
        }
      >
        Margin guidance
      </Title>
      <div
        className="card mt-8 grid place-items-center !p-8"
        style={{ height: 470, background: "#fff" }}
      >
        {step === 0 && (
          <div className="flex flex-col" style={{ width: 760 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-xl"
                style={{
                  height: 80,
                  background: BOX.content,
                  marginBottom: i < 2 ? 40 : 0,
                  outline: `3px dashed ${BOX.margin}`,
                  outlineOffset: i < 2 ? 0 : 0,
                }}
              />
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="flex w-[1100px] flex-col">
            <div
              className="rounded-xl p-6 text-[32px] font-bold text-white"
              style={{ background: BOX.content, marginBottom: 70 }}
            >
              Hero section
            </div>
            <div
              className="rounded-xl p-6 text-[32px] font-bold text-white"
              style={{ background: "#1c7ed6" }}
            >
              Feature section
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col items-start gap-5">
            <Chip kind="solid">margin</Chip>
            <span className="text-[34px] opacity-85">
              Other techniques for modern spacing exist.
            </span>
          </div>
        )}
      </div>
    </Slide>
  ),
};

const fernlyMargin: SlideDef = {
  title: "Fernly homepage — margin",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module="fernly-homepage" n={n}>
      <Title
        size="md"
        lead={
          [
            "Margin separates the navigation, the headline and the buttons.",
            "Margin separates the headline from the feature text and illustration.",
            "Margin separates the card from the footer below it.",
          ][step]
        }
      >
        Fernly homepage
      </Title>
      <QWin>
        {step === 0 && (
          <FernlyHero
            m={{
              mark: ["nav", "h1", "ctas"],
              notes: { h1: "margin", ctas: "margin" },
              below: [],
            }}
          />
        )}
        {step === 1 && (
          <FernlyFeature
            m={{ mark: ["head", "sub"], notes: { sub: "margin" }, below: ["head", "sub"] }}
          />
        )}
        {step === 2 && (
          <FernlyCta
            m={{ mark: ["ctab", "foot"], notes: { foot: "margin" }, below: ["ctab", "foot"] }}
          />
        )}
      </QWin>
    </Slide>
  ),
};

/* ---------- Spacing system ---------- */
const spacing: SlideDef = {
  title: "Spacing system",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="A predefined spacing system simplifies the design process and ensures consistency."
      >
        Spacing system
      </Title>
      <div className="mt-4 grid grid-cols-[1fr_500px] gap-10">
        <ScaleBars upTo={step === 0 ? 8 : 20} unit={step === 0 ? 4.5 : 2} rowH={26} />
        <div className="flex flex-col gap-4">
          <Chip kind="solid">base unit: 10px</Chip>
          <Chip kind="soft">pick from the scale instead of inventing new values</Chip>
        </div>
      </div>
    </Slide>
  ),
};

export const BATCH3_BOX_D: SlideDef[] = [
  bsOpener,
  bsTotal,
  bsProblem,
  bsProp,
  bsCompare,
  bsCalc,
  bsUniversal,
  fernlyBs,
  mgOpener,
  mgWhat,
  mgLong,
  mgShort,
  mgGuide,
  fernlyMargin,
  spacing,
];

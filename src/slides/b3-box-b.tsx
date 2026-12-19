import { Maximize, SquareDashedBottom } from "lucide-react";
import { Chip, Decl, Panel, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";
import { BOX, BoxDiagram, Dim } from "./kit3";
import { FernlyCta, FernlyFeature, FernlyHero } from "./mocks";
import type { Marks } from "./mocks";

const MOD = "css-box-model";
const RED = "oklch(0.8 0.15 25)";
const GREEN = "oklch(0.7 0.17 150)";

/** Mock wrapper so overlays can use the mock's own 1500 × 520 coordinates. */
function Over({ children, h = 520 }: { children: React.ReactNode; h?: number }) {
  return (
    <div className="relative" style={{ width: 1500, height: h }}>
      {children}
    </div>
  );
}
function QWin({ children, url = "fernly.app" }: { children: React.ReactNode; url?: string }) {
  return (
    <Win url={url} className="absolute bottom-0 left-0" style={{ width: 1500, height: 572 }}>
      {children}
    </Win>
  );
}

/* ================= WIDTH & HEIGHT ================= */
const whOpener: SlideDef = {
  title: "Width & height",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Box Model"
      title="Width & height"
      selector="width-and-height"
      items={["default-dimensions", "width-height", "guidance"]}
      icon={<Maximize size={50} />}
    />
  ),
};

const eachBox: SlideDef = {
  title: "Each box has width and height",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Each rectangular box has a height and a width.">
        The CSS box model
      </Title>
      <div className="relative mt-10" style={{ width: 1400, height: 540 }}>
        <div
          className="absolute rounded-2xl"
          style={{
            left: 110,
            top: 60,
            width: 560,
            height: 380,
            background: "linear-gradient(160deg,#4dabf7,#9775fa)",
            border: "4px solid #ff6b6b",
          }}
        >
          <span className="mono absolute inset-0 grid place-items-center text-[30px] font-bold text-white">
            image box
          </span>
        </div>
        <Dim x={110} y={14} len={560} label="630px" />
        <Dim x={60} y={60} len={380} dir="v" label="480px" labelSide="left" />
        <div
          className="absolute rounded-xl bg-white p-6 !text-ink"
          style={{ left: 820, top: 150, width: 440, height: 140, border: "4px solid #ff6b6b" }}
        >
          <span className="text-[40px] font-bold leading-tight">Simply more rewarding</span>
        </div>
        <Dim x={820} y={106} len={440} label="390px" />
        <Dim x={1290} y={150} len={140} dir="v" label="125px" />
      </div>
    </Slide>
  ),
};

const blockDefault: SlideDef = {
  title: "Default block-level dimensions",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="By default block-level elements are just big enough to fit their contents vertically and stretch full-width horizontally."
      >
        Default block-level element dimensions
      </Title>
      <div className="mt-6 grid grid-cols-[1fr_600px] gap-10">
        <div className="flex flex-col gap-4">
          <div
            className="card relative !p-6"
            style={{
              outline: step === 1 ? "5px solid #ff922b" : "none",
              outlineOffset: -2,
            }}
          >
            {step === 1 && (
              <span className="mono absolute left-3 top-1 text-[22px] font-bold text-[#f76707]">
                div
              </span>
            )}
            <div className="mt-4" style={{ outline: "4px solid #ff6b6b" }}>
              <span className="block text-[32px] font-bold">Green juice</span>
            </div>
            <div className="mt-3" style={{ outline: "4px solid #ff6b6b" }}>
              <span className="block text-[20px]">Raw denim blackbird selfies</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Chip kind="solid">height: set by font-size</Chip>
            <Chip kind="soft">width: full width of the page</Chip>
          </div>
          {step === 1 && (
            <div className="flex flex-wrap gap-3">
              <Chip kind="solid">
                div height = sum of children&apos;s font-size &amp; some margin
              </Chip>
              <Chip kind="soft">container spans full width</Chip>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-5">
          <Panel title="index.html" className="dk">
            <div className="p-6">
              <CodeX
                size={21}
                code={
                  step === 0
                    ? `<h1>Green juice</h1>\n<p>Raw denim blackbird selfies</p>`
                    : `<div>\n  <h1>Green juice</h1>\n  <p>Raw denim blackbird selfies</p>\n</div>`
                }
              />
            </div>
          </Panel>
          <Panel title="app.css" className="dk">
            <div className="p-6">
              <CodeX
                size={27}
                lh={1.3}
                code={`h1 {\n  font-size: 32px;\n}\n\np {\n  font-size: 20px;\n}`}
              />
            </div>
          </Panel>
        </div>
      </div>
    </Slide>
  ),
};

const inlineDefault: SlideDef = {
  title: "Default inline-level dimensions",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="By default inline-level elements are just big enough to fit their contents — both vertically and horizontally."
      >
        Default inline-level element dimensions
      </Title>
      <div className="mt-10 grid grid-cols-[1fr_600px] gap-10">
        <div
          className="card flex flex-col items-start gap-8 !p-10 !text-ink"
          style={{ background: "#fff" }}
        >
          <span className="relative">
            <a
              className="inline-block text-[34px] text-[#1c7ed6] underline"
              style={{ outline: "4px solid #ff6b6b", outlineOffset: 2 }}
            >
              Click here
            </a>
            <span className="pin pop" style={{ left: 250, top: 6 }}>
              height &amp; width: font-size
            </span>
          </span>
          <span className="relative">
            <span
              className="grid h-[150px] w-[230px] place-items-center text-[26px] font-bold text-white"
              style={{
                background: "linear-gradient(160deg,#4dabf7,#cc5de8)",
                outline: "4px solid #ff6b6b",
                outlineOffset: 2,
              }}
            >
              img
            </span>
            <span className="pin pop" style={{ left: 260, top: 56 }}>
              height &amp; width: image size
            </span>
          </span>
        </div>
        <Panel title="index.html" className="dk">
          <div className="p-6">
            <CodeX
              size={21}
              code={`<a href="/">Click here</a>\n\n<img src="diver.jpg"\n     alt="scuba diver">`}
            />
            <div className="mt-5">
              <CodeX size={27} code={`a {\n  font-size: 18px;\n}`} />
            </div>
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

const whProps: SlideDef = {
  title: "Width and height properties",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="The default box dimensions can be overwritten by the width and height properties."
      >
        Width &amp; height properties
      </Title>
      <div className="mt-24 flex flex-col gap-6">
        <Decl
          tips={false}
          prop={step === 0 ? "width" : "height"}
          value={step === 0 ? "500px" : "100px"}
          size={70}
          className="!mx-0"
        />
        <div
          className="relative rounded-2xl border-2 border-dashed border-border p-4"
          style={{ width: 1180, height: 270 }}
        >
          <span className="mono absolute right-4 top-2 text-[22px] font-bold opacity-60">
            parent · full width
          </span>
          <div
            className="grid place-items-center text-[28px] font-bold text-white transition-all duration-700"
            style={{
              marginTop: 30,
              width: step === 0 ? 500 : 500,
              height: step === 0 ? 70 : 100,
              background: BOX.content,
            }}
          >
            {step === 0 ? "width: 500px" : "height: 100px"}
          </div>
        </div>
        <Chip kind="soft">can override default dimensions or set dimensions where none exist</Chip>
      </div>
    </Slide>
  ),
};

const blockGuide: SlideDef = {
  title: "Block-level sizing guidance",
  steps: 2,
  render: (step, n) => {
    const cols = [
      {
        k: "Individual elements",
        ex: "h1   p   ul   li",
        h: "Usually do not set height, but let it be automatically determined",
        w: "Usually do not set width, which will stretch to fill the parent container",
      },
      {
        k: "Container elements",
        ex: "div   section",
        h: "Usually do not set height, but let it be automatically determined",
        w: "Depending on the layout it can be common to set a width",
      },
    ];
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title
          size="md"
          lead="Margins, paddings and font-size determine the height of block-level elements."
        >
          Block-level sizing guidance
        </Title>
        <div className="mt-8 grid grid-cols-2 gap-10">
          {cols.map((c, i) => (
            <div
              key={c.k}
              className="panel dk flex flex-col gap-4 !p-8 transition-all duration-500"
              style={{
                borderColor: step === i ? "var(--primary)" : undefined,
                opacity: step === i ? 1 : 0.4,
              }}
            >
              <span className="text-[44px] font-bold" style={{ color: i ? "#ff922b" : "#9775fa" }}>
                {c.k}
              </span>
              <span className="mono text-[30px] font-bold" style={{ color: GREEN }}>
                {c.ex}
              </span>
              <span className="mono text-[24px] font-bold" style={{ color: RED }}>
                height
              </span>
              <span className="text-[27px]">{c.h}</span>
              <span className="mono text-[24px] font-bold" style={{ color: RED }}>
                width
              </span>
              <span className="text-[27px]">{c.w}</span>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Chip kind="soft">flexibility where content better adapts to different screen sizes</Chip>
        </div>
      </Slide>
    );
  },
};

const inlineGuide: SlideDef = {
  title: "Inline-level sizing guidance",
  steps: 2,
  render: (step, n) => {
    const can = ["img", "input", "select", "textarea", "button"];
    const cant = ["span", "a", "sub", "sup"];
    const col = (title: string, list: string[], ok: boolean) => (
      <div
        className="card flex flex-col gap-4 !p-8 transition-all duration-500"
        style={{ opacity: step === 1 && !ok ? 1 : 1 }}
      >
        <span className="text-[40px] font-bold" style={{ color: ok ? "#2f9e44" : "#e03131" }}>
          {ok ? "✓" : "✕"} {title}
        </span>
        <div className="flex flex-wrap gap-3">
          {list.map((t) => (
            <span
              key={t}
              className="mono rounded-xl border-2 border-border px-5 py-2 text-[32px] font-bold"
            >
              {t}
            </span>
          ))}
        </div>
        {step === 1 && (
          <span className="text-[27px] opacity-85">
            {ok
              ? "Setting height or width adjusts the other dimension automatically to preserve the aspect ratio."
              : "Common to use padding to create space around anchor text."}
          </span>
        )}
      </div>
    );
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title size="md" lead="Width and height can be set on some inline elements but not others.">
          Inline-level sizing guidance
        </Title>
        <div className="mt-8 grid grid-cols-2 gap-10">
          {col("Can apply width & height", can, true)}
          {col("Can't apply width & height", cant, false)}
        </div>
      </Slide>
    );
  },
};

const fernlyWh: SlideDef = {
  title: "Fernly homepage — width & height",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title
        size="md"
        lead={
          [
            "The logo gets a fixed width; we will apply padding later.",
            "The illustration is given a fixed width — its height follows automatically.",
            "The call-to-action card gets a width; its height comes from content and padding.",
          ][step]
        }
      >
        Fernly homepage
      </Title>
      <QWin>
        {step === 0 && (
          <Over>
            <FernlyHero m={{ mark: ["logo"], notes: { logo: "100px" }, below: ["logo"] }} />
            <Dim x={250} y={14} len={100} label="100px" />
          </Over>
        )}
        {step === 1 && (
          <Over>
            <FernlyFeature m={{}} />
            <Dim x={965} y={172} len={280} label="width: 280px" />
          </Over>
        )}
        {step === 2 && (
          <Over>
            <FernlyCta m={{}} />
            <Dim x={370} y={40} len={760} label="width: 760px" />
            <Dim x={1160} y={56} len={214} dir="v" label="content + padding" labelSide="right" />
          </Over>
        )}
      </QWin>
    </Slide>
  ),
};

/* ================= PADDING ================= */
const padOpener: SlideDef = {
  title: "Padding",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="Padding"
      selector="padding"
      items={["what-is-padding", "longhand-shorthand", "guidance"]}
      icon={<SquareDashedBottom size={50} />}
    />
  ),
};

const padWhat: SlideDef = {
  title: "What is padding",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Padding is the space between the content of an element and its border, improving readability and visual design."
      >
        Padding
      </Title>
      {step === 0 ? (
        <div className="mt-10 flex items-end justify-center gap-24">
          {[
            { l: "padding + border", pad: 34, bor: 8 },
            { l: "content only", pad: 0, bor: 0 },
            { l: "border, no padding", pad: 0, bor: 8 },
          ].map((b) => (
            <div key={b.l} className="flex flex-col items-center gap-5">
              <BoxDiagram
                cw={150}
                ch={200}
                pad={b.pad}
                bor={b.bor}
                layers={["content", "padding", "border"]}
                text=""
                style={{ border: "none", background: "transparent" }}
              />
              <span className="mono text-[26px] font-bold opacity-80">{b.l}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 flex items-center justify-center gap-24">
          {[
            { l: "no padding", p: "0" },
            { l: "padding: 14px 34px;", p: "14px 34px" },
          ].map((b) => (
            <div key={b.l} className="flex flex-col items-center gap-6">
              <span
                className="text-[40px] font-bold text-white"
                style={{ background: "#1c7ed6", padding: b.p, borderRadius: 12 }}
              >
                Get a demo
              </span>
              <span className="mono text-[26px] font-bold opacity-80">{b.l}</span>
            </div>
          ))}
        </div>
      )}
    </Slide>
  ),
};

const padLong: SlideDef = {
  title: "Longhand padding",
  steps: 4,
  render: (step, n) => {
    const d = [
      { p: "padding-top", v: "5px", s: "t" as const, c: "#69db7c" },
      { p: "padding-right", v: "10px", s: "r" as const, c: "#cc5de8" },
      { p: "padding-bottom", v: "5px", s: "b" as const, c: "#ff922b" },
      { p: "padding-left", v: "10px", s: "l" as const, c: "#339af0" },
    ];
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead="Sets the padding on individual sides.">
          Longhand padding
        </Title>
        <div className="mt-6 grid grid-cols-[760px_1fr] gap-12">
          <div className="card grid place-items-center !p-6" style={{ background: "#fff" }}>
            <BoxDiagram
              cw={64}
              ch={32}
              k={8}
              pad={{ t: 5, r: 10, b: 5, l: 10 }}
              bor={1}
              layers={["content", "padding", "border"]}
              label="padding"
              only={d[step]!.s}
              text=""
              style={{ border: "none", background: "transparent" }}
            />
          </div>
          <div className="flex flex-col gap-3">
            {d.map((x, i) => (
              <div
                key={x.p}
                className="panel dk !px-6 !py-4 transition-all duration-500"
                style={{ borderColor: x.c, opacity: i === step ? 1 : 0.35, borderWidth: 3 }}
              >
                <span className="mono text-[32px] font-bold" style={{ color: "#74c0fc" }}>
                  {x.p}: <span style={{ color: "#8ce99a" }}>{x.v}</span>;
                </span>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
};

const SH = [
  {
    t: "All sides",
    c: "common",
    code: "padding: 20px;",
    pad: [20, 20, 20, 20],
    note: "all 4 sides",
  },
  {
    t: "Vertical & horizontal",
    c: "common",
    code: "padding: 10px 20px;",
    pad: [10, 20, 10, 20],
    note: "vertical · horizontal",
  },
  {
    t: "Top, horizontal & bottom",
    c: "uncommon",
    code: "padding: 10px 20px 5px;",
    pad: [10, 20, 5, 20],
    note: "top · horizontal · bottom",
  },
  {
    t: "Each side",
    c: "kind of common",
    code: "padding: 10px 20px 5px 15px;",
    pad: [10, 20, 5, 15],
    note: "top · right · bottom · left",
  },
];
const padShort: SlideDef = {
  title: "Shorthand padding",
  steps: 4,
  render: (step, n) => {
    const s = SH[step]!;
    const [t, r, b, l] = s.pad as [number, number, number, number];
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title size="md" lead="Sets the padding on all sides at once.">
          Shorthand padding
        </Title>
        <div className="mt-6 grid grid-cols-[1fr_640px] gap-10">
          <div className="grid grid-cols-2 gap-5">
            {SH.map((x, i) => (
              <div
                key={x.code}
                className="card flex flex-col gap-3 !p-6 transition-all duration-500"
                style={{
                  opacity: i === step ? 1 : 0.35,
                  borderColor: i === step ? "var(--primary)" : undefined,
                }}
              >
                <span
                  className="mono text-[22px] font-bold"
                  style={{ color: i < 2 ? "#2f9e44" : "#e8590c" }}
                >
                  {x.c}
                </span>
                <span className="text-[28px] font-bold">{x.t}</span>
                <span className="mono text-[26px] font-bold" style={{ color: "#1c7ed6" }}>
                  {x.code}
                </span>
                <span className="mono text-[21px] opacity-70">{x.note}</span>
              </div>
            ))}
          </div>
          <div className="card grid place-items-center !p-6" style={{ background: "#fff" }}>
            <BoxDiagram
              cw={70}
              ch={30}
              k={5}
              pad={{ t, r, b, l }}
              layers={["content", "padding"]}
              label="padding"
              text=""
              style={{ border: "none", background: "transparent" }}
            />
          </div>
        </div>
      </Slide>
    );
  },
};

/** Real-looking element with its padding painted green around purple content. */
function PadEl({
  pad,
  children,
  w,
  h,
  radius = 0,
  bg = BOX.content,
  line = "#ff6b6b",
}: {
  pad: string;
  children?: React.ReactNode;
  w?: number;
  h?: number;
  radius?: number;
  bg?: string;
  line?: string;
}) {
  return (
    <div
      style={{
        padding: pad,
        background: "#69db7c",
        border: `4px solid ${line}`,
        borderRadius: radius,
        display: "inline-block",
      }}
    >
      <div
        className="grid place-items-center"
        style={{ width: w, height: h, background: bg, color: "#fff", fontWeight: 700 }}
      >
        {children}
      </div>
    </div>
  );
}

const padGuide: SlideDef = {
  title: "Padding guidance",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          [
            "Commonly used in buttons and text callouts to improve readability.",
            "Commonly used on cards.",
            "Commonly used on inputs.",
          ][step]
        }
      >
        Padding guidance
      </Title>
      <div
        className="mt-8 card grid place-items-center !p-8 !text-ink"
        style={{ background: "#fff", height: 470 }}
      >
        {step === 0 && (
          <div className="flex items-center gap-12">
            <PadEl pad="18px 34px" radius={10} w={150} h={30} />
            <PadEl pad="18px 34px" radius={10} w={150} h={30} />
            <div className="flex flex-col gap-1">
              <span className="mono text-[22px] font-bold" style={{ color: "#2f9e44" }}>
                callout
              </span>
              <PadEl pad="22px 30px" w={330} h={70} />
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="flex gap-10">
            {[0, 1, 2].map((i) => (
              <PadEl key={i} pad="34px" radius={14} w={250} h={190} />
            ))}
          </div>
        )}
        {step === 2 && (
          <div className="flex items-center gap-8">
            <PadEl pad="18px 22px" w={560} h={34} />
            <PadEl pad="18px 30px" radius={10} w={120} h={34} bg="#cc5de8">
              Subscribe
            </PadEl>
          </div>
        )}
      </div>
      <div className="mt-5 flex gap-4">
        <Chip kind="soft">padding</Chip>
        <Chip kind="soft">border</Chip>
        <Chip kind="soft">content</Chip>
      </div>
    </Slide>
  ),
};

const fernlyPad: SlideDef = {
  title: "Fernly homepage — padding",
  steps: 3,
  render: (step, n) => {
    const m: Marks[] = [
      {
        mark: ["span", "login", "register", "start", "more"],
        notes: { span: "padding", register: "padding", start: "padding" },
        below: ["start"],
      },
      { mark: ["head"], notes: { head: "padding" }, below: ["head"] },
      { mark: ["ctab"], notes: { ctab: "padding" }, below: ["ctab"] },
    ];
    return (
      <Slide tone="light" module="fernly-homepage" n={n}>
        <Title
          size="md"
          lead={
            [
              "Buttons and the highlighted span get padding around their text.",
              "The highlight on the headline needs padding so the color has room to breathe.",
              "The call-to-action button gets generous padding.",
            ][step]
          }
        >
          Fernly homepage
        </Title>
        <QWin>
          {step === 0 && <FernlyHero m={m[0]!} />}
          {step === 1 && <FernlyFeature m={m[1]!} />}
          {step === 2 && <FernlyCta m={m[2]!} />}
        </QWin>
      </Slide>
    );
  },
};

export const BATCH3_BOX_B: SlideDef[] = [
  whOpener,
  eachBox,
  blockDefault,
  inlineDefault,
  whProps,
  blockGuide,
  inlineGuide,
  fernlyWh,
  padOpener,
  padWhat,
  padLong,
  padShort,
  padGuide,
  fernlyPad,
];

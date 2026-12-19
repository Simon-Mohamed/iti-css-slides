import { Circle, Frame } from "lucide-react";
import { Chip, Decl, Panel, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";
import { BOX, BoxDiagram, RadiusDemo } from "./kit3";
import { FernlyCta, FernlyFeature, FernlyHero } from "./mocks";
import { Win } from "./kit";

const MOD = "css-box-model";

function QWin({ children }: { children: React.ReactNode }) {
  return (
    <Win url="fernly.app" className="absolute bottom-0 left-0" style={{ width: 1500, height: 572 }}>
      <div className="relative" style={{ width: 1500, height: 520 }}>
        {children}
      </div>
    </Win>
  );
}

/* ---------- Border ---------- */
const borOpener: SlideDef = {
  title: "Border",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="Border"
      selector="border"
      items={["what-is-border", "longhand-shorthand", "guidance"]}
      icon={<Frame size={50} />}
    />
  ),
};

const borWhat: SlideDef = {
  title: "What is border",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="A border is a line around the element, and it is still part of the element."
      >
        Border
      </Title>
      {step === 0 ? (
        <div className="mt-12 flex items-center justify-center gap-24">
          <div
            className="grid place-items-center text-[34px] font-bold text-white"
            style={{
              width: 460,
              height: 260,
              background: BOX.content,
              border: "10px solid #ff6b6b",
            }}
          >
            a line around the element
          </div>
          <div className="flex flex-col gap-3">
            <Chip kind="soft">border → line around the element</Chip>
            <Chip kind="soft">still part of the element</Chip>
          </div>
        </div>
      ) : (
        <div className="mt-8 flex items-center justify-center gap-16">
          <div className="card grid place-items-center !p-8" style={{ background: "#fff" }}>
            <BoxDiagram
              cw={110}
              ch={50}
              k={4}
              pad={14}
              bor={10}
              layers={["content", "padding", "border"]}
              text="content"
            />
          </div>
          <div className="flex flex-col gap-3">
            <Chip kind="solid">border: outside the padding</Chip>
            <Chip kind="soft">adds to the element&apos;s total size</Chip>
          </div>
        </div>
      )}
    </Slide>
  ),
};

const STYLES = ["dotted", "dashed", "solid", "double"] as const;
const borLong: SlideDef = {
  title: "Longhand border",
  steps: 3,
  render: (step, n) => {
    const d = [
      {
        p: "border-width",
        v: "5px",
        def: "0px",
        vals: "px · em · rem",
      },
      { p: "border-style", v: "solid", def: "none", vals: "dotted · dashed · solid · double" },
      { p: "border-color", v: "red", def: "element color", vals: "rgb · hex" },
    ][step]!;
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead="A border needs a width, a style and a color.">
          Longhand border
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_700px] gap-10">
          <div className="flex flex-col gap-6">
            <Decl tips={false} prop={d.p} value={d.v} size={62} className="!mx-0" />
            <div className="flex flex-wrap gap-3">
              <Chip kind="soft">default: {d.def}</Chip>
              <Chip kind="solid">{d.vals}</Chip>
            </div>
            {step === 1 ? (
              <div className="grid grid-cols-2 gap-5">
                {STYLES.map((s) => (
                  <div key={s} className="flex flex-col items-center gap-2">
                    <div
                      className="w-full"
                      style={{ height: 130, background: "#fff", border: `9px ${s} #ff6b6b` }}
                    />
                    <span className="mono text-[26px] font-bold">{s}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-10">
                <div
                  className="grid place-items-center text-[28px] font-bold"
                  style={{
                    width: 380,
                    height: 190,
                    background: "#fff",
                    color: "#212529",
                    border: step === 0 ? "5px solid #212529" : "8px solid red",
                  }}
                >
                  {step === 0 ? "5px" : "red"}
                </div>
              </div>
            )}
          </div>
          <Panel title="app.css" className="dk">
            <div className="p-6">
              <CodeX
                size={30}
                lh={1.4}
                code={`.box {\n  border-width: 5px;${step > 0 ? "\n  border-style: solid;" : ""}${step > 1 ? "\n  border-color: red;" : ""}\n}`}
              />
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

const borShort: SlideDef = {
  title: "Shorthand border",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Sets the width, style and color in a single declaration.">
        Shorthand border
      </Title>
      <div className="mt-14 flex flex-col items-start gap-10">
        <Decl tips={false} prop="border" value="5px solid red" size={84} className="!mx-0" />
        <div className="flex gap-4">
          <Chip kind="soft">width</Chip>
          <Chip kind="soft">style</Chip>
          <Chip kind="soft">color</Chip>
          <Chip kind="good">very common</Chip>
        </div>
        <div
          className="h-[170px] w-[420px]"
          style={{ border: "5px solid red", background: "#fff" }}
        />
      </div>
    </Slide>
  ),
};

const borSides: SlideDef = {
  title: "Individual border sides",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Each side can be given its own border.">
        Individual sides
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_760px] gap-10">
        <div className="card grid place-items-center" style={{ background: "#fff", height: 470 }}>
          <div
            style={{
              width: 540,
              height: 320,
              background: "#f1f3f5",
              borderTop: "6px solid purple",
              borderRight: "2px dashed blue",
              borderBottom: "1px dotted red",
              borderLeft: "10px double green",
            }}
          />
        </div>
        <Panel title="app.css" className="dk">
          <div className="p-6">
            <CodeX
              size={29}
              lh={1.45}
              code={`border-top: 6px solid purple;\nborder-right: 2px dashed blue;\nborder-bottom: 1px dotted red;\nborder-left: 10px double green;`}
            />
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

const borGuide: SlideDef = {
  title: "Border guidance",
  steps: 4,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          [
            "Commonly used to group related content into cards.",
            "Commonly used to separate sections.",
            "Commonly used on outline buttons.",
            "Commonly used to pair a filled button with an outline button.",
          ][step]
        }
      >
        Border guidance
      </Title>
      <div
        className="card mt-8 grid place-items-center !p-8"
        style={{ height: 470, background: "#fff" }}
      >
        {step === 0 && (
          <div className="flex gap-8">
            {["Starter", "Team", "Scale"].map((t) => (
              <div
                key={t}
                className="flex flex-col gap-3 rounded-xl p-7"
                style={{ width: 300, height: 260, border: "2px solid #ced4da" }}
              >
                <span className="text-[36px] font-bold">{t}</span>
                <span className="text-[22px] opacity-70">Everything you need to get going.</span>
              </div>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="flex w-[1100px] flex-col">
            {["Features", "Pricing", "Customers"].map((t) => (
              <div
                key={t}
                className="py-6 text-[34px] font-bold"
                style={{ borderBottom: "2px solid #ced4da" }}
              >
                {t}
              </div>
            ))}
          </div>
        )}
        {step === 2 && (
          <span
            className="text-[38px] font-bold"
            style={{
              padding: "16px 40px",
              border: "3px solid #1c7ed6",
              color: "#1c7ed6",
              borderRadius: 10,
            }}
          >
            Learn more
          </span>
        )}
        {step === 3 && (
          <div className="flex gap-6">
            <span
              className="text-[38px] font-bold text-white"
              style={{
                padding: "16px 40px",
                background: "#1c7ed6",
                border: "3px solid #1c7ed6",
                borderRadius: 10,
              }}
            >
              Get started
            </span>
            <span
              className="text-[38px] font-bold"
              style={{
                padding: "16px 40px",
                border: "3px solid #1c7ed6",
                color: "#1c7ed6",
                borderRadius: 10,
              }}
            >
              Learn more
            </span>
          </div>
        )}
      </div>
    </Slide>
  ),
};

const fernlyBorder: SlideDef = {
  title: "Fernly homepage — border",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="fernly-homepage" n={n}>
      <Title size="md" lead="The secondary buttons use a border instead of a filled background.">
        Fernly homepage
      </Title>
      <QWin>
        <FernlyHero
          m={{
            mark: ["login", "more"],
            notes: { login: "border", more: "border" },
            below: ["more"],
          }}
        />
      </QWin>
    </Slide>
  ),
};

/* ---------- Border radius ---------- */
const radOpener: SlideDef = {
  title: "Border radius",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Box Model"
      title="Border radius"
      selector="border-radius"
      items={["property", "pills-circles", "guidance"]}
      icon={<Circle size={50} />}
    />
  ),
};

const radProp: SlideDef = {
  title: "border-radius property",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Rounds the corners of an element.">
        Border radius
      </Title>
      <div className="mt-10 flex flex-col gap-8">
        <Decl tips={false} prop="border-radius" value="12px" size={84} className="!mx-0" />
        <div className="flex gap-3">
          {["px", "em", "rem", "%"].map((u) => (
            <Chip key={u} kind={u === "px" ? "solid" : "soft"}>
              {u}
            </Chip>
          ))}
        </div>
        {step === 1 && (
          <div className="flex gap-12">
            <div className="flex flex-col items-center gap-3">
              <div style={{ width: 360, height: 210, background: BOX.content }} />
              <span className="mono text-[24px] font-bold opacity-80">no border-radius</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div style={{ width: 360, height: 210, background: BOX.content, borderRadius: 12 }} />
              <span className="mono text-[24px] font-bold opacity-80">border-radius: 12px</span>
            </div>
          </div>
        )}
      </div>
    </Slide>
  ),
};

const radHow: SlideDef = {
  title: "How border-radius works",
  steps: 3,
  render: (step, n) => {
    const r = [10, 20, 60][step]!;
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title size="md" lead="Each corner is cut with a circle whose radius is the value you set.">
          How border radius works
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_640px] gap-10">
          <div className="card grid place-items-center" style={{ height: 480, background: "#fff" }}>
            <div style={{ transform: "scale(1.7)", transformOrigin: "center" }}>
              <RadiusDemo
                w={270}
                h={160}
                r={r / 1.7}
                mode={step === 2 ? "round" : "cut"}
                showR={false}
              />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <Decl tips={false} prop="border-radius" value={`${r}px`} size={50} className="!mx-0" />
            <Chip kind="soft">bigger radius → rounder corner</Chip>
          </div>
        </div>
      </Slide>
    );
  },
};

const radPills: SlideDef = {
  title: "Pills",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Half the height makes a pill shape.">
        Pills
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_700px] gap-10">
        <div className="grid place-items-center">
          <div
            className="grid place-items-center text-[32px] font-bold text-white transition-all duration-700"
            style={{
              width: 400,
              height: 200,
              background: BOX.content,
              borderRadius: step === 0 ? 0 : 100,
            }}
          >
            200 × 100
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <Panel title="app.css" className="dk">
            <div className="p-6">
              <CodeX
                size={30}
                lh={1.4}
                code={`.pill {\n  width: 200px;\n  height: 100px;${step ? "\n  border-radius: 50px;" : ""}\n}`}
              />
            </div>
          </Panel>
          {step === 1 && <Chip kind="solid">50px = half of the 100px height</Chip>}
        </div>
      </div>
    </Slide>
  ),
};

const radCircle: SlideDef = {
  title: "Circles",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Half the width and height of a square makes a circle.">
        Circles
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_700px] gap-10">
        <div className="grid place-items-center">
          <div
            className="transition-all duration-700"
            style={{
              width: 300,
              height: 300,
              background: BOX.content,
              borderRadius: step === 0 ? 0 : 150,
            }}
          />
        </div>
        <div className="flex flex-col gap-6">
          <Panel title="app.css" className="dk">
            <div className="p-6">
              <CodeX
                size={30}
                lh={1.4}
                code={`.circle {\n  width: 100px;\n  height: 100px;${step ? "\n  border-radius: 50px;" : ""}\n}`}
              />
            </div>
          </Panel>
          {step === 1 && <Chip kind="solid">50px = half of 100px</Chip>}
        </div>
      </div>
    </Slide>
  ),
};

const radGuide: SlideDef = {
  title: "Border radius guidance",
  steps: 4,
  render: (step, n) => {
    const g = [
      { r: 0, t: "Square corners feel more formal." },
      { r: 14, t: "Rounding the corners feels friendlier." },
      { r: 999, t: "Full rounding feels playful." },
      { r: 14, t: "Keep the amount of rounding consistent across the design." },
    ][step]!;
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead={g.t}>
          Border radius guidance
        </Title>
        <div
          className="card mt-8 grid place-items-center !p-8"
          style={{ height: 470, background: "#fff" }}
        >
          <div className="flex items-center gap-10">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="text-[36px] font-bold text-white"
                style={{
                  padding: "18px 44px",
                  background: step === 3 ? "#1c7ed6" : ["#1c7ed6", "#1c7ed6", "#1c7ed6"][i],
                  borderRadius: step === 3 ? 14 : g.r,
                }}
              >
                {["Get started", "Sign in", "Learn more"][i]}
              </span>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
};

const fernlyRadius: SlideDef = {
  title: "Fernly homepage — border radius",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title
        size="md"
        lead={
          [
            "Buttons get slightly rounded corners.",
            "The highlighted phrase is rounded too.",
            "The call-to-action card and its button share the same rounding.",
          ][step]
        }
      >
        Fernly homepage
      </Title>
      <QWin>
        {step === 0 && (
          <FernlyHero
            m={{
              mark: ["login", "register", "start", "more"],
              notes: { register: "border-radius", start: "border-radius" },
              below: ["start"],
            }}
          />
        )}
        {step === 1 && (
          <FernlyFeature
            m={{ mark: ["head"], notes: { head: "border-radius" }, below: ["head"] }}
          />
        )}
        {step === 2 && (
          <FernlyCta m={{ mark: ["ctab"], notes: { ctab: "border-radius" }, below: ["ctab"] }} />
        )}
      </QWin>
    </Slide>
  ),
};

export const BATCH3_BOX_C: SlideDef[] = [
  borOpener,
  borWhat,
  borLong,
  borShort,
  borSides,
  borGuide,
  fernlyBorder,
  radOpener,
  radProp,
  radHow,
  radPills,
  radCircle,
  radGuide,
  fernlyRadius,
];

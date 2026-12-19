import { PaintBucket } from "lucide-react";
import { Chip, Decl, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { SectionOpener2 } from "./kit2";
import { BOX, BoxDiagram, Poster } from "./kit3";
import type { Layer } from "./kit3";
import { FernlyCta, FernlyFeature, FernlyHero } from "./mocks";
import { Ledgerly } from "./mocks2";

const MOD = "css-box-model";
const RED = "oklch(0.8 0.15 25)";

/* ================= CSS PROPERTIES OVERVIEW ================= */
const FAMILIES = [
  {
    k: "Content",
    sub: "inside the box",
    items: ["font-size", "font-weight", "background-color"],
    c: "#9775fa",
  },
  {
    k: "Box",
    sub: "the box itself",
    items: ["width & height", "border", "margin"],
    c: "#ff6b6b",
  },
  { k: "Layout", sub: "where boxes go", items: ["flexbox", "grid", "position"], c: "#339af0" },
];
const propsOverview: SlideDef = {
  title: "CSS properties",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "CSS properties fall into three families."
            : "In this module we focus on the box itself."
        }
      >
        CSS properties
      </Title>
      <div className="mt-10 grid grid-cols-3 gap-8">
        {FAMILIES.map((f) => {
          const hot = step === 1 && f.k === "Box";
          return (
            <div
              key={f.k}
              className="panel dk flex min-h-[470px] flex-col gap-5 !p-9 transition-all duration-500"
              style={{
                borderColor: hot ? f.c : undefined,
                boxShadow: hot ? `0 0 0 5px ${f.c}55` : undefined,
                opacity: step === 1 && !hot ? 0.4 : 1,
                transform: hot ? "translateY(-12px)" : "none",
              }}
            >
              <span className="text-[56px] font-bold" style={{ color: f.c }}>
                {f.k}
              </span>
              <span className="mono text-[28px] font-bold opacity-80">{f.sub}</span>
              <div className="mt-2 flex flex-col gap-3">
                {f.items.map((i) => (
                  <span key={i} className="mono text-[30px] opacity-90">
                    {i}
                  </span>
                ))}
              </div>
              {hot && (
                <span className="mono mt-auto w-fit rounded-full bg-primary px-5 py-2 text-[24px] font-bold text-white">
                  this module
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Slide>
  ),
};

/* ================= BOX MODEL INTRO ================= */
const rectBoxes: SlideDef = {
  title: "Elements are rectangular boxes",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="All HTML elements are treated as rectangular boxes.">
        The CSS box model
      </Title>
      <Win
        url="ledgerly.example"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 612 }}
      >
        <Ledgerly
          m={{
            mark: ["logo", "head", "sub", "input", "cta"],
            notes: { head: "box", cta: "box", logos: "box" },
            below: ["input"],
          }}
        />
      </Win>
    </Slide>
  ),
};

const ownProps: SlideDef = {
  title: "Each box has its own properties",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Each box has its own set of properties that control its spacing and edges."
      >
        The CSS box model
      </Title>
      {step === 0 ? (
        <div className="mt-8 grid grid-cols-[760px_1fr] gap-12">
          <div
            className="card flex flex-col gap-0 !p-8 !text-ink"
            style={{ background: "#f4f0ff" }}
          >
            <span className="mono text-[22px] font-bold text-[#c2255c]">h2</span>
            <span className="block h-[44px] rounded-md" style={{ background: BOX.content }} />
            <span className="relative my-3 flex items-center gap-3">
              <span className="mono w-[28px] text-[22px] font-bold text-[#c2255c]">p</span>
              <span
                className="block h-[34px] flex-1 rounded-md"
                style={{ background: BOX.content }}
              />
            </span>
            <div className="mt-6 flex items-center gap-4">
              <span className="mono text-[22px] font-bold text-[#17803a]">a</span>
              {["#3b5bdb", "#e5dbff"].map((bg, i) => (
                <span
                  key={bg}
                  className="grid place-items-center rounded-lg"
                  style={{
                    width: 150,
                    height: 54,
                    background: bg,
                    border: i ? "3px solid #3b5bdb" : "none",
                  }}
                >
                  <span
                    className="block h-[12px] w-[70px] rounded"
                    style={{ background: BOX.content }}
                  />
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <Chip kind="solid">space between boxes</Chip>
            <Chip kind="soft">space between content and border</Chip>
            <Chip kind="soft">the border itself</Chip>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-[860px_1fr] gap-12">
          <div className="card grid place-items-center !p-6" style={{ background: "#fff" }}>
            <BoxDiagram cw={340} ch={110} pad={36} bor={8} mar={44} text="div" />
          </div>
          <div className="flex flex-col justify-center gap-6">
            <Chip kind="solid">margin → space between boxes</Chip>
            <Chip kind="soft">padding → space between content and border</Chip>
            <Chip kind="soft">border → the edge of the box</Chip>
          </div>
        </div>
      )}
    </Slide>
  ),
};

const ANAT: { k: Layer; t: string; d: string }[] = [
  { k: "content", t: "Content", d: "text, images, links, forms, etc." },
  { k: "padding", t: "Padding", d: "space between content and border — still part of the element" },
  { k: "border", t: "Border", d: "a line around the element — still part of the element" },
  { k: "margin", t: "Margin", d: "space outside the element, separating it from other elements" },
];
const anatomy: SlideDef = {
  title: "Box model anatomy",
  steps: 5,
  render: (step, n) => {
    const layers: Layer[] =
      step === 0 ? ["content", "padding", "border", "margin"] : [ANAT[step - 1]!.k];
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead="Every box is built from four layers, from the inside out.">
          The CSS box model
        </Title>
        <div className="mt-6 grid grid-cols-[840px_1fr] gap-10">
          <div className="card grid place-items-center !p-4" style={{ background: "#fff" }}>
            <BoxDiagram cw={330} ch={92} pad={42} bor={12} mar={54} layers={layers} k={0.95} />
          </div>
          <div className="flex flex-col gap-3">
            {ANAT.map((a, i) => (
              <div
                key={a.k}
                className="panel dk !px-6 !py-3 transition-all duration-500"
                style={{
                  borderColor: step === i + 1 || step === 0 ? BOX[a.k] : undefined,
                  opacity: step === 0 || step === i + 1 ? 1 : 0.3,
                }}
              >
                <span className="text-[32px] font-bold" style={{ color: BOX[a.k] }}>
                  {a.t}
                </span>
                <p className="text-[23px] leading-tight opacity-85">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
};

const posters: SlideDef = {
  title: "Box model in the wild",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          [
            "Think of each element as a framed picture: the picture is the content.",
            "Padding is the mat inside the frame; the border is the frame itself.",
            "Margin is the gap between frames on the wall.",
          ][step]
        }
      >
        The CSS box model
      </Title>
      <div
        className="mt-12 flex items-end justify-center"
        style={{ gap: step === 2 ? 130 : 40, transition: "gap .6s" }}
      >
        {[
          { t: "Sunrise", h: 20 },
          { t: "Cityscape", h: 190 },
          { t: "Forest", h: 320 },
        ].map((p) => (
          <div key={p.t} className="flex flex-col items-center gap-4">
            <Poster
              w={260}
              h={330}
              hue={p.h}
              title={p.t}
              pad={step >= 1 ? 26 : 0}
              bor={step >= 1 ? 12 : 0}
            />
            <span className="mono text-[26px] font-bold" style={{ color: BOX.content }}>
              {step === 0 ? "content" : step === 1 ? "padding + border" : "margin ↔"}
            </span>
          </div>
        ))}
      </div>
    </Slide>
  ),
};

/* ================= BACKGROUND COLOR ================= */
const bgOpener: SlideDef = {
  title: "Background color",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="Background color"
      selector="background-color"
      items={["property", "guidance", "vs-color"]}
      icon={<PaintBucket size={50} />}
    />
  ),
};

const bgProp: SlideDef = {
  title: "Background color property",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Sets the background color of an element and applies to the content and any padding."
      >
        Background color property
      </Title>
      {step === 0 ? (
        <div className="mt-12 flex items-center justify-center gap-24">
          <div
            className="relative"
            style={{
              width: 780,
              height: 320,
              background: "#339af0",
              border: "10px solid #ff6b6b",
            }}
          >
            <span className="absolute" style={{ inset: 56, border: "3px dashed #ffffff88" }} />
            <span className="mono absolute left-3 top-2 text-[22px] font-bold text-white">
              padding
            </span>
            <span className="mono absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[26px] font-bold text-white">
              content
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <Chip kind="solid">background → content + padding</Chip>
            <Chip kind="soft">the border has its own color</Chip>
          </div>
        </div>
      ) : (
        <div className="mt-14 flex flex-col items-center gap-12">
          <Decl prop="background-color" value="#339af0" size={72} />
          <div className="flex items-center gap-6">
            <span className="mono text-[28px] font-bold opacity-70">values</span>
            {["rgb", "rgba", "hex", "hsl"].map((v) => (
              <span
                key={v}
                className="mono rounded-2xl border-2 px-8 py-3 text-[34px] font-bold transition-all duration-500"
                style={{
                  borderColor: step === 2 && v === "hex" ? "var(--primary)" : "oklch(1 0 0 / .3)",
                  background: step === 2 && v === "hex" ? "var(--primary)" : "transparent",
                  opacity: step === 2 && v !== "hex" ? 0.45 : 1,
                }}
              >
                {v}
              </span>
            ))}
          </div>
          {step === 2 && <Chip kind="solid">hex is the most commonly used</Chip>}
        </div>
      )}
    </Slide>
  ),
};

/** Wireframe page used by the guidance slide (original, no brand). */
function Wire({ step }: { step: number }) {
  const on = (a: number, b: number) => step >= a && step <= b;
  const ring = (hot: boolean): React.CSSProperties =>
    hot ? { outline: "5px solid #ff6b6b", outlineOffset: 3 } : {};
  return (
    <div
      className="relative overflow-hidden rounded-2xl border-2 border-border"
      style={{
        width: 1100,
        height: 560,
        background: step === 0 ? "#e7f5ff" : "#fff",
        transition: "background .6s",
      }}
    >
      <div
        className="flex items-center justify-between px-8"
        style={{ height: 64, background: "#0b3d2e", ...ring(step === 1) }}
      >
        <span className="text-[26px] font-bold text-white">Paylane</span>
        <span className="flex gap-6 text-[18px] text-white/80">
          <span>Cards</span>
          <span>Pricing</span>
        </span>
      </div>
      <div
        className="px-8 pt-6"
        style={{ height: 230, background: "#145a43", ...ring(step === 1) }}
      >
        <span className="block text-[44px] font-bold leading-tight text-white">
          Business spend,
          <br />
          reinvented.
        </span>
        <span
          className="mt-4 inline-block rounded-full px-6 py-2 text-[20px] font-bold"
          style={{ background: "#38d9a9", color: "#0b3d2e", ...ring(step === 2) }}
        >
          Get a demo
        </span>
      </div>
      <div className="px-8 pt-5">
        <span className="text-[24px] font-bold text-black">Finance teams love Paylane</span>
        <div className="mt-4 flex gap-5">
          {["Magdalena V.", "Samir H.", "Rhea K."].map((t) => (
            <div
              key={t}
              className="flex-1 rounded-xl p-4"
              style={{
                background: step === 2 ? "#f1f3f5" : "#fff",
                border: "1px solid #dee2e6",
                ...ring(step === 2),
              }}
            >
              <span className="block h-[10px] w-[90%] rounded bg-[#ced4da]" />
              <span className="mt-2 block h-[10px] w-[70%] rounded bg-[#ced4da]" />
              <span className="mono mt-3 block text-[16px] text-[#495057]">{t}</span>
            </div>
          ))}
        </div>
      </div>
      {on(1, 1) && (
        <>
          <span className="pin pop" style={{ right: 20, top: 14 }}>
            nav
          </span>
          <span className="pin pop" style={{ right: 20, top: 120 }}>
            hero section
          </span>
          <span className="pin pop" style={{ right: 20, top: 330 }}>
            testimonial section
          </span>
        </>
      )}
      {step === 2 && (
        <>
          <span className="pin pop" style={{ left: 300, top: 214 }}>
            button
          </span>
          <span className="pin pop" style={{ right: 20, top: 330 }}>
            cards
          </span>
        </>
      )}
    </div>
  );
}
const bgGuide: SlideDef = {
  title: "Background color guidance",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          [
            "Sometimes used to set the background color of the entire page.",
            "Commonly used to set the background color of page sections.",
            "Commonly used in components — reusable UI like cards and buttons.",
          ][step]
        }
      >
        Background color guidance
      </Title>
      <div className="mt-8 grid grid-cols-[1100px_1fr] gap-10">
        <Wire step={step} />
        <div className="flex flex-col justify-center gap-5">
          <Chip kind={step === 0 ? "solid" : "soft"}>entire page</Chip>
          <Chip kind={step === 1 ? "solid" : "soft"}>page sections</Chip>
          <Chip kind={step === 2 ? "solid" : "soft"}>components</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const colorVsBg: SlideDef = {
  title: "Color vs background color",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Two properties, two different targets.">
        Color vs. background color
      </Title>
      <div className="mt-8 grid grid-cols-2 gap-10">
        {[
          { h: "color", d: "applies to text elements", code: "color: #339af0;", demo: "text" },
          {
            h: "background-color",
            d: "applies to the background of an element",
            code: "background-color: #339af0;",
            demo: "bg",
          },
        ].map((c) => (
          <div key={c.h} className="panel dk flex flex-col gap-6 !p-9">
            <span className="mono text-[44px] font-bold" style={{ color: RED }}>
              {c.h}
            </span>
            <span className="text-[30px] opacity-85">{c.d}</span>
            <span className="mono text-[34px] font-bold">{c.code}</span>
            <div
              className="grid h-[170px] place-items-center rounded-2xl text-[52px] font-bold transition-all duration-700"
              style={{
                background: step === 1 ? (c.demo === "bg" ? "#339af0" : "#fff") : "#2a2a2e",
                color: step === 1 ? (c.demo === "bg" ? "#fff" : "#339af0") : "#777",
              }}
            >
              Hello
            </div>
          </div>
        ))}
      </div>
    </Slide>
  ),
};

/* Fernly homepage */
const fernlyBg: SlideDef = {
  title: "Fernly homepage — background color",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title
        size="md"
        lead={
          [
            "The highlight and both button pairs use background-color.",
            "The orange highlight is a background on an inline span.",
            "The call-to-action card and its button each have a background.",
          ][step]
        }
      >
        Fernly homepage
      </Title>
      <Win
        url="fernly.app"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 572 }}
      >
        {step === 0 && (
          <FernlyHero
            m={{
              mark: ["span", "login", "register", "start", "more"],
              notes: { span: "highlight", register: "buttons", start: "buttons" },
              below: ["start"],
            }}
          />
        )}
        {step === 1 && (
          <FernlyFeature m={{ mark: ["head"], notes: { head: "highlight" }, below: ["head"] }} />
        )}
        {step === 2 && (
          <FernlyCta
            m={{ mark: ["ctah", "ctab"], notes: { ctah: "card", ctab: "button" }, below: ["ctab"] }}
          />
        )}
      </Win>
    </Slide>
  ),
};

export const BATCH3_BOX_A: SlideDef[] = [
  propsOverview,
  rectBoxes,
  ownProps,
  anatomy,
  posters,
  bgOpener,
  bgProp,
  bgGuide,
  colorVsBg,
  fernlyBg,
];

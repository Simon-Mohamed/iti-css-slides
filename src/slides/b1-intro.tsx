import {
  Braces,
  Type,
  MousePointerClick,
  SquareDashed,
  Ruler,
  Calculator,
  Rows3,
  LayoutGrid,
  Smartphone,
  MapPin,
  Layers,
  Wind,
  Image as ImageIcon,
  WrapText,
} from "lucide-react";
import {
  Arrow,
  Chip,
  Code,
  Cascade,
  ModuleOpener,
  Panel,
  Pin,
  SectionOpener,
  Slide,
  Title,
  Win,
  Fit,
} from "./kit";
import { LAND } from "./lec-new";
import type { SlideDef } from "./kit";
import { DanPage, FernlyHero } from "./mocks";
import type { DanStage } from "./mocks";

export const MODULES = [
  { n: "01", name: "Introduction to CSS", Icon: Braces },
  { n: "02", name: "CSS Text", Icon: Type },
  { n: "03", name: "CSS Selectors", Icon: MousePointerClick },
  { n: "04", name: "CSS Box Model", Icon: SquareDashed },
  { n: "05", name: "CSS Units", Icon: Ruler },
  { n: "06", name: "CSS Functions", Icon: Calculator },
  { n: "07", name: "Flexbox", Icon: Rows3 },
  { n: "08", name: "CSS Grid", Icon: LayoutGrid },
  { n: "09", name: "Responsive Design", Icon: Smartphone },
  { n: "10", name: "Positioning", Icon: MapPin },
  { n: "11", name: "Shadows & Transitions", Icon: Layers },
  { n: "12", name: "CSS Frameworks", Icon: Wind },
];
const ICON = 64;

const coverChips: { t: string; x: number; y: number; d: number }[] = [
  { t: "color", x: 1000, y: 120, d: 0 },
  { t: "margin", x: 1710, y: 300, d: 1.2 },
  { t: "flex", x: 1040, y: 820, d: 2.1 },
  { t: "grid", x: 1740, y: 760, d: 0.7 },
  { t: "font-size", x: 1480, y: 90, d: 1.8 },
];

const cover: SlideDef = {
  title: "CSS — Presentation slides",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="red" module="iti-css-course" n={n} bare>
      {/* soft light orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[760px] w-[760px] rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-52 left-[420px] h-[620px] w-[620px] rounded-full bg-black/20 blur-3xl" />
      </div>

      <div className="absolute left-[150px] top-[200px] z-10">
        <div className="kick opacity-90">ITI Menoufia · Presentation slides</div>
        <div className="relative mt-2">
          <div
            className="slide-title-xl"
            style={{
              fontSize: 380,
              lineHeight: 0.85,
              textShadow: "16px 16px 0 rgba(255,255,255,.16), 32px 32px 0 rgba(255,255,255,.08)",
            }}
          >
            CSS
          </div>
        </div>
        <p className="mt-14 w-[820px] text-[44px] font-semibold leading-tight">
          Cascading Style Sheets, from first rule to layout.
        </p>
        <div className="mt-8 flex gap-4">
          {["Selectors", "Box model", "Layout"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/40 px-6 py-2 font-mono text-[24px] font-bold"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* the same page, before and after CSS */}
      <div className="absolute right-[170px] top-[160px] z-10 w-[640px]">
        <div className="loop-bob">
          <Panel
            title="course.css"
            className="dk absolute left-[270px] top-[500px] z-20 w-[400px]"
            style={{ transform: "rotate(2deg)" }}
          >
            <div className="p-7">
              <Code
                size={26}
                code={`h1 {\n  color: #e0393e;\n  font-size: 62px;\n}`}
                className="type-in"
              />
            </div>
          </Panel>
          <div
            className="relative z-10 overflow-hidden rounded-[26px] bg-white shadow-[0_50px_100px_-30px_rgba(0,0,0,.55)]"
            style={{ width: 600, height: 600, marginLeft: 0 }}
          >
            <div className="flex h-[56px] items-center gap-3 bg-[#f0eded] px-6">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span className="font-mono text-[18px] font-bold text-[#8a8484]">index.html</span>
            </div>
            {/* after: styled */}
            <div className="loop-morph-in absolute inset-x-0 bottom-0 top-[56px] bg-[#fff8f1] p-9">
              <div
                className="h-[210px] rounded-[18px]"
                style={{
                  backgroundImage: LAND,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="mt-6 font-display text-[50px] font-extrabold leading-[1.05] text-[#1f2230]">
                Wake up to the desert sun
              </div>
              <div className="mt-3 text-[22px] leading-snug text-[#6b6670]">
                Quiet stays, long horizons, slow mornings.
              </div>
              <div className="mt-5 inline-block rounded-full bg-primary px-8 py-3 text-[22px] font-bold text-white">
                Book a stay
              </div>
            </div>
            {/* before: unstyled */}
            <div
              className="loop-morph-out absolute inset-x-0 bottom-0 top-[56px] bg-white p-9 text-black"
              style={{ fontFamily: "'Times New Roman', 'Liberation Serif', serif" }}
            >
              <div className="text-[44px] font-bold">Wake up to the desert sun</div>
              <div className="mt-3 text-[24px]">Quiet stays, long horizons, slow mornings.</div>
              <div className="mt-5 text-[24px] text-[#0000ee] underline">Book a stay</div>
              <div className="mt-4 text-[20px] text-[#666]">[image]</div>
            </div>
          </div>
        </div>
      </div>

      {coverChips.map((c) => (
        <span
          key={c.t}
          className="loop-bob absolute z-10 rounded-xl bg-white/95 px-5 py-2 font-mono text-[26px] font-bold text-primary shadow-lg"
          style={{ left: c.x, top: c.y, animationDelay: `${c.d}s` }}
        >
          {c.t}
        </span>
      ))}
    </Slide>
  ),
};

const COURSE_TOPICS = [
  { n: "01", name: "Introduction to CSS", Icon: Braces },
  { n: "02", name: "CSS Text", Icon: Type },
  { n: "03", name: "CSS Box Model", Icon: SquareDashed },
  { n: "04", name: "CSS Units", Icon: Ruler },
  { n: "05", name: "Background", Icon: ImageIcon },
  { n: "06", name: "Float", Icon: WrapText },
  { n: "07", name: "CSS Selectors", Icon: MousePointerClick },
];

const courseMap: SlideDef = {
  title: "The CSS course",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="css-course" n={n}>
      <Title lead="Seven topics, from your first rule to page layout.">The CSS course</Title>
      <div className="mt-12 grid grid-cols-4 gap-8">
        {COURSE_TOPICS.map(({ n: num, name, Icon }, i) => (
          <div
            key={num}
            className={`card fade-in !p-9 ${i === 0 ? "is-on" : ""}`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="flex items-center justify-between">
              <span className="mono text-[26px] font-bold opacity-60">{num}</span>
              <span className="text-primary">
                <Icon size={ICON - 8} strokeWidth={1.8} />
              </span>
            </div>
            <div className="mt-10 font-display text-[44px] font-extrabold leading-[1.1]">
              {name}
            </div>
          </div>
        ))}
      </div>
    </Slide>
  ),
};

const opener1: SlideDef = {
  title: "Introduction to CSS",
  steps: 1,
  render: (_s, n) => (
    <ModuleOpener
      n={n}
      num="01"
      module="introduction-to-css"
      title="Introduction to CSS"
      icon={<Braces size={ICON} />}
      topics={["What is CSS", "The CSS box model", "CSS properties", "CSS rules"]}
    />
  ),
};

const whatIs: SlideDef = {
  title: "What is CSS?",
  steps: 4,
  render: (step, n) => {
    const cols = [
      { L: "C", w: "Cascading", d: "How to style an element when several rules apply" },
      { L: "S", w: "Style", d: "The various styles that can be applied to HTML elements" },
      { L: "S", w: "Sheets", d: "Their own documents, which can be linked to HTML files" },
    ];
    return (
      <Slide tone="light" module="what-is-css" n={n}>
        <Title size="md" bar={false}>
          What is CSS?
        </Title>
        <div className="mt-10 grid grid-cols-3 gap-10">
          {cols.map((c, i) => {
            // The words are revealed in teaching order: Sheets, Style, Cascading.
            const at = 3 - i;
            const on = step === at;
            const seen = step >= at;
            return (
              <div
                key={i}
                className={`card relative !p-0 overflow-hidden ${on ? "is-on" : ""}`}
                style={{ opacity: seen ? 1 : 0.35, transition: "opacity .4s", height: 600 }}
              >
                <div className="flex h-[300px] items-center justify-center bg-primary-soft">
                  <span
                    className="font-display font-black text-primary"
                    style={{ fontSize: 280, lineHeight: 1 }}
                  >
                    {c.L}
                  </span>
                </div>
                <div className="p-10">
                  <div className="font-display text-[56px] font-extrabold">{c.w}</div>
                  <p
                    className="mt-3 text-[30px] leading-snug text-muted-foreground"
                    style={{ opacity: seen ? 1 : 0 }}
                  >
                    {c.d}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        {step === 1 && (
          <Pin x={1160} y={150} kind="ink" className="fade-in !text-[24px]">
            a bit of theory to get through
          </Pin>
        )}
      </Slide>
    );
  },
};

function MiniPage({ level }: { level: 0 | 1 | 2 }) {
  const st = level >= 1;
  return (
    <div
      style={{
        width: 860,
        height: 470,
        padding: "34px 44px",
        fontFamily: st ? "Poppins, sans-serif" : "'Times New Roman', 'Liberation Serif', serif",
        background: st ? "#fbf7ff" : "#fff",
        color: "#222",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: st ? 54 : 37,
          fontWeight: 700,
          color: st ? "#7a4de0" : "#000",
          letterSpacing: st ? -1 : 0,
        }}
      >
        Fernly plant
      </h1>
      <p
        style={{
          margin: "14px 0 0",
          fontSize: st ? 22 : 18.7,
          lineHeight: st ? 1.5 : 1.2,
          maxWidth: st ? 560 : 800,
        }}
      >
        Write a little every day. Reflect on what matters and keep it all in one place.
      </p>
      <ul
        style={{
          margin: "18px 0 0",
          paddingLeft: st ? 0 : 40,
          listStyle: st ? "none" : "disc",
          fontSize: st ? 22 : 18.7,
          display: st ? "flex" : "block",
          gap: 14,
        }}
      >
        {["Mood", "Habits", "Notes"].map((x) => (
          <li
            key={x}
            style={
              st
                ? {
                    background: "#ede3ff",
                    color: "#5a31b8",
                    padding: "8px 20px",
                    borderRadius: 999,
                    fontWeight: 600,
                  }
                : {}
            }
          >
            {x}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 30 }}>
        <button
          style={{
            fontFamily: "inherit",
            fontSize: st ? 20 : 13.3,
            padding: st ? "14px 30px" : "1px 6px",
            borderRadius: st ? 14 : 3,
            background: st ? "#7a4de0" : "#efefef",
            color: st ? "#fff" : "#000",
            border: st ? "none" : "2px outset #ccc",
          }}
        >
          {level === 2 ? "Saved ✓ 3 entries today" : "Add entry"}
        </button>
        {level === 2 && (
          <span style={{ marginLeft: 20, fontSize: 18, color: "#2f9e5b", fontWeight: 600 }}>
            updated live
          </span>
        )}
      </div>
    </div>
  );
}

const trio: SlideDef = {
  title: "HTML, CSS and JavaScript",
  steps: 3,
  render: (step, n) => {
    const rows = [
      { k: "HTML", d: "Content", c: "oklch(0.62 0.16 305)" },
      { k: "CSS", d: "Visual styling", c: "var(--primary)" },
      { k: "JS", d: "Behaviour", c: "oklch(0.62 0.15 150)" },
    ];
    return (
      <Slide tone="ink" module="what-is-css" n={n}>
        <div className="grid h-full grid-cols-[560px_1fr] items-center gap-16">
          <div>
            <Title size="md" lead="CSS controls the presentation and layout of HTML.">
              What is CSS?
            </Title>
            <div className="mt-12 flex flex-col gap-5">
              {rows.map((r, i) => (
                <div
                  key={r.k}
                  className="card flex items-center gap-6 !p-6"
                  style={{
                    opacity: step >= i ? 1 : 0.28,
                    borderColor: step === i ? r.c : undefined,
                    transition: "all .35s",
                  }}
                >
                  <span
                    className="grid h-[84px] w-[110px] place-items-center rounded-[26px_8px_26px_8px] font-mono text-[34px] font-bold text-white"
                    style={{ background: r.c }}
                  >
                    {r.k}
                  </span>
                  <span className="font-display text-[42px] font-extrabold">{r.d}</span>
                </div>
              ))}
            </div>
          </div>
          <Win url="fernly.app/index.html" style={{ height: 600 }}>
            <MiniPage level={step as 0 | 1 | 2} />
          </Win>
        </div>
      </Slide>
    );
  },
};

const invisible: SlideDef = {
  title: "The CSS box model",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module="css-box-model" n={n}>
      <Title size="sm" lead="CSS views every HTML element as if it has an invisible box around it.">
        The CSS box model
      </Title>
      <Win
        url="fernly.app"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 572 }}
      >
        <FernlyHero m={{ tags: step === 1 ? "boxes" : "none" }} />
      </Win>
      <Pin right={0} y={40} className="pop !text-[24px]" kind="ink">
        {step === 0 ? "what you see" : "what CSS sees"}
      </Pin>
    </Slide>
  ),
};

const blockInline: SlideDef = {
  title: "Block and inline elements",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="css-box-model" n={n}>
      <Title
        size="md"
        lead="All HTML elements are, by default, either a block or an inline element."
      >
        The CSS box model
      </Title>
      <div className="mt-8 grid grid-cols-2 gap-14">
        <div className="card !p-10">
          <div className="font-display text-[54px] font-extrabold text-primary">Block elements</div>
          <div className="mt-8 flex flex-col gap-4">
            {["<h1>", "<p>", "<ul>"].map((t) => (
              <div
                key={t}
                className="mono flex h-[70px] items-center rounded-[10px] border-[3px] border-primary bg-primary/15 px-6 text-[28px] font-bold"
              >
                {t}
              </div>
            ))}
          </div>
          <ul className="mt-8 space-y-3 text-[30px]">
            <li>
              Starts on a <b>new line</b>
            </li>
            <li>
              Takes up the <b>full width</b> of the page
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            {["<h1>", "<p>", "<ul>", "<li>"].map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>
        <div
          className="card !p-10"
          style={{ opacity: step === 1 ? 1 : 0.15, transition: "opacity .4s" }}
        >
          <div
            className="font-display text-[54px] font-extrabold"
            style={{ color: "oklch(0.78 0.16 150)" }}
          >
            Inline elements
          </div>
          <div className="mt-8 flex gap-4">
            {["<a>", "<img>", "<br>"].map((t) => (
              <div
                key={t}
                className="mono flex h-[70px] items-center rounded-[10px] border-[3px] px-6 text-[28px] font-bold"
                style={{
                  borderColor: "oklch(0.7 0.17 150)",
                  background: "oklch(0.7 0.17 150 / 0.18)",
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <ul className="mt-8 space-y-3 text-[30px]">
            <li>
              Does <b>not</b> start on a new line
            </li>
            <li>
              Only occupies the <b>width of its content</b>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 items-center">
            {["<a>", "<img>", "<br>", "<input>"].map((t) => (
              <Chip key={t} kind="good">
                {t}
              </Chip>
            ))}
          </div>
          <p className="mono mt-5 text-[24px] opacity-70">
            …unless it comes right after a block element
          </p>
        </div>
      </div>
    </Slide>
  ),
};

const crucial: SlideDef = {
  title: "Block or inline matters",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="css-box-model" n={n}>
      <Title
        size="sm"
        lead="Knowing whether an element is block or inline is crucial: it shapes your styling and layout."
      >
        The CSS box model
      </Title>
      <Win
        url="fernly.app"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 572 }}
      >
        <FernlyHero m={{ tags: "bi" }} />
      </Win>
      <div className="absolute right-0 top-[10px] flex flex-col gap-3">
        <Chip kind="solid">
          <span className="h-4 w-4 rounded-full bg-white" /> block
        </Chip>
        <Chip kind="good">
          <span className="h-4 w-4 rounded-full" style={{ background: "oklch(0.55 0.15 150)" }} />{" "}
          inline
        </Chip>
      </div>
    </Slide>
  ),
};

const dan: SlideDef = {
  title: "Block and inline in a real page",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="css-box-model" n={n}>
      <div className="grid h-full grid-cols-[430px_1fr] items-center gap-12">
        <div>
          <Title size="md" bar={false}>
            Blocks nest,
            <br />
            inline flows
          </Title>
          <div className="mt-6">
            <Cascade />
          </div>
          <p className="lead mt-8 !text-[30px]">
            {step === 0
              ? "Every heading, paragraph and list is a block. The image is inline."
              : "A div or section wraps blocks. A span wraps just a few words, inline."}
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <Chip kind="solid">block</Chip>
            <Chip kind="good">inline</Chip>
          </div>
        </div>
        <Win url="maya-hikes.html" style={{ width: 1050, height: 598 }}>
          <Fit w={1000} h={520} k={1.05}>
            <DanPage stage={(step === 0 ? "bi" : "grouped") as DanStage} />
          </Fit>
        </Win>
      </div>
    </Slide>
  ),
};

const props: SlideDef = {
  title: "CSS properties",
  steps: 4,
  render: (step, n) => {
    const groups = [
      {
        h: "Content",
        s: "Inside the box",
        items: ["font-size", "font-weight", "background-color"],
        c: "var(--bm-content)",
      },
      {
        h: "Box",
        s: "The box itself",
        items: ["width & height", "border", "margin"],
        c: "var(--bm-border)",
      },
      {
        h: "Layout",
        s: "Where boxes go",
        items: ["flexbox", "grid", "position"],
        c: "var(--bm-padding)",
      },
    ];
    if (step === 3) {
      return (
        <Slide tone="red" module="css-properties" n={n}>
          <Title size="md" bar={false}>
            CSS properties
          </Title>
          <div className="mt-12 grid grid-cols-3 gap-10">
            {groups.map((g, i) => (
              <div
                key={g.h}
                className="rounded-[56px_20px_20px_20px] bg-white p-10 text-ink shadow-[0_40px_70px_-30px_oklch(0.2_0.1_25/0.6)]"
                style={{ marginTop: i * 40 }}
              >
                <div className="h-[18px] w-full rounded-full" style={{ background: g.c }} />
                <div className="mt-8 font-display text-[64px] font-extrabold">{g.h}</div>
                <div className="mono mt-1 text-[26px] font-bold text-primary">{g.s}</div>
                <div className="mt-6 flex flex-col gap-3">
                  {g.items.map((it) => (
                    <div key={it} className="mono text-[30px] font-semibold text-muted-foreground">
                      {it}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Slide>
      );
    }
    const stage: DanStage = step === 0 ? "content" : step === 1 ? "box" : "layout";
    const notes0 = { h1: "font-size · color", ol: "background-color" };
    const notes1 = { img: "border", ol: "width & height" };
    const notes2 = { h1: "grid", img: "grid" };
    const g = groups[step]!;
    return (
      <Slide tone="light" module="css-properties" n={n}>
        <div className="grid h-full grid-cols-[560px_1fr] items-center gap-14">
          <div>
            <Title size="md" lead="Every property styles the content, the box, or the layout.">
              CSS properties
            </Title>
            <div className="mt-10 flex flex-col gap-4">
              {groups.map((x, i) => (
                <div
                  key={x.h}
                  className={`card !p-6 ${i === step ? "is-on" : ""}`}
                  style={{ opacity: i === step ? 1 : 0.4 }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[48px] font-extrabold">{x.h}</span>
                    <span className="mono text-[22px] font-bold text-primary">{x.s}</span>
                  </div>
                  {i === step && (
                    <div className="mono mt-2 text-[26px] text-muted-foreground">
                      {g.items.join(" · ")}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <Win url="maya-hikes.html" style={{ width: 1000, height: 612 }}>
            <DanPage
              stage={stage}
              mark={step === 0 ? ["h1", "ol"] : step === 1 ? ["img", "ol"] : ["h1", "img"]}
              below={["ol"]}
              top
              notes={step === 0 ? notes0 : step === 1 ? notes1 : notes2}
            />
          </Win>
        </div>
      </Slide>
    );
  },
};

/* CSS rule anatomy: 76px mono => 45.6px per character; line-height 2.1 leaves a free row for labels. */
const CW = 45.6;
const rules: SlideDef = {
  title: "CSS rules",
  steps: 4,
  render: (step, n) => {
    const fs = 76;
    const lh = fs * 2.1;
    const X0 = 520;
    const Y0 = 250;
    const colX = (c: number) => X0 + 28 + c * CW;
    const glyphTop = (l: number) => Y0 + l * lh + (lh - fs * 1.2) / 2;
    const Tok = ({
      l,
      c,
      len,
      tone = "red",
    }: {
      l: number;
      c: number;
      len: number;
      tone?: "red" | "blue" | "white";
    }) => (
      <div
        className="pop absolute rounded-[10px] border-[4px]"
        style={{
          left: colX(c) - 8,
          top: glyphTop(l),
          width: len * CW + 16,
          height: fs * 1.2,
          borderColor:
            tone === "red"
              ? "var(--primary)"
              : tone === "blue"
                ? "oklch(0.78 0.14 240)"
                : "oklch(1 0 0 / 0.55)",
          background:
            tone === "red" ? "color-mix(in oklab, var(--primary) 18%, transparent)" : "transparent",
        }}
      />
    );
    const above = (l: number) => glyphTop(l) - 62;
    const below = (l: number) => glyphTop(l) + fs * 1.2 + 14;
    const pinAt = (c: number, len: number) => colX(c) + (len * CW) / 2 - 22 - 8;
    return (
      <Slide tone="ink" module="css-rules" n={n} bare>
        <div className="absolute left-[150px] top-[130px]">
          <Title size="md" bar={false}>
            CSS rules
          </Title>
        </div>
        <div className="absolute" style={{ left: X0, top: Y0 }}>
          <Code size={fs} lh={2.1} code={`h1 {\n  font-size: 20px;\n  color: blue;\n}`} />
        </div>
        {step === 0 && (
          <>
            <Tok l={0} c={0} len={2} />
            <Tok l={0} c={3} len={1} />
            <Tok l={3} c={0} len={1} />
            <Pin x={pinAt(0, 2)} y={above(0)} className="dn pop">
              selector
            </Pin>
            <Pin x={pinAt(3, 1)} y={below(0)} className="up pop is-ink">
              curly brackets
            </Pin>
          </>
        )}
        {step === 1 && (
          <>
            <Tok l={1} c={2} len={9} />
            <Tok l={1} c={11} len={1} tone="white" />
            <Tok l={1} c={13} len={4} />
            <Tok l={1} c={17} len={1} tone="white" />
            <Pin x={pinAt(2, 9)} y={above(1)} className="dn pop">
              property
            </Pin>
            <Pin x={pinAt(13, 4)} y={above(1)} className="dn pop">
              value
            </Pin>
            <Pin x={pinAt(11, 1)} y={below(1)} className="up pop is-ink">
              colon
            </Pin>
            <Pin x={pinAt(17, 1) - 40} y={below(1)} className="up pop is-ink">
              semi-colon
            </Pin>
          </>
        )}
        {step === 2 && (
          <>
            <Tok l={1} c={2} len={16} tone="blue" />
            <Tok l={2} c={2} len={12} tone="blue" />
            <Pin x={colX(18) + 60} y={glyphTop(1) + 4} className="pop is-ink">
              declaration
            </Pin>
            <Pin x={colX(14) + 60} y={glyphTop(2) + 4} className="pop is-ink">
              declaration
            </Pin>
          </>
        )}
        {step === 3 && (
          <>
            <div
              className="pop absolute rounded-[14px] border-[4px] border-white/55"
              style={{
                left: colX(1) - 8,
                top: glyphTop(1) - 14,
                width: CW * 17 + 24,
                height: lh * 2 - 10,
              }}
            />
            <div
              className="pop absolute rounded-[18px] border-[4px] border-dashed border-primary"
              style={{ left: X0 - 6, top: Y0 + 6, width: CW * 19 + 70, height: lh * 4 - 10 }}
            />
            <Pin x={colX(18) + 80} y={glyphTop(1) + 40} kind="ink" className="pop">
              declaration block
            </Pin>
            <Pin x={X0 + 6} y={Y0 - 52} className="dn pop">
              CSS rule
            </Pin>
          </>
        )}
      </Slide>
    );
  },
};

const expect: SlideDef = {
  title: "Expectations with CSS",
  steps: 1,
  render: (_s, n) => {
    const cards = [
      {
        k: "1",
        t: "Size",
        d: "There are a lot of properties and values.",
        c: "var(--bm-margin)",
        h: 560,
      },
      {
        k: "2",
        t: "Theory",
        d: "Mastering CSS theory is the key to understanding why elements are styled the way they are.",
        c: "var(--bm-padding)",
        h: 620,
      },
      {
        k: "3",
        t: "Fiddly",
        d: "Getting layouts to look how you intend across all device sizes can be challenging.",
        c: "var(--bm-content)",
        h: 680,
      },
    ];
    return (
      <Slide tone="light" module="expectations" n={n}>
        <Title size="md" lead="Three things to know before we dive in.">
          Expectations with CSS
        </Title>
        <div className="absolute bottom-0 left-0 right-0 flex items-end gap-10">
          {cards.map((c, i) => (
            <div
              key={c.k}
              className="card fade-in flex-1 !p-0 overflow-hidden"
              style={{ height: c.h - 40, animationDelay: `${i * 0.1}s` }}
            >
              <div className="h-[22px]" style={{ background: c.c }} />
              <div className="p-10">
                <div
                  className="font-display text-[130px] font-black leading-none"
                  style={{ color: "var(--primary)" }}
                >
                  {c.k}
                </div>
                <div className="mt-4 font-display text-[56px] font-extrabold">{c.t}</div>
                <p className="mt-3 text-[30px] leading-snug text-muted-foreground">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Slide>
    );
  },
};

/* ---------------- Including CSS ---------------- */
const opener2: SlideDef = {
  title: "Including CSS",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener
      n={n}
      module="introduction-to-css"
      parent="Introduction to CSS"
      title="Including CSS"
      selector="including-css"
      items={["inline", "internal", "external"]}
      icon={<Braces size={50} />}
    />
  ),
};

const methods: SlideDef = {
  title: "Methods for including CSS",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="including-css" n={n}>
      <Title size="md" lead="Three ways to attach CSS to HTML. Only one scales.">
        Methods for including CSS
      </Title>
      <div className="mt-14 grid grid-cols-3 items-end gap-10">
        {[
          {
            k: "1",
            t: "Inline",
            d: "style attribute on one element",
            tag: "not recommended",
            h: 360,
            bad: true,
          },
          {
            k: "2",
            t: "Internal",
            d: "<style> block in one page",
            tag: "not recommended",
            h: 440,
            bad: true,
          },
          {
            k: "3",
            t: "External",
            d: "a separate .css file, linked",
            tag: "best practice",
            h: 540,
            bad: false,
          },
        ].map((m) => (
          <div
            key={m.k}
            className={`card relative !p-9 ${m.bad ? "" : "is-on"}`}
            style={{ height: m.h }}
          >
            <span
              className="absolute -top-8 left-9 grid h-[72px] w-[72px] place-items-center rounded-[24px_8px_24px_8px] font-display text-[44px] font-black text-white"
              style={{ background: m.bad ? "var(--ink)" : "var(--primary)" }}
            >
              {m.k}
            </span>
            <div className="mt-8 font-display text-[64px] font-extrabold">{m.t}</div>
            <p className="mono mt-2 text-[26px] text-muted-foreground">{m.d}</p>
            <div className="absolute bottom-9 left-9">
              <Chip kind={m.bad ? "soft" : "good"}>
                {m.bad ? "✗" : "✓"} {m.tag}
              </Chip>
            </div>
          </div>
        ))}
      </div>
    </Slide>
  ),
};

const inline: SlideDef = {
  title: "Inline CSS",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="including-css" n={n}>
      <Title size="md" lead="Styling is applied directly to individual HTML elements.">
        Inline CSS
      </Title>
      <div className="relative mt-14">
        {step === 0 ? (
          <>
            <Panel title="index.html">
              <div className="px-10 py-20">
                <Code size={46} lang="html" code={`<h1 style="color: blue;">Welcome aboard</h1>`} />
              </div>
            </Panel>
            <Pin x={110} y={78} className="dn pop">
              attribute
            </Pin>
            <Pin x={340} y={222} className="up pop is-ink">
              property
            </Pin>
            <Pin x={540} y={222} className="up pop is-ink">
              value
            </Pin>
          </>
        ) : (
          <div className="grid grid-cols-[1fr_540px] gap-10">
            <Panel title="index.html">
              <div className="px-10 py-10">
                <Code
                  size={34}
                  lang="html"
                  code={`<h1 style="color: blue;">Welcome aboard</h1>\n<h1 style="color: blue;">Our courses</h1>\n<h1 style="color: blue;">Contact us</h1>`}
                  hl={[1, 2, 3]}
                />
              </div>
            </Panel>
            <div
              className="flex flex-col justify-center gap-3 rounded-[40px_14px_14px_14px] bg-white p-8 font-display text-[44px] font-extrabold"
              style={{ color: "blue" }}
            >
              <span>Welcome aboard</span>
              <span>Our courses</span>
              <span>Contact us</span>
            </div>
          </div>
        )}
      </div>
      {step === 1 && (
        <div className="mt-10">
          <Chip className="!text-[32px]">✗ styles have to be duplicated for each element</Chip>
        </div>
      )}
    </Slide>
  ),
};

const internal: SlideDef = {
  title: "Internal CSS",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module="including-css" n={n}>
      <Title size="md" lead="Styling a single HTML document with the style element.">
        Internal CSS
      </Title>
      <div className="mt-10 flex gap-10">
        <Panel title="index.html" className="dk flex-1">
          <div className="px-9 py-8">
            <Code
              size={32}
              lang="html"
              hl={step === 0 ? [3, 4, 5, 6, 7] : []}
              code={`<head>\n  <title>Document</title>\n  <style>\n    h1 {\n      font-size: 20px;\n      color: blue;\n    }\n  </style>\n</head>`}
            />
          </div>
        </Panel>
        {step === 0 ? (
          <div className="flex w-[480px] flex-col justify-center gap-8">
            <div className="card is-on !p-7">
              <div className="mono text-[24px] font-bold text-primary">{"<style> … </style>"}</div>
              <div className="mt-2 text-[30px]">style tags live in the head</div>
            </div>
            <div className="card !p-7">
              <div className="mono text-[24px] font-bold text-primary">h1 {"{ … }"}</div>
              <div className="mt-2 text-[30px]">a normal CSS rule inside</div>
            </div>
          </div>
        ) : (
          <div className="flex w-[480px] flex-col justify-center gap-6">
            {["index.html", "about.html", "contact.html"].map((f) => (
              <div key={f} className="card flex items-center justify-between !p-5">
                <span className="mono text-[26px] font-bold">{f}</span>
                <span className="mono text-[22px] text-primary">{"<style> h1 {…}"}</span>
              </div>
            ))}
            <Chip className="!text-[28px]">✗ styles duplicated for each page</Chip>
          </div>
        )}
      </div>
    </Slide>
  ),
};

const external: SlideDef = {
  title: "External CSS",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="including-css" n={n}>
      <Title
        size="md"
        lead="Styles live in a separate CSS file and are linked to the HTML documents."
      >
        External CSS
      </Title>
      {step === 0 ? (
        <div className="mt-12 grid grid-cols-[1fr_150px_540px] items-center">
          <div className="relative">
            <Panel title="index.html">
              <div className="px-8 py-16">
                <Code
                  size={34}
                  lang="html"
                  code={`<head>\n  <link rel="stylesheet" href="app.css">\n</head>`}
                  hl={[2]}
                />
              </div>
            </Panel>
            <Pin x={239} y={112} className="dn pop">
              rel · the role of the linked file
            </Pin>
            <Pin x={560} y={240} className="up pop is-ink">
              href · relative URL path
            </Pin>
          </div>
          <svg className="mx-auto" width="130" height="80" fill="none">
            <path
              className="draw"
              d="M6 40 H112"
              stroke="var(--primary)"
              strokeWidth="7"
              strokeLinecap="round"
              style={{ ["--len" as string]: 120 }}
            />
            <path
              d="M88 14 L118 40 L88 66"
              stroke="var(--primary)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <Panel title="app.css">
            <div className="px-8 py-12">
              <Code size={40} code={`h1 {\n  color: blue;\n}`} />
            </div>
          </Panel>
        </div>
      ) : (
        <div className="mt-14 flex items-center gap-16">
          <div className="flex flex-col gap-5">
            {["index.html", "about.html", "contact.html"].map((f) => (
              <div key={f} className="card !p-5 w-[420px]">
                <div className="mono text-[28px] font-bold">{f}</div>
                <div className="mono mt-1 text-[20px] text-primary">{`<link rel="stylesheet" href="app.css">`}</div>
              </div>
            ))}
          </div>
          <svg width="200" height="260" fill="none" className="shrink-0">
            {[40, 130, 220].map((y) => (
              <path
                key={y}
                className="draw"
                d={`M0 ${y} C90 ${y} 100 130 190 130`}
                stroke="var(--primary)"
                strokeWidth="5"
                strokeLinecap="round"
                style={{ ["--len" as string]: 260 }}
              />
            ))}
          </svg>
          <div className="card is-on !p-10">
            <div className="mono text-[34px] font-bold text-primary">app.css</div>
            <Code size={36} className="mt-4" code={`h1 {\n  color: blue;\n}`} />
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="mt-10">
          <Chip kind="good" className="!text-[32px]">
            ✓ styles are centrally managed from one file
          </Chip>
        </div>
      )}
    </Slide>
  ),
};

export const BATCH1_INTRO: SlideDef[] = [
  cover,
  courseMap,
  opener1,
  whatIs,
  trio,
  invisible,
  blockInline,
  crucial,
  dan,
  props,
  rules,
  expect,
  opener2,
  methods,
  inline,
  internal,
  external,
];

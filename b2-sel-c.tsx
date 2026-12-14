import { Gauge, Layers } from "lucide-react";
import { Chip, Panel, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, Say, Tree, SectionOpener2 } from "./kit2";
import type { NodeState, TreeNode } from "./kit2";

const MOD = "css-selectors";
const RED = "oklch(0.8 0.15 25)";
const GREEN = "oklch(0.7 0.17 150)";

/* ================= SPECIFICITY ================= */
const specOpener: SlideDef = {
  title: "Specificity",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="red"
      module={MOD}
      parent="CSS Selectors"
      title="Specificity"
      selector="specificity"
      items={["conflicting-selectors", "specificity-rules", "calculation"]}
      icon={<Gauge size={50} />}
    />
  ),
};

/* conflicting selectors */
const conflict: SlideDef = {
  title: "Conflicting selectors",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "Two selectors target the same element with different values. Which one wins?"
            : "The element matches both rules — the more specific selector wins, not the later one."
        }
      >
        Conflicting selectors
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_1fr_560px] gap-8">
        <Panel title="index.html" className="dk">
          <div className="p-7">
            <CodeX size={30} code={`<h1 class="heading">\n  Organic Juice\n</h1>`} />
          </div>
        </Panel>
        <Panel title="app.css" className="dk">
          <div className="p-7">
            <CodeX
              size={32}
              lh={1.35}
              hl={step === 1 ? [2] : []}
              dim={step === 1 ? [6, 7, 8] : []}
              code={`.heading {\n  color: blue;\n}\n\nh1 {\n  color: green;\n}`}
              tags={step === 1 ? { 1: <span className="pin pop !static">wins</span> } : {}}
            />
          </div>
        </Panel>
        <div className="card flex flex-col items-center justify-center gap-6 !p-8">
          <span
            className="text-[60px] font-bold transition-colors duration-700"
            style={{ color: step === 0 ? "#999" : "blue" }}
          >
            Organic Juice
          </span>
          <Chip kind={step === 0 ? "soft" : "good"}>
            {step === 0 ? "blue or green?" : "blue — class beats type"}
          </Chip>
        </div>
      </div>
    </Slide>
  ),
};

/* leaderboard analogy */
const TEAMS = [
  { n: "Arsenal", w: 7, d: 2, g: 3 },
  { n: "Man City", w: 5, d: 4, g: 20 },
  { n: "Liverpool", w: 5, d: 4, g: 8 },
];
const leaderboard: SlideDef = {
  title: "Leaderboard analogy",
  steps: 3,
  render: (step, n) => {
    const order = step === 0 ? [0, 1, 2] : [0, 1, 2];
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title
          size="md"
          lead="Think of a league table: teams are ranked by Wins first, then Draws, then Goal Difference."
        >
          Specificity, as a league table
        </Title>
        <div className="mt-10 w-[1300px]">
          <div className="grid grid-cols-[100px_1fr_200px_200px_200px] gap-4 px-6 pb-3 text-[28px] font-bold opacity-70">
            <span>#</span>
            <span>Team</span>
            {["Wins", "Draws", "GD"].map((h, i) => (
              <span
                key={h}
                className="mono text-center transition-all duration-500"
                style={{
                  color: step >= i && step > 0 ? RED : undefined,
                  opacity: step === 0 || step >= i ? 1 : 0.4,
                }}
              >
                {h}
              </span>
            ))}
          </div>
          {order.map((t, rank) => {
            const T = TEAMS[t]!;
            return (
              <div
                key={T.n}
                className="panel dk mb-4 grid grid-cols-[100px_1fr_200px_200px_200px] items-center gap-4 !px-6 !py-5 text-[40px] font-bold"
              >
                <span className="mono opacity-60">{rank + 1}</span>
                <span>{T.n}</span>
                <span
                  className="mono text-center"
                  style={{ color: step >= 0 && step > 0 ? RED : undefined }}
                >
                  {T.w}
                </span>
                <span
                  className="mono text-center transition-opacity duration-500"
                  style={{
                    opacity: step >= 2 || rank === 0 ? 1 : 0.35,
                    color: step >= 2 ? RED : undefined,
                  }}
                >
                  {T.d}
                </span>
                <span
                  className="mono text-center transition-opacity duration-500"
                  style={{ opacity: step >= 2 ? 1 : 0.35, color: step >= 2 ? RED : undefined }}
                >
                  {T.g}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex gap-4">
          {step === 0 && <Chip kind="soft">which team ranks first?</Chip>}
          {step === 1 && <Chip kind="solid">7 wins beats 5 — nothing else matters</Chip>}
          {step === 2 && (
            <Chip kind="good">
              Man City has the largest goal difference (20), but that is the lowest priority
            </Chip>
          )}
        </div>
      </Slide>
    );
  },
};

/* what is specificity */
const LEVELS = [
  { k: "ID", ex: "#heading", score: "1-0-0", c: "#c92a2a", w: 100 },
  { k: "Class / pseudo-class", ex: ".large  a:hover", score: "0-1-0", c: "#f76707", w: 70 },
  { k: "Type", ex: "h1  p  div", score: "0-0-1", c: "#1c7ed6", w: 40 },
];
const whatIs: SlideDef = {
  title: "What is specificity",
  steps: 4,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Specificity decides which declaration applies when several selectors target the same element."
      >
        What is specificity?
      </Title>
      <div className="mt-8 flex flex-col gap-5">
        {LEVELS.map((l, i) => (
          <div
            key={l.k}
            className="card flex items-center gap-8 !px-8 !py-5 transition-all duration-600"
            style={{
              opacity: i <= step && step < 3 ? 1 : step === 3 ? 1 : 0.2,
              width: `${l.w * 0.13 + 55}%`,
              borderLeft: `14px solid ${l.c}`,
            }}
          >
            <span className="w-[480px] whitespace-nowrap text-[36px] font-bold">{l.k}</span>
            <span className="mono flex-1 text-[34px]">{l.ex}</span>
            <span className="mono text-[44px] font-bold" style={{ color: l.c }}>
              {l.score}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-8 flex gap-4">
        <Chip kind="soft">ID &gt; class / pseudo-class &gt; type</Chip>
        {step === 3 && (
          <Chip kind="good">a higher level always wins — even against many lower ones</Chip>
        )}
      </div>
    </Slide>
  ),
};

/* calculation */
const RULES = [
  { sel: "#heading", sc: [1, 0, 0], color: "red" },
  { sel: ".textbox .large", sc: [0, 2, 0], color: "yellow" },
  { sel: "div div .large", sc: [0, 1, 2], color: "green" },
  { sel: "div div h1", sc: [0, 0, 3], color: "blue" },
];
const calc: SlideDef = {
  title: "Specificity calculation",
  steps: 4,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Count the IDs, then the classes and pseudo-classes, then the types. Compare left to right."
      >
        Specificity calculation
      </Title>
      <div className="mt-6 grid grid-cols-[560px_1fr] gap-10">
        <div className="flex flex-col gap-6">
          <Panel title="index.html" className="dk">
            <div className="p-6">
              <CodeX
                size={22}
                lh={1.4}
                code={`<div>\n  <div class="textbox">\n    <h1 id="heading" class="large">\n      Organic Green Juice\n    </h1>\n  </div>\n</div>`}
              />
            </div>
          </Panel>
          <div className="card !p-8 text-center !text-ink" style={{ background: "#fff" }}>
            <span
              className="text-[56px] font-bold transition-colors duration-700"
              style={{ color: step === 3 ? "red" : "#999" }}
            >
              Organic Green Juice
            </span>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-[1fr_120px_120px_120px] gap-3 px-6 pb-2 text-[26px] font-bold opacity-70">
            <span>selector</span>
            <span className="text-center">ID</span>
            <span className="text-center">class</span>
            <span className="text-center">type</span>
          </div>
          {RULES.map((r, i) => {
            const win = step === 3 && i === 0;
            return (
              <div
                key={r.sel}
                className="panel dk mb-3 grid grid-cols-[1fr_120px_120px_120px] items-center gap-3 !px-6 !py-5 transition-all duration-500"
                style={{
                  borderColor: win ? GREEN : undefined,
                  boxShadow: win ? `0 0 0 4px ${GREEN}` : undefined,
                  opacity: step === 3 && !win ? 0.45 : 1,
                }}
              >
                <span className="mono text-[32px] font-bold">{r.sel}</span>
                {r.sc.map((v, j) => (
                  <span
                    key={j}
                    className="mono text-center text-[44px] font-bold transition-opacity duration-500"
                    style={{ opacity: step >= 1 ? 1 : 0, color: v > 0 ? RED : undefined }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            );
          })}
          <div className="mt-5 flex gap-4">
            {step === 0 && <Chip kind="soft">four rules, one h1 — all match</Chip>}
            {step === 1 && <Chip kind="solid">1-0-0 · 0-2-0 · 0-1-2 · 0-0-3</Chip>}
            {step === 2 && (
              <Chip kind="solid">compare the ID column first: only #heading has one</Chip>
            )}
            {step === 3 && <Chip kind="good">#heading (1-0-0) wins → color: red</Chip>}
          </div>
        </div>
      </div>
    </Slide>
  ),
};

/* guidance */
const specGuide: SlideDef = {
  title: "Specificity guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Specificity can feel complicated at first — don't worry!">
        Selector guidance
      </Title>
      <div className="mt-10 grid grid-cols-2 gap-10">
        <div className="card flex flex-col gap-5 !p-10">
          <Chip kind="solid">global styles</Chip>
          <span className="mono text-[64px] font-bold">h1, p</span>
          <span className="text-[34px]">Use type selectors for broad, default styling.</span>
        </div>
        <div className="card flex flex-col gap-5 !p-10">
          <Chip kind="good">overrides</Chip>
          <span className="mono text-[64px] font-bold">.special</span>
          <span className="text-[34px]">Use a class when one element needs to be different.</span>
        </div>
      </div>
      <p className="mt-10 text-[34px] font-semibold opacity-80">
        A class is more specific than a type, so it overrides without any tricks.
      </p>
    </Slide>
  ),
};

/* ================= INHERITANCE ================= */
const inhOpener: SlideDef = {
  title: "Inheritance",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Selectors"
      title="Inheritance"
      selector="inheritance"
      items={["concept", "specificity", "inherited-props", "text-align"]}
      icon={<Layers size={50} />}
    />
  ),
};

const harder: SlideDef = {
  title: "More difficult",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="red" module={MOD} n={n} bare>
      <div
        className="absolute left-[150px] top-[330px] -rotate-3 rounded-[24px] border-[10px] border-white px-14 py-8 text-[130px] font-bold uppercase tracking-wider text-white"
        style={{ opacity: 0.95 }}
      >
        More difficult
      </div>
      <p className="absolute left-[150px] top-[640px] w-[1100px] text-[44px] font-semibold text-white/90">
        Inheritance is easy to read, but harder to predict. Take it one rule at a time.
      </p>
    </Slide>
  ),
};

const HERO: TreeNode[] = [
  { id: "hero", label: ".hero-section", x: 200, y: 0 },
  { id: "h1", label: "h1", x: 0, y: 160, parent: "hero" },
  { id: "p", label: "p", x: 400, y: 160, parent: "hero" },
];
const concept: SlideDef = {
  title: "Inheritance concept",
  steps: 2,
  render: (step, n) => {
    const st: Record<string, NodeState> = { hero: "root" };
    if (step === 1) {
      st["h1"] = "on";
      st["p"] = "on";
    }
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="md"
          lead="Some properties pass from a parent element down to its children — no extra rule needed."
        >
          Inheritance
        </Title>
        <div className="mt-8 grid grid-cols-[760px_1fr] gap-12">
          <div className="card !p-8">
            <Tree nodes={HERO} state={st} w={680} h={260} nodeW={230} nodeH={62} />
            <div className="mt-6 flex gap-8">
              {["h1", "p"].map((t) => (
                <span
                  key={t}
                  className="text-[46px] font-bold transition-colors duration-700"
                  style={{ color: step === 1 ? "blue" : "#999" }}
                >
                  {t === "h1" ? "Heading" : "Paragraph"}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <Panel title="app.css" className="dk">
              <div className="p-7">
                <CodeX size={36} code={`.hero-section {\n  color: blue;\n}`} hl={[2]} />
              </div>
            </Panel>
            <Chip kind={step === 1 ? "good" : "soft"}>
              {step === 1 ? "h1 and p inherit color: blue" : "color is set on the parent only"}
            </Chip>
          </div>
        </div>
      </Slide>
    );
  },
};

const inhSpec: SlideDef = {
  title: "Inheritance and specificity",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="A rule written directly for an element always beats a value it only inherits."
      >
        Inheritance &amp; specificity
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_620px] gap-10">
        <Panel title="app.css" className="dk">
          <div className="p-8">
            <CodeX
              size={38}
              code={
                step === 0
                  ? `.hero-section {\n  color: blue;\n}`
                  : `.hero-section {\n  color: blue;\n}\n\np {\n  color: red;\n}`
              }
              hl={step === 1 ? [5] : []}
            />
          </div>
        </Panel>
        <div className="card flex flex-col gap-4 !p-8 !text-ink" style={{ background: "#fff" }}>
          <span className="text-[54px] font-bold" style={{ color: "blue" }}>
            Heading
          </span>
          <span
            className="text-[54px] font-bold transition-colors duration-700"
            style={{ color: step === 0 ? "blue" : "red" }}
          >
            Paragraph
          </span>
          <Say kind={step === 0 ? "soft" : "good"}>
            {step === 0 ? "both inherit blue" : "p { color: red } overrides the inherited blue"}
          </Say>
        </div>
      </div>
    </Slide>
  ),
};

const INH = [
  "color",
  "font-weight",
  "line-height",
  "font-family",
  "font-style",
  "text-align",
  "font-size",
  "letter-spacing",
  "text-transform",
];
const whatInherited: SlideDef = {
  title: "What gets inherited",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "Mostly text-related properties are inherited."
            : "Box properties — like border — are not inherited."
        }
      >
        What gets inherited
      </Title>
      {step === 0 ? (
        <div className="mt-10 grid grid-cols-3 gap-5">
          {INH.map((p, i) => (
            <span
              key={p}
              className="fade-in mono card flex items-center gap-4 !px-7 !py-6 text-[34px] font-bold"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span style={{ color: GREEN }}>✓</span>
              {p}
            </span>
          ))}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-[1fr_700px] gap-10">
          <Panel title="app.css" className="dk">
            <div className="p-8">
              <CodeX size={36} code={`.box {\n  border: 5px solid black;\n}`} />
            </div>
          </Panel>
          <div
            className="flex flex-col gap-5 rounded-[28px] p-8"
            style={{ border: "5px solid black" }}
          >
            <span className="mono text-[28px] font-bold opacity-60">.box</span>
            <span
              className="rounded-2xl p-6 text-[40px] font-bold"
              style={{ border: "2px dashed #aaa", color: "#888" }}
            >
              child: no border
            </span>
            <Chip kind="soft">the child does not inherit the border</Chip>
          </div>
        </div>
      )}
    </Slide>
  ),
};

const inhGuide: SlideDef = {
  title: "Inheritance guidance",
  steps: 3,
  render: (step, n) => {
    const code = [
      `body {\n  color: black;\n  font-weight: 400;\n  font-family: Arial, sans-serif;\n}`,
      `body {\n  color: black;\n  font-weight: 400;\n  font-family: Arial, sans-serif;\n}\n\nh1 {\n  color: blue;\n  font-weight: 700;\n  font-size: 52px;\n}`,
      `.hero-section {\n  text-transform: uppercase;\n}`,
    ][step]!;
    const lead = [
      "Set global text styles once on the body — every element inherits them.",
      "Type selectors then override only what a specific element needs.",
      "Set inherited properties on a container to style everything inside it.",
    ][step]!;
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead={lead}>
          Selector guidance
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_700px] gap-10">
          <Panel title="app.css" className="dk">
            <div className="p-7">
              <CodeX
                size={step === 1 ? 29 : 36}
                lh={1.35}
                code={code}
                hl={step === 1 ? [6, 7, 8] : []}
              />
            </div>
          </Panel>
          <div
            className="card flex flex-col gap-4 !p-8 !text-ink"
            style={{ fontFamily: "Arial, sans-serif", background: "#fff" }}
          >
            <span
              className="text-[60px] transition-all duration-500"
              style={{
                color: step === 1 ? "blue" : "black",
                fontWeight: step === 1 ? 700 : 400,
                textTransform: step === 2 ? "uppercase" : "none",
              }}
            >
              Organic Green Juice
            </span>
            <span
              className="text-[34px]"
              style={{ textTransform: step === 2 ? "uppercase" : "none", fontWeight: 400 }}
            >
              Fresh pressed every morning.
            </span>
            <Say kind="soft">
              {["inherited from body", "h1 overrides body", "inherited from .hero-section"][step]}
            </Say>
          </div>
        </div>
      </Slide>
    );
  },
};

/* text-align */
const ta: SlideDef = {
  title: "text-align inheritance",
  steps: 3,
  render: (step, n) => {
    const els = ["h1", "p", "a"];
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="md"
          lead="text-align is inherited, and it aligns the inline content inside each block box."
        >
          Inheritance &amp; text-align
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_760px] gap-10">
          <Panel title="app.css" className="dk">
            <div className="p-8">
              <CodeX size={38} code={`div {\n  text-align: center;\n}`} hl={[2]} />
              <div className="mt-8 flex gap-3">
                {els.map((e, i) => (
                  <Chip key={e} kind={i === step ? "solid" : "soft"}>
                    {e === "a" ? "a (inline)" : `${e} (block)`}
                  </Chip>
                ))}
              </div>
            </div>
          </Panel>
          <div className="card !p-6">
            <div
              className="rounded-2xl border-[3px] border-dashed p-6 text-center"
              style={{ borderColor: "var(--primary)" }}
            >
              <span className="mono mb-3 block text-left text-[24px] font-bold opacity-60">
                div
              </span>
              <div
                className="mb-3 rounded-xl p-2 text-[52px] font-bold transition-all duration-500"
                style={{ background: step === 0 ? "oklch(0.93 0.06 25)" : "transparent" }}
              >
                Heading
              </div>
              <div
                className="mb-3 rounded-xl p-2 text-[34px] transition-all duration-500"
                style={{ background: step === 1 ? "oklch(0.93 0.06 25)" : "transparent" }}
              >
                A centred paragraph of text.
              </div>
              <div
                className="rounded-xl p-2 text-[34px] transition-all duration-500"
                style={{ background: step === 2 ? "oklch(0.93 0.06 25)" : "transparent" }}
              >
                <span style={{ color: "#1c7ed6", textDecoration: "underline" }}>A link</span>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    );
  },
};

export const BATCH2_SELECTORS_C: SlideDef[] = [
  specOpener,
  conflict,
  leaderboard,
  whatIs,
  calc,
  specGuide,
  inhOpener,
  harder,
  concept,
  inhSpec,
  whatInherited,
  inhGuide,
  ta,
];

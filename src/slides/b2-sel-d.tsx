import { Asterisk, SquareDashed, Sparkles } from "lucide-react";
import { Chip, ModuleOpener, Panel, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, Say, SectionOpener2 } from "./kit2";

const MOD = "css-selectors";
const RED = "oklch(0.8 0.15 25)";
const GREEN = "oklch(0.7 0.17 150)";

/* ================= UNIVERSAL SELECTOR ================= */
const uniOpener: SlideDef = {
  title: "Universal selector",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Selectors"
      title="Universal selector"
      selector="universal-selector"
      items={["asterisk", "vs-body-inheritance"]}
      icon={<Asterisk size={50} />}
    />
  ),
};

const uniApply: SlideDef = {
  title: "The universal selector",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "The asterisk selects every single element on the page."
            : "Every declaration in the rule is applied to every element."
        }
      >
        The universal selector
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_760px] gap-10">
        <Panel title="app.css" className="dk">
          <div className="p-8">
            <CodeX
              size={40}
              code={`* {\n  color: blue;\n  border-top: 5px solid red;\n}`}
              hl={step === 1 ? [2, 3] : [1]}
            />
            <div className="mt-6">
              <Chip kind="soft">* = any element</Chip>
            </div>
          </div>
        </Panel>
        <div className="card flex flex-col gap-4 !p-8 !text-ink" style={{ background: "#fff" }}>
          {["Heading", "A paragraph of text", "A link"].map((t, i) => (
            <span
              key={t}
              className="text-[44px] font-bold transition-all duration-600"
              style={{
                color: step === 1 ? "blue" : "#555",
                borderTop: step === 1 ? "5px solid red" : "5px solid transparent",
                fontWeight: i === 0 ? 700 : 500,
              }}
            >
              {t}
            </span>
          ))}
          <Say kind={step === 1 ? "good" : "soft"}>
            {step === 1 ? "even the border lands on every element" : "before the rule"}
          </Say>
        </div>
      </div>
    </Slide>
  ),
};

const uniGuide: SlideDef = {
  title: "Universal selector guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="The universal selector is primarily used for resetting default properties."
      >
        Selector guidance
      </Title>
      <div className="mt-10 grid grid-cols-[1fr_1fr] gap-10">
        <div className="card flex flex-col gap-5 !p-10">
          <Chip kind="solid">before: browser defaults</Chip>
          <span className="text-[44px] font-bold" style={{ margin: 0 }}>
            Heading
          </span>
          <span className="text-[30px] opacity-70">
            Browsers add default spacing and styles to many elements.
          </span>
        </div>
        <Panel title="reset.css" className="dk">
          <div className="p-8">
            <CodeX size={40} code={`* {\n  margin: 0;\n  padding: 0;\n}`} />
            <Chip kind="good" className="mt-6">
              start every element from zero
            </Chip>
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

const uniVsBody: SlideDef = {
  title: "Universal vs body",
  steps: 2,
  render: (step, n) => {
    const rows = [
      ["Works through", "inheritance", "direct match"],
      ["Properties", "only text properties", "any property, incl. box model"],
      ["Typical use", "set default text properties", "reset default styles"],
    ];
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title
          size="md"
          lead={
            step === 0
              ? "Both can reach every element, but they work differently."
              : "It is more common to apply global text styles on the body."
          }
        >
          Universal selector vs. body
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_760px] gap-10">
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-[200px_1fr_1fr] gap-4 px-4 text-[28px] font-bold">
              <span />
              <span className="mono text-center" style={{ color: RED }}>
                body
              </span>
              <span className="mono text-center" style={{ color: RED }}>
                *
              </span>
            </div>
            {rows.map((r) => (
              <div
                key={r[0]}
                className="panel dk grid grid-cols-[200px_1fr_1fr] items-center gap-4 !px-4 !py-5 text-[26px]"
              >
                <span className="font-bold opacity-70">{r[0]}</span>
                <span className="text-center">{r[1]}</span>
                <span className="text-center">{r[2]}</span>
              </div>
            ))}
          </div>
          <Panel
            title="app.css"
            className="dk"
            style={{ opacity: step === 1 ? 1 : 0.35, transition: "opacity .6s" }}
          >
            <div className="p-8">
              <CodeX
                size={34}
                code={`body {\n  color: black;\n  font-weight: 400;\n  font-family: Arial, sans-serif;\n}`}
              />
              {step === 1 && (
                <Chip kind="good" className="mt-6">
                  global text styles → body
                </Chip>
              )}
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

/* ================= PSEUDO-ELEMENTS ================= */
const peOpener: SlideDef = {
  title: "Pseudo-elements",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Selectors"
      title="Pseudo-elements"
      selector="pseudo-elements"
      items={["text-styling", "selection", "content-insertion"]}
      icon={<Sparkles size={50} />}
    />
  ),
};

const peSyntax: SlideDef = {
  title: "Pseudo-element syntax",
  steps: 3,
  render: (step, n) => {
    const parts = [
      { t: "h2", l: "selector", c: "#c2255c" },
      { t: "::", l: "double colon", c: "var(--primary)" },
      { t: "first-letter", l: "pseudo-element name", c: "#1c7ed6" },
    ];
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="md"
          lead="A pseudo-element styles a part of an element. It is written with a double colon."
        >
          Pseudo-element syntax
        </Title>
        <div className="mt-24 flex justify-center">
          {parts.map((p, i) => (
            <div key={p.t} className="flex flex-col items-center">
              <span
                className="mono text-[130px] font-bold leading-none transition-all duration-500"
                style={{ color: p.c, opacity: step >= i ? 1 : 0.15 }}
              >
                {p.t}
              </span>
              <span
                className="mono mt-8 rounded-full border-2 px-6 py-2 text-[26px] font-bold transition-all duration-500"
                style={{ borderColor: p.c, color: p.c, opacity: step >= i ? 1 : 0 }}
              >
                {p.l}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-20 flex justify-center">
          <Chip kind="soft">pseudo-class → one colon · pseudo-element → two colons</Chip>
        </div>
      </Slide>
    );
  },
};

const LOREM =
  "Cascading Style Sheets describe how HTML elements should look. A short paragraph is enough to see the effect of each pseudo-element in action.";
const peKinds: SlideDef = {
  title: "Pseudo-element types",
  steps: 4,
  render: (step, n) => {
    const css = [
      `p::first-letter {\n  font-size: 3em;\n  color: red;\n  float: left;\n}`,
      `p::first-line {\n  font-weight: 700;\n  color: red;\n}`,
      `p::selection {\n  background: red;\n  color: white;\n}`,
      `a::before {\n  content: "→ ";\n}\n\na::after {\n  content: " ↗";\n}`,
    ][step]!;
    const lead = [
      "::first-letter styles the first letter — a classic drop cap.",
      "::first-line styles the opening line of a paragraph.",
      "::selection styles the text the user highlights.",
      "::before and ::after insert content around an element.",
    ][step]!;
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <style>{`
          .pe-a::first-letter{font-size:3.2em;color:#e03131;float:left;line-height:.9;margin-right:10px;font-weight:700}
          .pe-b::first-line{font-weight:700;color:#e03131}
          .pe-d::before{content:"→ ";color:#e03131}
          .pe-d::after{content:" ↗";color:#e03131}
        `}</style>
        <Title size="md" lead={lead}>
          Pseudo-elements
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_820px] gap-10">
          <Panel title="app.css" className="dk">
            <div className="p-8">
              <CodeX size={38} code={css} />
            </div>
          </Panel>
          <div
            className="card !p-10 !text-ink"
            style={{ background: "#fff", fontFamily: "Inter, sans-serif", minHeight: 360 }}
          >
            {step === 0 && <p className="pe-a text-[34px] leading-snug">{LOREM}</p>}
            {step === 1 && (
              <p className="pe-b text-[34px] leading-snug" style={{ width: 640 }}>
                {LOREM}
              </p>
            )}
            {step === 2 && (
              <p className="text-[34px] leading-snug">
                Cascading Style Sheets describe{" "}
                <span style={{ background: "#e03131", color: "#fff" }}>
                  how HTML elements should look.
                </span>{" "}
                A short paragraph is enough to see the effect.
              </p>
            )}
            {step === 3 && (
              <a className="pe-d text-[52px] font-bold" style={{ color: "#1c7ed6" }}>
                Read more
              </a>
            )}
            <div className="mt-6">
              <Say kind="good">
                {["drop cap", "first line only", "user selection", "generated content"][step]}
              </Say>
            </div>
          </div>
        </div>
      </Slide>
    );
  },
};

/* ================= MODULE 04 ================= */
const mod04: SlideDef = {
  title: "Module 04 · CSS Box Model",
  steps: 1,
  render: (_s, n) => (
    <ModuleOpener
      n={n}
      num="04"
      module="css-box-model"
      title="CSS Box Model"
      topics={["HTML element boxes", "The CSS box model"]}
      icon={<SquareDashed size={72} strokeWidth={1.8} />}
    />
  ),
};

const bmIntro: SlideDef = {
  title: "CSS Box Model introduction",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module="css-box-model"
      parent="CSS Box Model"
      title="CSS Box Model Introduction"
      selector="box-model-intro"
      items={["html-element-boxes", "the-css-box-model"]}
      icon={<SquareDashed size={50} />}
    />
  ),
};

export const BATCH2_SELECTORS_D: SlideDef[] = [
  uniOpener,
  uniApply,
  uniGuide,
  uniVsBody,
  peOpener,
  peSyntax,
  peKinds,
  mod04,
  bmIntro,
];

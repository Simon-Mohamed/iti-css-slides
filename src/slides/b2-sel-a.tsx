import { ArrowRight, ChevronsRight, MousePointerClick } from "lucide-react";
import { Chip, Code, ModuleOpener, Panel, S, Slide, Tip, Title, U, Win } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";
import { Hero } from "./mocks";
import { Paylane, PinnedHero } from "./mocks2";

const MOD = "css-selectors";

/* tiny reusable preview card: a browser with page content at natural size */
function Preview({
  url = "index.html",
  children,
  className = "",
  style,
}: {
  url?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties | undefined;
}) {
  return (
    <Win url={url} className={className} {...(style ? { style } : {})}>
      <div className="bg-white p-8 text-ink" style={{ fontFamily: "Inter, sans-serif" }}>
        {children}
      </div>
    </Win>
  );
}

/* ================= module opener ================= */
const moduleOpener: SlideDef = {
  title: "Module 03 · CSS Selectors",
  steps: 1,
  render: (_s, n) => (
    <ModuleOpener
      n={n}
      num="03"
      module={MOD}
      title="CSS Selectors"
      topics={[
        "Type selector",
        "The cascade",
        "Grouping",
        "ID & class",
        "Pseudo-classes",
        "Combinators",
        "Specificity",
        "Inheritance",
        "Universal selector",
        "Pseudo-elements",
      ]}
      icon={<MousePointerClick size={72} strokeWidth={1.8} />}
    />
  ),
};

/* ================= type selector ================= */
const typeOpener: SlideDef = {
  title: "Type selector",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Selectors"
      title="Type selector"
      selector="type-selector"
      items={["css-selectors", "type-selector"]}
      icon={<MousePointerClick size={50} />}
    />
  ),
};

const anatomy: SlideDef = {
  title: "Selectors choose elements",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Selectors allow us to select HTML elements to apply CSS rules.">
        CSS selectors
      </Title>
      <div className="mt-12 grid grid-cols-[860px_1fr] items-center gap-14">
        <Panel title="style.css" className="dk">
          <div className="p-10">
            <div className="code" style={{ fontSize: 60, lineHeight: 1.45 }}>
              <div>
                <Tip label="selector">
                  <S>h1</S>
                </Tip>{" "}
                <U>{"{"}</U>
              </div>
              <div className="code-line" style={{ opacity: step === 1 ? 1 : 0.55 }}>
                <span className="tk-prop">font-size</span>
                <U>: </U>
                <span className="tk-val">20px</span>
                <U>;</U>
              </div>
              <div className="code-line" style={{ opacity: step === 1 ? 1 : 0.55 }}>
                <span className="tk-prop">color</span>
                <U>: </U>
                <span
                  className="mr-[0.3em] inline-block h-[0.65em] w-[0.65em] border-2 border-current align-[-0.02em]"
                  style={{ background: "blue" }}
                />
                <span className="tk-val">blue</span>
                <U>;</U>
              </div>
              <div>
                <U>{"}"}</U>
              </div>
            </div>
          </div>
        </Panel>
        <div className="flex flex-col gap-5">
          <span className="mono text-[26px] font-bold opacity-70">
            {step === 0 ? "before: the browser's default h1" : "after: the rule is applied"}
          </span>
          <Preview url="banjo-skateboard.html">
            <h1
              style={{
                fontWeight: 700,
                fontSize: step === 0 ? 44 : 20,
                color: step === 0 ? "#111" : "blue",
                transition: "all .7s cubic-bezier(.2,.8,.2,1)",
                margin: 0,
              }}
            >
              Banjo Skateboard
            </h1>
            <p style={{ fontSize: 22, marginTop: 14, color: "#444" }}>
              The paragraph is not an h1, so the rule does not touch it.
            </p>
          </Preview>
        </div>
      </div>
    </Slide>
  ),
};

const RANGE = [
  { tok: "#", name: "Basic selectors", sub: "type · id · class" },
  { tok: "ul > li", name: "Combinator selectors", sub: "relationships" },
  { tok: "a:hover", name: "Pseudo-class selectors", sub: "states" },
  { tok: "::before", name: "Pseudo-element selectors", sub: "parts of an element" },
];
const range: SlideDef = {
  title: "Range of CSS selectors",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="There is a large range of CSS selectors, from broad styling to specific visual details."
      >
        Range of CSS selectors
      </Title>
      <div className="relative mt-10 h-[500px]">
        {RANGE.map((r, i) => (
          <div
            key={r.tok}
            className="card pop absolute w-[370px] !p-7"
            style={{
              left: i * 420,
              top: 175 - i * 62,
              animationDelay: `${i * 0.1}s`,
              ...(i === 0 && step === 1 ? { borderColor: "var(--primary)" } : {}),
            }}
          >
            <div className="mono text-[56px] font-black text-primary">{r.tok}</div>
            <div className="mt-3 font-display text-[34px] font-extrabold leading-tight">
              {r.name}
            </div>
            <div className="mono mt-1 text-[22px] opacity-60">{r.sub}</div>
          </div>
        ))}
        {step === 1 && (
          <span className="pin pop" style={{ left: 30, top: 105 }}>
            used a lot
          </span>
        )}
        <div className="absolute bottom-0 left-0 right-0 flex items-center gap-4">
          <span className="mono text-[26px] font-bold opacity-70">broad styling</span>
          <div
            className="h-[10px] flex-1 rounded-full"
            style={{ background: "linear-gradient(90deg, var(--primary-soft), var(--primary))" }}
          />
          <ArrowRight className="text-primary" size={36} />
          <span className="mono text-[26px] font-bold opacity-70">specific visual details</span>
        </div>
      </div>
    </Slide>
  ),
};

const typeSel: SlideDef = {
  title: "Type selector",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Selects elements based on their tag name.">
        Type selector
      </Title>
      {step === 0 ? (
        <div className="mt-20 grid grid-cols-[1fr_200px_1fr] items-center gap-6">
          <div className="card text-center !p-10">
            <div className="mono text-[64px] font-extrabold">
              <U>{"<"}</U>
              <span
                className="tk-tag"
                style={{ outline: "4px solid var(--primary)", borderRadius: 8 }}
              >
                h1
              </span>
              <U>{">"}</U>
              Heading
              <U>{"</"}</U>
              <span className="tk-tag">h1</span>
              <U>{">"}</U>
            </div>
            <div className="mono mt-4 text-[26px] opacity-70">the tag name</div>
          </div>
          <ChevronsRight className="mx-auto text-primary" size={120} strokeWidth={2.5} />
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <div className="code" style={{ fontSize: 56 }}>
                <Tip label="type selector">
                  <S>h1</S>
                </Tip>{" "}
                <U>{"{"}</U>
                <div className="code-line">
                  <span className="tk-prop">font-size</span>
                  <U>: </U>
                  <span className="tk-val">20px</span>
                  <U>;</U>
                </div>
                <U>{"}"}</U>
              </div>
            </div>
          </Panel>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-[760px_1fr] items-center gap-12">
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <CodeX size={50} code={`h1 {\n  color: blue;\n}`} hl={[1]} />
            </div>
          </Panel>
          <Preview url="three-elements.html">
            <h1 style={{ margin: 0, fontSize: 38, color: "blue", transition: "color .6s" }}>
              First heading
            </h1>
            <p style={{ fontSize: 26, margin: "12px 0" }}>A paragraph stays black.</p>
            <h1 style={{ margin: 0, fontSize: 38, color: "blue" }}>Second heading</h1>
            <div className="mt-5 flex gap-3">
              <span className="mono text-[24px] font-bold" style={{ color: "#16803c" }}>
                every h1 matches
              </span>
              <span className="mono text-[24px] font-bold" style={{ color: "#888" }}>
                p does not
              </span>
            </div>
          </Preview>
        </div>
      )}
    </Slide>
  ),
};

const typeGuide: SlideDef = {
  title: "Type selector guidance",
  steps: 2,
  render: (step, n) => {
    const A = {
      brand: "Plano",
      head: <>Schedule meetings without the hassle</>,
      sub: "Plano takes the back-and-forth out of booking with a link anyone can use.",
      btns: ["Create a schedule"],
      st: { hFs: 58, pFs: 20, accent: "#2f6bff", bg: "#f4f7ff" },
    };
    const B = {
      brand: "Kiln",
      head: <>Your projects in one place, not all over the place</>,
      sub: "Plan, collaborate and complete projects from one app instead of five.",
      btns: ["Start a project"],
      st: { hFs: 54, pFs: 20, accent: "#e0533a", bg: "#fff6f1" },
    };
    const v = step === 0 ? A : B;
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="sm"
          lead="It is useful for setting global styles to ensure consistency: they apply everywhere."
        >
          Type selector guidance
        </Title>
        <Win
          url="example.app"
          className="absolute bottom-0 left-0"
          style={{ width: 1300, height: 610 }}
        >
          <Hero
            key={step}
            brand={v.brand}
            head={v.head}
            sub={v.sub}
            btns={v.btns}
            st={v.st}
            h={558}
            m={{ mark: ["h", "p", "btns"], notes: { h: "h1", p: "p", btns: "a" } }}
          />
        </Win>
        <div className="absolute bottom-6 right-0 flex flex-col gap-4">
          <Chip kind={step === 0 ? "solid" : "soft"}>site A</Chip>
          <Chip kind={step === 1 ? "solid" : "soft"}>site B</Chip>
          <span className="mono w-[260px] text-[24px] font-bold leading-snug opacity-70">
            same h1, p and a rules on both
          </span>
        </div>
      </Slide>
    );
  },
};

/* ================= the cascade ================= */
const cascadeOpener: SlideDef = {
  title: "The cascade",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Selectors"
      title="The cascade"
      selector="the-cascade"
      items={["style-priority", "stylesheet-priority"]}
      icon={<MousePointerClick size={50} />}
    />
  ),
};

const cascade1: SlideDef = {
  title: "Later styles take priority",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Styles declared later will take priority.">
        The cascade
      </Title>
      <span className="pin pop" style={{ right: 0, top: 30 }}>
        flows from one stage to the next
      </span>
      <div className="mt-12 grid grid-cols-[820px_1fr] items-center gap-14">
        <div className="relative h-[540px]">
          <Panel
            title="rule 1"
            className="dk absolute left-0 top-0 w-[660px] transition-all duration-700"
            style={{ opacity: step === 1 ? 0.55 : 1 }}
          >
            <div className="p-7">
              <CodeX
                size={40}
                code={`h1 {\n  color: blue;\n}`}
                strike={step === 1 ? [2] : []}
                del={step === 1 ? [2] : []}
              />
            </div>
          </Panel>
          {step === 1 && (
            <Panel
              title="rule 2 · declared later"
              className="dk pop absolute left-[150px] top-[260px] w-[660px]"
              style={{ boxShadow: "0 0 0 5px var(--primary), 0 50px 80px -30px #000" }}
            >
              <div className="p-7">
                <CodeX size={40} code={`h1 {\n  color: green;\n}`} add={[2]} />
              </div>
            </Panel>
          )}
          {step === 1 && (
            <span className="pin pop" style={{ left: 150, top: 515 }}>
              green overrides blue
            </span>
          )}
        </div>
        <Preview url="banjo-skateboard.html">
          <h1
            style={{
              margin: 0,
              fontSize: 56,
              color: step === 0 ? "blue" : "green",
              transition: "color .7s",
            }}
          >
            Banjo Skateboard
          </h1>
          <div className="mt-5 mono text-[24px] font-bold" style={{ color: "#666" }}>
            h1 color → {step === 0 ? "blue" : "green"}
          </div>
        </Preview>
      </div>
    </Slide>
  ),
};

const cascade2: SlideDef = {
  title: "Stylesheet order",
  steps: 3,
  render: (step, n) => {
    const swapped = step === 2;
    const first = swapped ? "app2.css" : "app.css";
    const second = swapped ? "app.css" : "app2.css";
    const size = step === 0 ? 12 : swapped ? 12 : 52;
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="sm"
          lead={
            step === 2
              ? "Swap the order and the winner changes: the stylesheet declared later still wins."
              : "Style sheets declared later will take priority."
          }
        >
          The cascade
        </Title>
        <div className="mt-6 grid grid-cols-[600px_420px_1fr] items-start gap-8">
          <div>
            <div className="mono mb-3 text-[26px] font-bold text-primary">index.html</div>
            <Panel className="dk">
              <div className="p-6">
                <Code
                  lang="html"
                  size={22}
                  code={`<head>\n  <link rel="stylesheet" href="${first}">${step >= 1 ? `\n  <link rel="stylesheet" href="${second}">` : ""}\n</head>`}
                  hl={step === 0 ? [2] : [3]}
                />
              </div>
            </Panel>
          </div>
          <div className="flex flex-col gap-5">
            <div
              className="card !rounded-[34px_12px_12px_12px] !p-6"
              style={{ opacity: step === 0 || !swapped ? 1 : 1 }}
            >
              <div className="mono mb-2 text-[24px] font-bold text-primary">app.css</div>
              <CodeX
                size={34}
                code={`h1 {\n  font-size: 12px;\n}`}
                strike={step === 1 ? [2] : []}
                del={step === 1 ? [2] : []}
                add={swapped ? [2] : []}
              />
            </div>
            {step >= 1 && (
              <div className="card pop !rounded-[34px_12px_12px_12px] !p-6">
                <div className="mono mb-2 text-[24px] font-bold text-primary">app2.css</div>
                <CodeX
                  size={34}
                  code={`h1 {\n  font-size: 52px;\n}`}
                  add={step === 1 ? [2] : []}
                  strike={swapped ? [2] : []}
                  del={swapped ? [2] : []}
                />
              </div>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <span className="mono text-[24px] font-bold opacity-70">
              result: font-size {size}px
            </span>
            <Preview url="index.html" style={{ minHeight: 300 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: size,
                  fontWeight: 700,
                  transition: "font-size .7s cubic-bezier(.2,.8,.2,1)",
                }}
              >
                Banjo Skateboard
              </h1>
            </Preview>
            {step >= 1 && (
              <span className="pin pop !static w-fit">
                {swapped ? "12px declared last → wins" : "52px overrides 12px"}
              </span>
            )}
          </div>
        </div>
      </Slide>
    );
  },
};

/* ================= grouping ================= */
const groupOpener: SlideDef = {
  title: "Grouping selectors",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Selectors"
      title="Grouping selectors"
      selector="grouping-selectors"
      items={["grouping-shared-styles", "grouping-and-cascading"]}
      icon={<MousePointerClick size={50} />}
    />
  ),
};

const grouping: SlideDef = {
  title: "Grouping shared styles",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Selectors can be comma separated to apply shared styles.">
        Grouping selectors
      </Title>
      <div className="mt-12 grid grid-cols-[720px_160px_1fr] items-center gap-6">
        <Panel title="two rules" className="dk">
          <div className="p-7">
            <CodeX
              size={36}
              code={`h1 {\n  color: blue;\n}\n\nh2 {\n  color: blue;\n}`}
              dim={step === 1 ? [1, 2, 3, 4, 5, 6, 7] : []}
            />
          </div>
        </Panel>
        <ChevronsRight className="mx-auto text-primary" size={110} strokeWidth={2.5} />
        <div className="relative">
          {step === 1 ? (
            <Panel title="one rule" className="dk pop">
              <div className="p-7 pt-14">
                <div className="code" style={{ fontSize: 56 }}>
                  <div>
                    <span className="tk-sel">h1</span>
                    <Tip label="comma separated">
                      <U>,</U>
                    </Tip>{" "}
                    <span className="tk-sel">h2</span> <U>{"{"}</U>
                  </div>
                  <div className="code-line">
                    <span className="tk-prop">color</span>
                    <U>: </U>
                    <span
                      className="mr-[0.3em] inline-block h-[0.65em] w-[0.65em] border-2 border-current"
                      style={{ background: "blue" }}
                    />
                    <span className="tk-val">blue</span>
                    <U>;</U>
                  </div>
                  <U>{"}"}</U>
                </div>
              </div>
            </Panel>
          ) : (
            <div className="grid h-[290px] place-items-center rounded-[40px] border-[4px] border-dashed border-border text-[30px] font-bold opacity-50">
              merge the shared declarations
            </div>
          )}
        </div>
      </div>
      <div className="mt-6 flex gap-6">
        <Chip kind={step === 1 ? "good" : "soft"}>
          {step === 1 ? "same styles, written once" : "same declaration written twice"}
        </Chip>
      </div>
    </Slide>
  ),
};

const groupCascade: SlideDef = {
  title: "Grouping selectors and cascading",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="We can use the CSS cascade to add new rules to previous rules.">
        Grouping selectors and cascading
      </Title>
      <div className="mt-8 grid grid-cols-2 gap-10">
        <Panel title="before" className="dk" style={{ opacity: step === 0 ? 1 : 0.4 }}>
          <div className="p-7">
            <CodeX
              size={34}
              lh={1.45}
              code={`h1 {\n  font-size: 62px;\n  color: #495057;\n}\n\nh2 {\n  font-size: 48px;\n  color: #495057;\n}`}
              del={step === 0 ? [3, 8] : []}
              tags={
                step === 0
                  ? {
                      3: <span className="pin !static">repeated</span>,
                      8: <span className="pin !static">repeated</span>,
                    }
                  : {}
              }
            />
          </div>
        </Panel>
        <Panel title="after" className="dk">
          <div className="p-7">
            {step === 0 ? (
              <div className="grid h-[380px] place-items-center text-[30px] font-bold opacity-50">
                group the shared color
              </div>
            ) : (
              <CodeX
                size={34}
                lh={1.45}
                code={`h1, h2 {\n  color: #495057;\n}\n\nh1 {\n  font-size: 62px;\n}\n\nh2 {\n  font-size: 48px;\n}`}
                hl={step === 1 ? [1, 2, 3] : []}
                add={step === 2 ? [5, 6, 7, 9, 10, 11] : []}
                tags={
                  step === 1
                    ? { 1: <span className="pin !static">defined once</span> }
                    : step === 2
                      ? {
                          5: <span className="pin !static">added</span>,
                          9: <span className="pin !static">added</span>,
                        }
                      : {}
                }
              />
            )}
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

/* ================= ID & class ================= */
const idOpener: SlideDef = {
  title: "ID & class selectors",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Selectors"
      title="ID & class selectors"
      selector="id-class-selectors"
      items={["type-selector-limits", "id-selector", "class-selector"]}
      icon={<MousePointerClick size={50} />}
    />
  ),
};

const LIM = [
  {
    lead: "Sometimes we want to apply specific styles to a single element.",
    mark: ["hp1"],
    notes: { hp1: "white paragraph text only on the hero" },
  },
  {
    lead: "Sometimes we want to apply specific styles to a single element.",
    mark: ["lp1"],
    notes: { lp1: "grey paragraph text everywhere else" },
  },
  {
    lead: "Sometimes we want to apply specific styles to multiple elements.",
    mark: ["lp1", "lp2"],
    notes: { lp1: "grey text on the testimonials", lp2: "grey" },
  },
  {
    lead: "Sometimes we want to apply specific styles to multiple elements.",
    mark: ["hp1", "hp2"],
    notes: { hp1: "white text on the hero", hp2: "white" },
  },
];
const limits: SlideDef = {
  title: "Limitations with type selectors",
  steps: LIM.length,
  render: (step, n) => {
    const p = LIM[step]!;
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title size="sm" lead={p.lead}>
          Limitations with type selectors
        </Title>
        <Win
          url="paylane.example"
          className="absolute bottom-0 left-0"
          style={{ width: 1500, height: 612 }}
        >
          <Paylane key={step} m={{ mark: p.mark, notes: p.notes, below: ["hp2", "lp2"] }} />
        </Win>
      </Slide>
    );
  },
};

const PS = ["Copper mug", "Biodiesel tattooed", "Coloring book"];
const idSel: SlideDef = {
  title: "The ID selector",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="sm"
        lead="Selects an element based on a unique id attribute and can only be used once."
      >
        The ID selector
      </Title>
      <div className="mt-6 grid grid-cols-2 gap-8">
        <div>
          <div className="mono mb-2 text-[26px] font-bold" style={{ color: "var(--tk-attr)" }}>
            index.html
          </div>
          <Panel className="dk">
            <div className="relative p-6">
              <Code
                lang="html"
                size={29}
                code={`<body>\n  <p id="red-text">Copper mug</p>\n  <p>Biodiesel tattooed</p>\n  <p>Coloring book</p>\n</body>`}
                hl={[2]}
              />
              <span className="pin pop" style={{ right: 20, top: 66 }}>
                id attribute
              </span>
            </div>
          </Panel>
        </div>
        <div>
          <div className="mono mb-2 text-[26px] font-bold" style={{ color: "var(--tk-attr)" }}>
            app.css
          </div>
          <Panel className="dk">
            <div className="relative p-6">
              <CodeX
                size={34}
                code={
                  step === 0
                    ? `p {\n  color: grey;\n}`
                    : `p {\n  color: grey;\n}\n\n#red-text {\n  color: red;\n}`
                }
                hl={step >= 1 ? [4] : []}
              />
              {step >= 1 && (
                <span className="pin pop" style={{ right: 20, top: 170 }}>
                  hash symbol
                </span>
              )}
            </div>
          </Panel>
        </div>
      </div>
      <div className="mt-8 flex items-center gap-8">
        <div className="card flex flex-1 items-center gap-10 !rounded-[40px_14px_14px_14px] !p-6">
          {PS.map((t, i) => (
            <span
              key={t}
              className="text-[24px] font-semibold transition-colors duration-700"
              style={{ color: step >= 1 && i === 0 ? "red" : "grey" }}
            >
              {t}
            </span>
          ))}
        </div>
        {step === 2 && <Chip kind="solid">an id can only be used once</Chip>}
      </div>
    </Slide>
  ),
};

const classSel: SlideDef = {
  title: "The class selector",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="sm"
        lead="Selects one or more elements based on a class attribute that can be used multiple times."
      >
        The class selector
      </Title>
      <div className="mt-8 grid grid-cols-3 gap-6">
        {PS.map((t, i) => {
          const isId = i === 0;
          const on = !isId && step >= 1;
          return (
            <div key={t} className="card !rounded-[40px_14px_14px_14px] !p-7">
              <div className="mono text-[26px] leading-snug">
                <U>{"<"}</U>
                <span className="tk-tag">p</span>
                {isId ? (
                  <>
                    {" "}
                    <span className="tk-attr">id</span>
                    <U>=</U>
                    <span className="tk-str">"red-text"</span>
                  </>
                ) : (
                  <>
                    {" "}
                    <span
                      className="tk-attr"
                      style={{
                        outline: step === 0 ? "none" : "3px solid var(--primary)",
                        borderRadius: 6,
                      }}
                    >
                      class
                    </span>
                    <U>=</U>
                    <span className="tk-str">"blue-text"</span>
                  </>
                )}
                <U>{">"}</U>
              </div>
              <div
                className="mt-6 text-[44px] font-bold transition-colors duration-700"
                style={{ color: isId ? "red" : on ? "blue" : "#444" }}
              >
                {t}
              </div>
            </div>
          );
        })}
      </div>
      {step >= 1 && (
        <div className="relative mt-10 flex items-center gap-10">
          <Panel title="app.css" className="dk pop w-[640px]">
            <div className="relative p-7">
              <CodeX size={46} code={`.blue-text {\n  color: blue;\n}`} hl={[1]} />
              {step === 2 && (
                <span className="pin pop" style={{ right: 24, top: 24 }}>
                  full stop
                </span>
              )}
            </div>
          </Panel>
          {step === 2 && (
            <span className="text-[34px] font-semibold leading-snug text-muted-foreground">
              One class, <b className="text-primary">many elements</b>: both blue-text paragraphs
              match.
            </span>
          )}
        </div>
      )}
    </Slide>
  ),
};

const classGuide: SlideDef = {
  title: "Classes over IDs",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Classes are often preferred over IDs because they offer greater flexibility and reusability."
      >
        Selector guidance
      </Title>
      <div className="mt-4 grid grid-cols-[1fr_600px] gap-10">
        <div>
          <span className="pin pop !static mb-3 inline-block">
            {step === 0
              ? "we can start with one"
              : "we can easily add styles as the project scales"}
          </span>
          <Panel title="index.html" className="dk">
            <div className="p-7">
              <Code
                lang="html"
                size={28}
                code={`<body>\n  <p class="red-text">Copper mug</p>\n  ${step === 1 ? '<p class="red-text">Biodiesel tattooed</p>' : "<p>Biodiesel tattooed</p>"}\n  <p>Coloring book</p>\n</body>`}
                hl={step === 0 ? [2] : [2, 3]}
              />
            </div>
          </Panel>
        </div>
        <div className="flex flex-col gap-6">
          <Panel title="app.css" className="dk">
            <div className="p-7">
              <CodeX
                size={30}
                lh={1.35}
                code={`p {\n  color: grey;\n}\n\n.red-text {\n  color: red;\n}`}
              />
            </div>
          </Panel>
          <div className="card flex flex-col gap-0 !p-3">
            {PS.map((t, i) => (
              <span
                key={t}
                className="text-[34px] font-semibold transition-colors duration-700"
                style={{ color: i === 0 || (i === 1 && step === 1) ? "red" : "grey" }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  ),
};

/* button builder */
const BTN_BASE = `.btn {\n  display: inline-block;\n  text-decoration: none;\n  padding: 1.5rem 3rem;\n  border-radius: 8px;\n  font-size: 1.6rem;\n}`;
const buttons: SlideDef = {
  title: "Component classes",
  steps: 4,
  render: (step, n) => {
    const variant = step === 0 ? null : step === 2 ? "secondary" : "primary";
    const both = step === 3;
    const cls = variant ? `btn btn-${variant}` : "btn";
    const css =
      step === 0
        ? BTN_BASE
        : both
          ? `.btn-primary {\n  background-color: #339af0;\n  color: white;\n}\n\n.btn-secondary {\n  background-color: #9775fa;\n  color: white;\n}`
          : variant === "secondary"
            ? `.btn-secondary {\n  background-color: #9775fa;\n  color: white;\n}`
            : `.btn-primary {\n  background-color: #339af0;\n  color: white;\n}`;
    const base: React.CSSProperties = {
      display: "inline-block",
      textDecoration: "none",
      padding: "24px 48px",
      borderRadius: 8,
      fontSize: 25.6,
      fontFamily: "Inter, sans-serif",
      border: "2px solid #c7c9d1",
      color: "#555",
      background: "#f1f2f5",
      transition: "all .6s",
    };
    const prim: React.CSSProperties = {
      background: "#339af0",
      color: "#fff",
      borderColor: "#339af0",
    };
    const sec: React.CSSProperties = {
      background: "#9775fa",
      color: "#fff",
      borderColor: "#9775fa",
    };
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="sm"
          lead="Classes for components are designed to be combined on a single HTML element for a modular approach to styling."
        >
          Selector guidance
        </Title>
        <span className="pin pop" style={{ right: 0, top: 40 }}>
          reusable UI
        </span>
        <div className="mt-6 grid grid-cols-[560px_1fr] gap-8">
          <div className="flex flex-col gap-5">
            <Panel title={step === 0 ? ".btn" : "classes added"} className="dk">
              <div className="p-6">
                <CodeX size={27} lh={1.35} code={step === 0 ? BTN_BASE : css} />
              </div>
            </Panel>
            {step >= 1 && (
              <Chip kind="soft" className="w-fit">
                the .btn rule keeps the structure
              </Chip>
            )}
          </div>
          <div className="flex flex-col gap-8">
            <div className="card flex min-h-[260px] flex-col items-center justify-center gap-6 !p-8">
              {!both ? (
                <span
                  key={cls}
                  className="pop"
                  style={{
                    ...base,
                    ...(variant === "primary" ? prim : variant === "secondary" ? sec : {}),
                  }}
                >
                  Get Started
                </span>
              ) : (
                <div className="flex gap-8">
                  <span style={{ ...base, ...prim }}>Get Started</span>
                  <span style={{ ...base, ...sec }}>Get Started</span>
                </div>
              )}
              <span className="mono text-[24px] font-bold opacity-60">
                {step === 0
                  ? "sets button structure"
                  : both
                    ? "same structure, two looks"
                    : "styles combined"}
              </span>
            </div>
            <Panel className="dk">
              <div className="p-6">
                <Code
                  lang="html"
                  size={22}
                  code={
                    both
                      ? `<a href="register" class="btn btn-primary">\n  Get Started</a>\n<a href="register" class="btn btn-secondary">\n  Get Started</a>`
                      : `<a href="register" class="${cls}">Get Started</a>`
                  }
                  hl={both ? [1, 2, 3, 4] : [1]}
                />
              </div>
            </Panel>
          </div>
        </div>
      </Slide>
    );
  },
};

const typeAndClass: SlideDef = {
  title: "Type selectors for global styles, classes for specifics",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="sm"
        lead="It is common to use type selectors for global styles and class selectors for more specific visual styles."
      >
        Selector guidance
      </Title>
      <Win
        url="pinned.example"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 612 }}
      >
        <PinnedHero
          m={{
            mark: ["h1", "gradient"],
            below: ["gradient"],
            notes: { h1: "h1" },
          }}
        />
      </Win>
    </Slide>
  ),
};

export const BATCH2_SELECTORS_A: SlideDef[] = [
  moduleOpener,
  typeOpener,
  anatomy,
  range,
  typeSel,
  typeGuide,
  cascadeOpener,
  cascade1,
  cascade2,
  groupOpener,
  grouping,
  groupCascade,
  idOpener,
  limits,
  idSel,
  classSel,
  classGuide,
  buttons,
  typeAndClass,
];

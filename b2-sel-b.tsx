import { Link2, MousePointerClick } from "lucide-react";
import { Chip, Panel, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, Tree, SectionOpener2 } from "./kit2";
import type { NodeState, TreeNode } from "./kit2";

const MOD = "css-selectors";

/* ================= PSEUDO-CLASSES ================= */
const pcOpener: SlideDef = {
  title: "Pseudo-classes",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Selectors"
      title="Pseudo-classes"
      selector="pseudo-classes"
      items={["state-based", "condition-based"]}
      icon={<MousePointerClick size={50} />}
    />
  ),
};

/* state vs condition */
const stateVsCond: SlideDef = {
  title: "State vs condition",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "A pseudo-class styles an element when it is in a particular state."
            : "…or when it meets a particular condition in the document."
        }
      >
        Pseudo-classes
      </Title>
      <div className="mt-10 grid grid-cols-2 gap-10">
        <div
          className="card flex flex-col items-center gap-8 !p-10"
          style={{ opacity: step === 0 ? 1 : 0.45, transition: "opacity .6s" }}
        >
          <Chip kind="solid">state</Chip>
          <span
            className="grid h-[110px] w-[330px] place-items-center rounded-[28px_10px_28px_10px] text-[38px] font-bold tracking-wider text-white"
            style={{
              background: step === 0 ? "var(--primary)" : "#999",
              boxShadow: step === 0 ? "0 0 0 10px oklch(0.6 0.2 25 / 0.2)" : "none",
              transition: "all .6s",
            }}
          >
            SUBMIT
          </span>
          <span className="mono text-[30px] font-bold">button:hover</span>
          <span className="text-[28px] opacity-70">the pointer is over the button</span>
        </div>
        <div
          className="card flex flex-col items-center gap-6 !p-10"
          style={{ opacity: step === 1 ? 1 : 0.45, transition: "opacity .6s" }}
        >
          <Chip kind="solid">condition</Chip>
          <div className="flex w-[420px] flex-col overflow-hidden rounded-2xl border-2 border-border">
            {["Item one", "Item two", "Item three", "Item four"].map((t, i) => (
              <span
                key={t}
                className="px-6 py-3 text-[30px] font-semibold"
                style={{
                  background: step === 1 && i % 2 === 1 ? "oklch(0.93 0.06 25)" : "#fff",
                  transition: "background .6s",
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <span className="mono text-[30px] font-bold">li:nth-child(even)</span>
          <span className="text-[28px] opacity-70">the position of the element in its parent</span>
        </div>
      </div>
    </Slide>
  ),
};

/* syntax */
const pcSyntax: SlideDef = {
  title: "Pseudo-class syntax",
  steps: 3,
  render: (step, n) => {
    const parts = [
      { t: "a", l: "selector", c: "var(--tk-sel, #c2255c)" },
      { t: ":", l: "colon", c: "var(--primary)" },
      { t: "hover", l: "pseudo-class name", c: "#1c7ed6" },
    ];
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title
          size="md"
          lead="A pseudo-class is a keyword added to a selector, joined to it with a single colon."
        >
          Pseudo-class syntax
        </Title>
        <div className="mt-24 flex justify-center gap-0">
          {parts.map((p, i) => (
            <div key={p.t} className="flex flex-col items-center">
              <span
                className="mono text-[190px] font-bold leading-none transition-all duration-500"
                style={{ color: p.c, opacity: step >= i ? 1 : 0.15 }}
              >
                {p.t}
              </span>
              <span
                className="mono mt-8 rounded-full border-2 px-6 py-2 text-[28px] font-bold transition-all duration-500"
                style={{ borderColor: p.c, color: p.c, opacity: step >= i ? 1 : 0 }}
              >
                {p.l}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-20 flex justify-center">
          <Chip kind="soft">a single colon : — pseudo-elements will use two</Chip>
        </div>
      </Slide>
    );
  },
};

/* link states */
const LS = [
  { k: "a:link", d: "an unvisited link", c: "#1c7ed6", u: true },
  { k: "a:visited", d: "a link the user has already visited", c: "#7048e8", u: true },
  { k: "a:hover", d: "the pointer is over the link", c: "#f76707", u: true },
  { k: "a:active", d: "the link is being clicked", c: "#c92a2a", u: false },
];
const linkStates: SlideDef = {
  title: "Link state pseudo-classes",
  steps: 4,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="State pseudo-classes are very important and commonly used for hyperlinks."
      >
        State pseudo-classes
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_700px] gap-12">
        <div className="flex flex-col gap-4">
          {LS.map((s, i) => (
            <div
              key={s.k}
              className="card flex items-center gap-6 !px-8 !py-5 transition-all duration-500"
              style={{
                opacity: i <= step ? 1 : 0.35,
                transform: i === step ? "translateX(18px)" : "none",
                borderColor: i === step ? "var(--primary)" : undefined,
              }}
            >
              <span className="mono w-[230px] text-[36px] font-bold">{s.k}</span>
              <span className="flex-1 text-[27px] opacity-75">{s.d}</span>
              <span
                className="text-[34px] font-semibold"
                style={{ color: s.c, textDecoration: s.u ? "underline" : "none" }}
              >
                Link
              </span>
            </div>
          ))}
        </div>
        <Panel title="app.css" className="dk">
          <div className="p-7">
            <CodeX
              size={25}
              lh={1.2}
              hl={[step * 4 + 2]}
              code={`a:link {\n  color: #1c7ed6;\n}\n\na:visited {\n  color: #7048e8;\n}\n\na:hover {\n  color: #f76707;\n}\n\na:active {\n  color: #c92a2a;\n}`
                .split("\n")
                .join("\n")}
            />
          </div>
        </Panel>
      </div>
      <div className="mt-6 flex gap-4">
        <Chip kind={step < 2 ? "solid" : "soft"}>link &amp; visited only apply to anchors</Chip>
        {step >= 2 && <Chip kind="good">hover &amp; active work on most elements</Chip>}
      </div>
    </Slide>
  ),
};

/* guidance */
const pcGuide: SlideDef = {
  title: "Pseudo-class guidance",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "A rule written without a state only covers the default look."
            : "Cover every state and group the ones that share styles."
        }
      >
        Selector guidance
      </Title>
      <div className="mt-10 grid grid-cols-[1fr_1fr] gap-10">
        <div style={{ opacity: step === 0 ? 1 : 0.4, transition: "opacity .6s" }}>
          <Chip kind="soft" className="mb-4">
            bad practice
          </Chip>
          <Panel title="app.css" className="dk">
            <div className="p-7">
              <CodeX size={36} code={`.btn {\n  color: blue;\n}`} />
            </div>
          </Panel>
          <p className="mt-6 text-[30px] opacity-80">
            Only the default state is styled; hover and click look unchanged.
          </p>
        </div>
        <div style={{ opacity: step === 1 ? 1 : 0.2, transition: "opacity .6s" }}>
          <Chip kind="good" className="mb-4">
            good practice
          </Chip>
          <Panel title="app.css" className="dk">
            <div className="p-7">
              <CodeX
                size={31}
                lh={1.35}
                code={`.btn:link,\n.btn:visited {\n  color: blue;\n}\n\na:hover,\na:active {\n  color: darkblue;\n}`}
                tags={step === 1 ? { 1: <span className="pin pop !static">grouped</span> } : {}}
              />
            </div>
          </Panel>
          <p className="mt-6 text-[30px] opacity-80">Covers all states, with grouped selectors.</p>
        </div>
      </div>
    </Slide>
  ),
};

/* conditional */
const ITEMS = ["First item", "Second item", "Third item", "Fourth item", "Last item"];
const COND = [
  { sel: "li:first-child", on: [0] },
  { sel: "li:last-child", on: [4] },
  { sel: "li:nth-child(3)", on: [2] },
];
const condPc: SlideDef = {
  title: "Conditional pseudo-classes",
  steps: 3,
  render: (step, n) => {
    const c = COND[step]!;
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="md"
          lead="Conditional pseudo-classes match an element by its position — useful, but less important than states."
        >
          Conditional pseudo-classes
        </Title>
        <div className="mt-10 grid grid-cols-[640px_1fr] items-start gap-14">
          <div className="flex flex-col gap-3">
            {ITEMS.map((t, i) => (
              <span
                key={t}
                className="card !px-8 !py-4 text-[34px] font-semibold transition-all duration-500"
                style={{
                  background: c.on.includes(i) ? "var(--primary)" : undefined,
                  color: c.on.includes(i) ? "#fff" : undefined,
                  transform: c.on.includes(i) ? "translateX(20px)" : "none",
                }}
              >
                <span className="mono mr-4 opacity-60">{i + 1}</span>
                {t}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <Panel title="app.css" className="dk">
              <div className="p-8">
                <CodeX size={42} code={`${c.sel} {\n  color: white;\n  background: red;\n}`} />
              </div>
            </Panel>
            <div className="flex gap-3">
              {COND.map((x, i) => (
                <Chip key={x.sel} kind={i === step ? "solid" : "soft"}>
                  {x.sel.replace("li", "")}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </Slide>
    );
  },
};

/* ================= COMBINATORS ================= */
const combOpener: SlideDef = {
  title: "Combinators",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Selectors"
      title="Combinators"
      selector="combinators"
      items={["descendant", "child", "adjacent-sibling", "general-sibling"]}
      icon={<Link2 size={50} />}
    />
  ),
};

const COMBOS = [
  { sel: "div p", name: "descendant", d: "any p inside the div", use: true },
  { sel: "div > p", name: "child", d: "a p that is a direct child", use: true },
  { sel: "h1 + p", name: "adjacent sibling", d: "the p right after the h1", use: false },
  { sel: "h1 ~ p", name: "general sibling", d: "every p after the h1", use: false },
];
const combOverview: SlideDef = {
  title: "Combinator overview",
  steps: 4,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Combinators describe the relationship between two selectors.">
        Combinators
      </Title>
      <div className="mt-12 grid grid-cols-4 gap-6">
        {COMBOS.map((c, i) => (
          <div
            key={c.sel}
            className="panel dk flex min-h-[470px] flex-col gap-4 !p-7 transition-all duration-500"
            style={{
              opacity: i <= step ? 1 : 0.15,
              transform: i === step ? "translateY(-14px)" : "none",
            }}
          >
            <span
              className="mono text-[56px] font-bold whitespace-nowrap"
              style={{ color: "oklch(0.8 0.15 25)" }}
            >
              {c.sel}
            </span>
            <span className="text-[34px] font-bold">{c.name}</span>
            <span className="text-[27px] opacity-75">{c.d}</span>
            <span
              className="mono mt-auto w-fit rounded-full px-5 py-2 text-[24px] font-bold"
              style={{
                background: c.use ? "var(--primary)" : "oklch(1 0 0 / .12)",
                color: "#fff",
              }}
            >
              {c.use ? "I sometimes use" : "I don't really use"}
            </span>
          </div>
        ))}
      </div>
    </Slide>
  ),
};

/* DOM tree shared by descendant / child */
const DOM: TreeNode[] = [
  { id: "article", label: ".article", x: 320, y: 0 },
  { id: "h1", label: "h1", x: 0, y: 125, parent: "article" },
  { id: "p1", label: "p", x: 190, y: 125, parent: "article" },
  { id: "p2", label: "p", x: 380, y: 125, parent: "article" },
  { id: "list", label: "div.list", x: 570, y: 125, parent: "article" },
  { id: "ul", label: "ul", x: 430, y: 250, parent: "list" },
  { id: "p3", label: "p", x: 620, y: 250, parent: "list" },
];
const DOMHTML = `<div class="article">\n  <h1>Will Smith</h1>\n  <p>A short list…</p>\n  <p>My 2 favourite…</p>\n  <div class="list">\n    <ul>…</ul>\n    <p>Not a complete list</p>\n  </div>\n</div>`;

function comboSlide(
  title: string,
  lead: string,
  sel: string,
  on: string[],
  note: string,
  extra?: React.ReactNode,
): SlideDef {
  return {
    title,
    steps: 2,
    render: (step, n) => {
      const state: Record<string, NodeState> = { article: "root" };
      if (step === 1) on.forEach((k) => (state[k] = "on"));
      return (
        <Slide tone="light" module={MOD} n={n}>
          <Title size="md" lead={lead}>
            {title}
          </Title>
          <div className="mt-6 grid grid-cols-[860px_1fr] gap-10">
            <div className="card !p-6">
              <Tree nodes={DOM} state={state} w={830} h={350} nodeW={160} nodeH={58} />
            </div>
            <div className="flex flex-col gap-6">
              <Panel title="app.css" className="dk">
                <div className="p-7">
                  <CodeX size={40} code={`${sel} {\n  color: red;\n}`} hl={step === 1 ? [1] : []} />
                </div>
              </Panel>
              <div className="card flex flex-col gap-2 !p-6">
                <span className="mono text-[26px] font-bold opacity-60">result</span>
                <span className="text-[34px] font-semibold">
                  {step === 1 ? `${on.length} elements selected` : "nothing selected yet"}
                </span>
                <span className="text-[26px] opacity-70">{note}</span>
              </div>
            </div>
          </div>
          {step === 1 && extra}
        </Slide>
      );
    },
  };
}

const descendant = comboSlide(
  "Descendant combinator",
  "A space selects every matching element nested anywhere inside the first selector.",
  ".article p",
  ["p1", "p2", "p3"],
  "p, p and the p inside div.list — all nested inside .article",
  <span className="pin pop" style={{ left: 150, top: 640 }}>
    a space — any depth
  </span>,
);
const child = comboSlide(
  "Child combinator",
  "A right angle bracket selects only direct children — the grandchild is skipped.",
  ".article > p",
  ["p1", "p2"],
  "only the two p elements directly inside .article",
  <span className="pin pop" style={{ left: 150, top: 640 }}>
    right angle bracket
  </span>,
);

/* sibling rail */
function siblingSlide(
  title: string,
  lead: string,
  sel: string,
  sym: string,
  on: number[],
  tip: string,
): SlideDef {
  const kids = ["h1", "p", "p", "div.list"];
  return {
    title,
    steps: 2,
    render: (step, n) => (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead={lead}>
          {title}
        </Title>
        <div className="mt-6 flex items-center gap-6">
          <span className="mono text-[110px] font-bold" style={{ color: "oklch(0.8 0.15 25)" }}>
            {sel}
          </span>
          <Chip kind="solid">{sym}</Chip>
        </div>
        <div
          className="relative mt-6 rounded-[28px] border-2 border-dashed px-8 pb-6 pt-12"
          style={{ borderColor: "oklch(1 0 0 / .3)" }}
        >
          <span className="mono absolute left-6 top-3 text-[24px] opacity-70">
            .article · shared parent
          </span>
          <div className="flex items-center gap-6">
            {kids.map((k, i) => {
              const hit = step === 1 && on.includes(i);
              return (
                <div key={i} className="flex items-center gap-6">
                  <span
                    className="mono grid h-[100px] w-[230px] place-items-center rounded-[26px_8px_26px_8px] border-[3px] text-[36px] font-bold transition-all duration-500"
                    style={{
                      background: hit
                        ? "oklch(0.7 0.17 150)"
                        : i === 0
                          ? "var(--primary)"
                          : "oklch(1 0 0 / .1)",
                      borderColor: hit ? "oklch(0.7 0.17 150)" : "oklch(1 0 0 / .35)",
                      transform: hit ? "translateY(-14px) scale(1.06)" : "none",
                    }}
                  >
                    {k}
                  </span>
                  {i < kids.length - 1 && (
                    <span className="mono text-[40px] opacity-40">{sym === "+" ? "→" : "⇢"}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex gap-5">
          <Chip kind="soft">siblings share the same parent</Chip>
          {step === 1 && <Chip kind="good">{tip}</Chip>}
        </div>
      </Slide>
    ),
  };
}
const adjacent = siblingSlide(
  "Adjacent sibling combinator",
  "The plus symbol selects the element that comes immediately next to the first one.",
  "h1 + p",
  "+",
  [1],
  "only the p right after h1",
);
const general = siblingSlide(
  "General sibling combinator",
  "The tilde symbol selects every later sibling that matches — the p inside .list is not a sibling of the heading.",
  "h1 ~ p",
  "~",
  [1, 2],
  "both sibling p elements",
);

export const BATCH2_SELECTORS_B: SlideDef[] = [
  pcOpener,
  stateVsCond,
  pcSyntax,
  linkStates,
  pcGuide,
  condPc,
  combOpener,
  combOverview,
  descendant,
  child,
  adjacent,
  general,
];

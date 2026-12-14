import { LayoutPanelTop } from "lucide-react";
import { Chip, Decl, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";
import { SectionOpener2 } from "./kit2";
import { BoxDiagram } from "./kit3";

const MOD = "css-box-model";
const GREEN = "#2f9e44";
const PURPLE = "#9775fa";

const opener: SlideDef = {
  title: "Display",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="Display"
      selector="display"
      items={["block-vs-inline", "display-property", "inline-block", "design-guidance"]}
      icon={<LayoutPanelTop size={50} />}
    />
  ),
};

/** A purple box used to draw block / inline layouts. */
function Bx({ w, h, label }: { w?: number | string; h: number; label?: string }) {
  return (
    <div
      className="grid place-items-center text-[24px] font-bold"
      style={{
        width: w,
        height: h,
        border: `4px solid ${PURPLE}`,
        color: PURPLE,
        borderRadius: 4,
      }}
    >
      {label}
    </div>
  );
}

const whatAre: SlideDef = {
  title: "What are block and inline elements?",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="All HTML elements are, by default, either a block or an inline element."
      >
        What are block and inline elements?
      </Title>
      <div className="mt-8 grid grid-cols-2 gap-10">
        <div
          className="panel dk flex flex-col items-center gap-5 !p-8 transition-all duration-500"
          style={{
            opacity: step === 0 ? 1 : 0.4,
            borderColor: step === 0 ? "var(--primary)" : undefined,
          }}
        >
          <div className="flex w-full flex-col gap-3">
            <Bx h={56} label="<h1>" />
            <Bx h={56} label="<p>" />
            <Bx h={56} label="<ul>" />
          </div>
          <span className="text-[44px] font-bold" style={{ color: PURPLE }}>
            Block elements
          </span>
          <span className="text-[28px]">Start on a new line</span>
          <span className="text-[28px] font-bold" style={{ color: "#74c0fc" }}>
            Take up the full width of the page
          </span>
          <span className="mono text-[26px] opacity-80">
            &lt;h1&gt; &lt;p&gt; &lt;ul&gt; &lt;li&gt;
          </span>
        </div>
        <div
          className="panel dk flex flex-col items-center gap-5 !p-8 transition-all duration-500"
          style={{
            opacity: step === 1 ? 1 : 0.4,
            borderColor: step === 1 ? "var(--primary)" : undefined,
          }}
        >
          <div className="flex w-full justify-center gap-3" style={{ height: 3 * 56 + 24 }}>
            <Bx w={90} h={3 * 56 + 24} />
            <Bx w={90} h={3 * 56 + 24} />
            <Bx w={90} h={3 * 56 + 24} />
          </div>
          <span className="text-[44px] font-bold" style={{ color: PURPLE }}>
            Inline elements
          </span>
          <span className="text-[28px]">Do not start on a new line</span>
          <span className="text-[24px] opacity-80">(unless after a block element)</span>
          <span className="text-[28px] font-bold" style={{ color: "#74c0fc" }}>
            Only occupy the width of their content
          </span>
          <span className="mono text-[26px] opacity-80">
            &lt;a&gt; &lt;img&gt; &lt;br&gt; &lt;input&gt;
          </span>
        </div>
      </div>
    </Slide>
  ),
};

const blockBox: SlideDef = {
  title: "Block elements and the box model",
  steps: 2,
  render: (step, n) => {
    const props = ["width", "height", "padding", "border", "margin"];
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="md"
          lead="Block elements follow the box model rules, so applying any property works as expected."
        >
          Block elements and the box model
        </Title>
        <div className="mt-6 grid grid-cols-[1fr_520px] gap-10">
          <div
            className="card grid place-items-center !p-6"
            style={{ height: 520, background: "#fff" }}
          >
            <BoxDiagram
              cw={360}
              ch={64}
              k={1.35}
              pad={22}
              bor={5}
              mar={34}
              layers={["content", "padding", "border", "margin"]}
              label="margin"
              text="width × height"
              style={{ border: "none" }}
            />
          </div>
          <div className="flex flex-col gap-3">
            {props.map((p, i) => (
              <div
                key={p}
                className="card flex items-center justify-between !px-6 !py-4 transition-all duration-500"
                style={{
                  opacity: step === 1 || i === 0 ? 1 : 0.3,
                  borderColor: step === 1 ? GREEN : undefined,
                }}
              >
                <span className="mono text-[34px] font-bold">{p}</span>
                <span className="text-[34px] font-bold" style={{ color: GREEN }}>
                  ✓ works
                </span>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
};

const INLINE = [
  {
    p: "width & height",
    c: PURPLE,
    t: "Cannot be set",
    style: { width: 400, height: 90 },
    code: "width: 400px; height: 90px;",
  },
  {
    p: "padding",
    c: "#2f9e44",
    t: "Applies, but only pushes content away horizontally",
    style: { padding: "26px 34px" },
    code: "padding: 26px 34px;",
  },
  {
    p: "border",
    c: "#e03131",
    t: "Applies, but only pushes content away horizontally",
    style: { border: "6px solid #e03131" },
    code: "border: 6px solid red;",
  },
  {
    p: "margin",
    c: "#1c7ed6",
    t: "Only applies horizontally",
    style: { margin: "40px 60px" },
    code: "margin: 40px 60px;",
  },
] as const;

const inlineBox: SlideDef = {
  title: "Inline elements and the box model",
  steps: 4,
  render: (step, n) => {
    const merged = INLINE.slice(0, step + 1).reduce<Record<string, string | number>>(
      (a, x) => ({ ...a, ...x.style }),
      {},
    );
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title
          size="md"
          lead="Inline elements do not follow the box model rules, so some properties do not work as expected."
        >
          Inline elements and the box model
        </Title>
        <div className="mt-6 grid grid-cols-[1fr_760px] gap-10">
          <div className="card !p-10 !text-ink" style={{ background: "#fff", height: 520 }}>
            <p className="text-[34px] leading-[1.5]">
              Some text before the{" "}
              <span
                style={{
                  background: "#d0bfff",
                  whiteSpace: "nowrap",
                  color: "#212529",
                  ...merged,
                }}
              >
                inline element
              </span>{" "}
              and some text that comes after it, which keeps flowing on the same line.
            </p>
            <p className="mono mt-8 text-[26px] font-bold opacity-75">{INLINE[step]!.code}</p>
          </div>
          <div className="flex flex-col gap-3">
            {INLINE.map((x, i) => (
              <div
                key={x.p}
                className="panel dk !px-6 !py-4 transition-all duration-500"
                style={{
                  borderColor: x.c,
                  borderWidth: 3,
                  opacity: i === step ? 1 : 0.35,
                }}
              >
                <span className="mono text-[30px] font-bold" style={{ color: x.c }}>
                  {x.p}
                </span>
                <div className="text-[27px]">{x.t}</div>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
};

const displayProp: SlideDef = {
  title: "display property",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Sets how the element is formatted and positioned.">
        display property
      </Title>
      <div className="mt-24 flex flex-col gap-10">
        <Decl prop="display" value="block" size={96} className="!mx-0" />
        {step === 1 && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-4">
              {["block", "inline", "inline-block", "flex", "grid"].map((v) => (
                <span
                  key={v}
                  className="mono rounded-xl border-2 border-border px-6 py-3 text-[36px] font-bold"
                  style={{ color: GREEN }}
                >
                  {v}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Chip kind="solid">default for block elements: block</Chip>
              <Chip kind="soft">default for inline elements: inline</Chip>
            </div>
          </div>
        )}
      </div>
    </Slide>
  ),
};

const ROWS: { k: string; block: string; ib: string; inl: string }[] = [
  {
    k: "new line",
    block: "Starts on a new line",
    ib: "Does not start on a new line",
    inl: "Does not start on a new line",
  },
  {
    k: "width",
    block: "Takes up full width of a page",
    ib: "Only occupies width of its content",
    inl: "Only occupies width of its content",
  },
  {
    k: "size",
    block: "Width & height can be set",
    ib: "Width & height can be set",
    inl: "Width & height can not be set",
  },
  {
    k: "padding",
    block: "Padding applies",
    ib: "Padding applies",
    inl: "Padding only pushes content away horizontally",
  },
  {
    k: "border",
    block: "Border applies",
    ib: "Border applies",
    inl: "Border only pushes content away horizontally",
  },
  {
    k: "margin",
    block: "Margin applies",
    ib: "Margin applies",
    inl: "Margin only applies horizontally",
  },
];

const inlineBlock: SlideDef = {
  title: "inline-block",
  steps: 2,
  render: (step, n) => {
    const col = (title: string, code: string, key: "block" | "ib" | "inl", on: boolean) => (
      <div
        className="panel dk flex flex-col gap-3 !p-5 transition-all duration-500"
        style={{
          opacity: on ? 1 : 0.15,
          borderColor: key === "ib" && on ? "var(--primary)" : undefined,
        }}
      >
        <span className="text-[38px] font-bold" style={{ color: PURPLE }}>
          {title}
        </span>
        <span className="mono text-[22px]" style={{ color: "#8ce99a" }}>
          {code}
        </span>
        {ROWS.map((r) => (
          <span key={r.k} className="border-t border-white/15 pt-2 text-[24px] leading-tight">
            {r[key]}
          </span>
        ))}
      </div>
    );
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md" lead="Combines features of block and inline elements.">
          inline-block
        </Title>
        <div className="mt-4 grid grid-cols-3 gap-6">
          {col("Block", "display: block;", "block", true)}
          {col("Inline-block", "display: inline-block;", "ib", step === 1)}
          {col("Inline", "display: inline;", "inl", true)}
        </div>
        {step === 1 && (
          <div className="mt-3 flex gap-4">
            <Chip kind="solid">like inline: sits on the same line, fits its content</Chip>
            <Chip kind="soft">like block: width, height, padding, border, margin all apply</Chip>
          </div>
        )}
      </Slide>
    );
  },
};

export const BATCH4_DISPLAY: SlideDef[] = [
  opener,
  whatAre,
  blockBox,
  inlineBox,
  displayProp,
  inlineBlock,
];

import type { CSSProperties, ReactNode } from "react";
import { Cascade, Code, Panel, Slide } from "./kit";
import type { Tone } from "./kit";

/* Batch 2 additions: purely additive building blocks (Batch 1 files are untouched). */

/** Three channel sliders + a live swatch: the RGB mixer. */
export function Mixer({
  rgb,
  height = 470,
  swatchW = 440,
}: {
  rgb: [number, number, number];
  height?: number;
  swatchW?: number;
}) {
  const names = ["R", "G", "B"] as const;
  const tint = ["#ff4d4d", "#3ddc6e", "#4d9bff"];
  return (
    <div className="flex items-end gap-14">
      <div className="flex items-end gap-10">
        {rgb.map((v, i) => (
          <div key={names[i]} className="flex flex-col items-center gap-3">
            <span className="mono text-[44px] font-extrabold" style={{ color: tint[i] }}>
              {v}
            </span>
            <div
              className="relative w-[96px] overflow-hidden rounded-[30px] border-[3px] border-white/20"
              style={{ height, background: "oklch(1 0 0 / 0.07)" }}
            >
              <div
                className="absolute inset-x-0 bottom-0"
                style={{
                  height: `${(v / 255) * 100}%`,
                  background: `linear-gradient(0deg, #000, ${tint[i]})`,
                  transition: "height .8s cubic-bezier(.2,.8,.2,1)",
                }}
              />
              <div
                className="absolute inset-x-2 h-[14px] rounded-full bg-white shadow-[0_6px_14px_rgba(0,0,0,.4)]"
                style={{
                  bottom: `clamp(0px, calc(${(v / 255) * 100}% - 7px), calc(100% - 14px))`,
                  transition: "bottom .8s cubic-bezier(.2,.8,.2,1)",
                }}
              />
            </div>
            <span className="mono text-[34px] font-bold" style={{ color: tint[i] }}>
              {names[i]}
            </span>
          </div>
        ))}
        <div className="mono flex flex-col justify-between self-stretch pb-[84px] pt-[64px] text-[24px] font-bold opacity-70">
          <span>255 max</span>
          <span>0 min</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-5 pb-[10px]">
        <div
          className="rounded-[56px_20px_56px_20px] border-[4px] border-white/25 shadow-[0_40px_70px_-30px_rgba(0,0,0,.8)]"
          style={{
            width: swatchW,
            height: height - 20,
            background: `rgb(${rgb.join(",")})`,
            transition: "background .8s ease",
          }}
        />
        <span className="mono text-[40px] font-extrabold">
          rgb({rgb[0]}, {rgb[1]}, {rgb[2]})
        </span>
      </div>
    </div>
  );
}

/** One place-value column: digit × base^power = value. */
export function PlaceCol({
  digit,
  base,
  power,
  color = "var(--primary)",
  show = true,
}: {
  digit: string;
  base: number;
  power: number;
  color?: string;
  show?: boolean;
}) {
  const d = digit === "F" ? 15 : parseInt(digit, 16);
  return (
    <div
      className="flex w-[300px] flex-col items-center gap-4 transition-opacity"
      style={{ opacity: show ? 1 : 0.15 }}
    >
      <div className="mono text-[40px] font-bold opacity-80">
        {base}
        <sup className="text-[24px]">{power}</sup>
      </div>
      <div
        className="grid h-[150px] w-[150px] place-items-center rounded-[36px_12px_36px_12px] font-display text-[100px] font-black text-white"
        style={{ background: color }}
      >
        {digit}
      </div>
      <div className="mono text-[34px] font-bold">
        {d} × {base ** power}
      </div>
      <div className="mono text-[56px] font-extrabold" style={{ color }}>
        = {d * base ** power}
      </div>
    </div>
  );
}

export function Swatch({
  color,
  size = 120,
  round = "circle",
  label,
  sub,
  dark = false,
  style,
}: {
  color: string;
  size?: number;
  round?: "circle" | "leaf";
  label?: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div className="flex items-center gap-5" style={style}>
      <span
        className="block shrink-0 border-2"
        style={{
          width: size,
          height: size,
          background: color,
          borderRadius: round === "circle" ? "50%" : "34% 12% 34% 12%",
          borderColor: dark ? "oklch(1 0 0 / .2)" : "oklch(0 0 0 / .12)",
          boxShadow: "0 18px 30px -16px rgba(0,0,0,.4)",
        }}
      />
      {(label || sub) && (
        <span className="flex flex-col leading-tight">
          {label && <span className="text-[30px] font-bold">{label}</span>}
          {sub && <span className="mono text-[24px] opacity-70">{sub}</span>}
        </span>
      )}
    </div>
  );
}

/* ---------------- CodeX: CSS block with colour swatches, strike / add / remove markers ---------------- */
const COLOR_RE =
  /^(#[0-9a-fA-F]{3,8}|white|black|red|blue|green|grey|gray|yellow|darkblue|purple|orange)$/;

export function Sw({ c, size = "0.72em" }: { c: string; size?: string }) {
  return (
    <span
      className="mr-[0.35em] inline-block align-[-0.05em]"
      style={{
        width: size,
        height: size,
        background: c,
        borderRadius: 4,
        border: "2px solid currentColor",
        opacity: 1,
      }}
    />
  );
}

function cssNode(line: string): ReactNode {
  const sel = line.match(/^(\s*)([^:{};]+?)(\s*\{)\s*$/);
  if (sel)
    return (
      <>
        {sel[1]}
        <span className="tk-sel">{sel[2]}</span>
        <span className="tk-pun">{sel[3]}</span>
      </>
    );
  const decl = line.match(/^(\s*)([\w-]+)(\s*:\s*)(.*?)(;?)\s*$/);
  if (decl && decl[4]) {
    const v = decl[4].trim();
    return (
      <>
        {decl[1]}
        <span className="tk-prop">{decl[2]}</span>
        <span className="tk-pun">{decl[3]}</span>
        {COLOR_RE.test(v) && <Sw c={v} />}
        <span className="tk-val">{decl[4]}</span>
        <span className="tk-pun">{decl[5]}</span>
      </>
    );
  }
  if (/^\s*[{}]\s*$/.test(line)) return <span className="tk-pun">{line}</span>;
  return line;
}

/** Like Code (css only) with colour swatches and per-line states. */
export function CodeX({
  code,
  hl = [],
  dim = [],
  strike = [],
  add = [],
  del = [],
  size = 34,
  lh,
  className = "",
  tags = {},
}: {
  code: string;
  hl?: number[];
  dim?: number[];
  strike?: number[];
  add?: number[];
  del?: number[];
  size?: number;
  lh?: number;
  className?: string;
  tags?: Record<number, ReactNode>;
}) {
  const lines = code.replace(/^\n|\n$/g, "").split("\n");
  return (
    <div
      className={`code ${className}`}
      style={{ fontSize: size, ...(lh ? { lineHeight: lh } : {}) }}
    >
      {lines.map((l, i) => {
        const k = i + 1;
        const style: CSSProperties = {};
        if (add.includes(k)) {
          style.background = "oklch(0.65 0.17 150 / .18)";
          style.borderLeftColor = "oklch(0.65 0.17 150)";
        }
        if (del.includes(k)) {
          style.background = "oklch(0.6 0.2 25 / .16)";
          style.borderLeftColor = "oklch(0.6 0.2 25)";
        }
        if (strike.includes(k)) style.textDecoration = "line-through";
        return (
          <span
            key={i}
            className={`code-line relative${hl.includes(k) ? " is-hl" : ""}${dim.includes(k) ? " is-dim" : ""}`}
            style={style}
          >
            {l === "" ? " " : cssNode(l)}
            {tags[k] && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2">{tags[k]}</span>
            )}
          </span>
        );
      })}
    </div>
  );
}

/* ---------------- Tree: DOM diagram with highlightable nodes ---------------- */
export type TreeNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  parent?: string;
};
export type NodeState = "on" | "ghost" | "blocked" | "root" | "idle";

export function Tree({
  nodes,
  state = {},
  tags = {},
  w = 900,
  h = 480,
  nodeW = 190,
  nodeH = 62,
}: {
  nodes: TreeNode[];
  state?: Record<string, NodeState>;
  tags?: Record<string, string>;
  w?: number;
  h?: number;
  nodeW?: number;
  nodeH?: number;
}) {
  const by = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const col = (s: NodeState | undefined) =>
    s === "on"
      ? { bg: "oklch(0.7 0.17 150)", fg: "#fff", bd: "oklch(0.7 0.17 150)" }
      : s === "blocked"
        ? { bg: "oklch(0.35 0.08 25)", fg: "#fff", bd: "var(--primary)" }
        : s === "root"
          ? { bg: "var(--primary)", fg: "#fff", bd: "var(--primary)" }
          : s === "ghost"
            ? { bg: "transparent", fg: "currentColor", bd: "oklch(0.6 0 0 / .35)" }
            : { bg: "oklch(0.6 0 0 / .12)", fg: "currentColor", bd: "oklch(0.6 0 0 / .35)" };
  return (
    <div className="relative" style={{ width: w, height: h }}>
      <svg className="absolute inset-0" width={w} height={h} fill="none">
        {nodes
          .filter((n) => n.parent)
          .map((n) => {
            const p = by[n.parent!]!;
            const x1 = p.x + nodeW / 2;
            const y1 = p.y + nodeH;
            const x2 = n.x + nodeW / 2;
            const y2 = n.y;
            const my = (y1 + y2) / 2;
            const on = state[n.id] === "on";
            return (
              <path
                key={n.id}
                d={`M${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`}
                stroke={on ? "oklch(0.7 0.17 150)" : "oklch(0.6 0 0 / .45)"}
                strokeWidth={on ? 6 : 3}
                style={{ transition: "stroke .5s, stroke-width .5s" }}
              />
            );
          })}
      </svg>
      {nodes.map((n) => {
        const c = col(state[n.id]);
        return (
          <div
            key={n.id}
            className="mono absolute grid place-items-center rounded-[22px_8px_22px_8px] border-[3px] text-[27px] font-bold transition-all duration-500"
            style={{
              left: n.x,
              top: n.y,
              width: nodeW,
              height: nodeH,
              background: c.bg,
              color: c.fg,
              borderColor: c.bd,
              transform: state[n.id] === "on" ? "scale(1.06)" : "none",
              opacity: state[n.id] === "ghost" ? 0.55 : 1,
            }}
          >
            {n.label}
            {tags[n.id] && (
              <span
                className="pin tip pop is-ink"
                style={{ left: "auto", right: -8, top: -34, fontSize: 19, padding: "2px 10px" }}
              >
                {tags[n.id]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- SectionOpener2: same look as the kit opener, panel sized to fit two-item lists ---------------- */
export function SectionOpener2({
  n,
  tone = "ink",
  module,
  parent,
  title,
  selector,
  items,
  icon,
}: {
  n: number;
  tone?: Tone;
  module: string;
  parent: string;
  title: string;
  selector: string;
  items: string[];
  icon: ReactNode;
}) {
  const code = `.${selector} {\n${items.map((i) => `  ${i};`).join("\n")}\n}`;
  return (
    <Slide tone={tone} module={module} n={n} bare>
      <div className="absolute left-[150px] top-[250px] z-10 w-[860px]">
        <div className="flex items-center gap-6">
          <span className="grid h-[96px] w-[96px] place-items-center rounded-[34px_12px_34px_12px] bg-primary text-white shadow-[0_20px_40px_-16px_var(--primary)]">
            {icon}
          </span>
          <span className="kick opacity-80">{parent}</span>
        </div>
        <h1 className="slide-title-lg mt-8" style={{ fontSize: 118 }}>
          {title}
        </h1>
        <div className="mt-8">
          <Cascade />
        </div>
      </div>
      <Panel
        title={`${selector}.css`}
        className="dk absolute right-[130px] top-[200px] z-10 w-[700px]"
        style={{ height: 160 + items.length * 66 + 70 }}
      >
        <div className="p-8">
          <Code code={code} size={38} />
        </div>
      </Panel>
    </Slide>
  );
}

/** Readable status pill for use inside white cards on dark slides. */
export function Say({ kind = "soft", children }: { kind?: "soft" | "good"; children: ReactNode }) {
  return (
    <span
      className="mono w-fit rounded-full px-5 py-2 text-[24px] font-bold"
      style={{
        background: kind === "good" ? "#d3f9d8" : "#ffe3e3",
        color: kind === "good" ? "#1b6b2f" : "#a61e1e",
      }}
    >
      {children}
    </span>
  );
}

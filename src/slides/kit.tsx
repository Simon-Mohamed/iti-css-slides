import type { CSSProperties, ReactNode } from "react";
import logo from "@/assets/iti-logo.asset.json";

export type Tone = "light" | "red" | "ink";
export const TOTAL_LABEL = "CSS Course · ITI Menoufia";

/** 1920 × 1080 canvas. The kicker is rendered as a CSS selector: the deck's chrome speaks CSS. */
export function Slide({
  tone = "light",
  module,
  n,
  children,
  bare = false,
}: {
  tone?: Tone;
  module?: string | undefined;
  n: number;
  children: ReactNode;
  /** No inset content box: children position themselves on the full canvas. */
  bare?: boolean;
}) {
  const cls = tone === "red" ? "slide-red" : tone === "ink" ? "slide-ink" : "";
  return (
    <div className={`slide-content ${cls}`}>
      {/* layered left edge: three stacked rules = the cascade */}
      <div className="absolute inset-y-0 left-0 flex">
        <i
          className="block h-full w-[18px] bg-primary"
          style={tone === "red" ? { background: "#fff" } : {}}
        />
        <i
          className="block h-full w-[10px] bg-primary opacity-50"
          style={tone === "red" ? { background: "#fff" } : {}}
        />
        <i
          className="block h-full w-[4px] bg-primary opacity-25"
          style={tone === "red" ? { background: "#fff" } : {}}
        />
      </div>
      <div className="absolute inset-x-[110px] top-[48px] z-10 flex items-center justify-between pl-[30px]">
        {module ? (
          <span className="kick">
            <span className="tk-sel">.{module}</span> <span className="tk-pun">{"{"}</span>
          </span>
        ) : (
          <span />
        )}
        {tone === "light" ? (
          <span className="flex h-[60px] items-center rounded-[30px_10px_30px_10px] bg-primary px-7 shadow-[0_14px_30px_-12px_var(--primary)]">
            <img
              src={logo.url}
              alt="ITI"
              className="h-[38px] w-auto"
              width={88}
              height={52}
              fetchPriority="high"
            />
          </span>
        ) : (
          <img
            src={logo.url}
            alt="ITI"
            className="h-[52px] w-auto"
            width={88}
            height={52}
            fetchPriority="high"
          />
        )}
      </div>
      {bare ? (
        children
      ) : (
        <div className="absolute inset-x-[140px] bottom-[96px] top-[140px] pl-[10px]">
          {children}
        </div>
      )}
      <div className="absolute inset-x-[140px] bottom-[34px] flex items-center justify-between pl-[10px] font-mono text-[19px] font-bold tracking-wider opacity-60">
        <span>{TOTAL_LABEL}</span>
        <span>
          <span className="tk-pun">{"}"}</span> {String(n).padStart(3, "0")}
        </span>
      </div>
    </div>
  );
}

export function Cascade({ className = "" }: { className?: string }) {
  return (
    <span className={`cascade ${className}`}>
      <i />
      <i />
      <i />
    </span>
  );
}

/** Display title + cascade mark + optional lead. */
export function Title({
  children,
  lead,
  size = "lg",
  className = "",
  bar = true,
}: {
  children: ReactNode;
  lead?: ReactNode;
  size?: "lg" | "md" | "sm";
  className?: string;
  bar?: boolean;
}) {
  return (
    <div className={className}>
      <h2 className={`slide-title ${size === "md" ? "is-md" : size === "sm" ? "is-sm" : ""}`}>
        {children}
      </h2>
      {bar && <Cascade className="mt-6" />}
      {lead && (
        <p className={`lead ${bar ? "mt-6" : "mt-4"} ${size === "sm" ? "!text-[30px]" : ""}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

/* ---------------- syntax highlighting ---------------- */
function cssLine(line: string): ReactNode {
  const cmt = line.match(/^(\s*)(\/\*.*\*\/)\s*$/);
  if (cmt)
    return (
      <>
        {cmt[1]}
        <span className="tk-cmt">{cmt[2]}</span>
      </>
    );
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
    return (
      <>
        {decl[1]}
        <span className="tk-prop">{decl[2]}</span>
        <span className="tk-pun">{decl[3]}</span>
        <span className="tk-val">{decl[4]}</span>
        <span className="tk-pun">{decl[5]}</span>
      </>
    );
  }
  if (/^\s*[{}]\s*$/.test(line)) return <span className="tk-pun">{line}</span>;
  return line;
}

function htmlAttrs(s: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\s+)([\w-]+)(?:(=)("[^"]*"|'[^']*'))?/g;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(s))) {
    out.push(
      <span key={`${key}-${i++}`}>
        {m[1]}
        <span className="tk-attr">{m[2]}</span>
        {m[3] && <span className="tk-pun">{m[3]}</span>}
        {m[4] && <span className="tk-str">{m[4]}</span>}
      </span>,
    );
  }
  return out;
}

function htmlLine(line: string): ReactNode {
  const out: ReactNode[] = [];
  const re = /(<\/?)([\w-]+)((?:\s+[\w-]+(?:="[^"]*"|='[^']*')?)*)(\s*\/?>)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(<span key={`t${i}`}>{line.slice(last, m.index)}</span>);
    out.push(
      <span key={`g${i}`}>
        <span className="tk-pun">{m[1]}</span>
        <span className="tk-tag">{m[2]}</span>
        {htmlAttrs(m[3] ?? "", `a${i}`)}
        <span className="tk-pun">{m[4]}</span>
      </span>,
    );
    last = m.index + m[0].length;
    i++;
  }
  if (last < line.length) out.push(<span key="end">{line.slice(last)}</span>);
  return out;
}

/** Highlighted code block. `hl` = 1-based lines to emphasise; others dim when `focus` is set. */
export function Code({
  code,
  lang = "css",
  hl = [],
  focus = false,
  size = 34,
  lh,
  className = "",
  style,
}: {
  code: string;
  lang?: "css" | "html";
  hl?: number[];
  focus?: boolean;
  size?: number;
  lh?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const lines = code.replace(/^\n|\n$/g, "").split("\n");
  return (
    <div
      className={`code ${className}`}
      style={{ fontSize: size, ...(lh ? { lineHeight: lh } : {}), ...style }}
    >
      {lines.map((l, i) => (
        <span
          key={i}
          className={`code-line${hl.includes(i + 1) ? " is-hl" : ""}${focus && !hl.includes(i + 1) ? " is-dim" : ""}`}
        >
          {l === "" ? " " : lang === "css" ? cssLine(l) : htmlLine(l)}
        </span>
      ))}
    </div>
  );
}

/** Inline token styles for hand-built declarations. */
export const P = ({ children }: { children: ReactNode }) => (
  <span className="tk-prop">{children}</span>
);
export const V = ({ children }: { children: ReactNode }) => (
  <span className="tk-val">{children}</span>
);
export const S = ({ children }: { children: ReactNode }) => (
  <span className="tk-sel">{children}</span>
);
export const U = ({ children }: { children: ReactNode }) => (
  <span className="tk-pun">{children}</span>
);

/** Label pinned above (or below) its inline content. */
export function Tip({
  label,
  children,
  below = false,
}: {
  label: string;
  children: ReactNode;
  below?: boolean;
}) {
  return (
    <span className="relative inline-block">
      {children}
      <span
        className={`pin tip pop ${below ? "up is-ink" : "dn"}`}
        style={below ? { top: "auto", bottom: "-70px" } : undefined}
      >
        {label}
      </span>
    </span>
  );
}

/** One big declaration: `property: value;` with its labels. */
export function Decl({
  prop,
  value,
  size = 76,
  className = "",
  tips = true,
  parts,
}: {
  prop: string;
  value?: string;
  size?: number;
  className?: string;
  tips?: boolean;
  parts?: { t: string; tip: string }[];
}) {
  const pr = <P>{prop}</P>;
  return (
    <div className={`code ${className}`} style={{ fontSize: size, lineHeight: 1.2 }}>
      {tips ? <Tip label="property">{pr}</Tip> : pr}
      <U>: </U>
      {parts ? (
        parts.map((x, i) => (
          <span key={i}>
            {i > 0 && " "}
            <Tip label={x.tip}>
              <V>{x.t}</V>
            </Tip>
          </span>
        ))
      ) : tips ? (
        <Tip label="value">
          <V>{value ?? ""}</V>
        </Tip>
      ) : (
        <V>{value ?? ""}</V>
      )}
      <U>;</U>
    </div>
  );
}

export function Panel({
  title,
  children,
  className = "",
  style,
  dots = true,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  dots?: boolean;
}) {
  return (
    <div className={`panel ${className}`} style={style}>
      {title !== undefined && (
        <div className="panel-bar">
          {dots && (
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
          )}
          <span>{title}</span>
        </div>
      )}
      {children}
    </div>
  );
}

export function Chip({
  children,
  kind = "soft",
  className = "",
  style,
}: {
  children: ReactNode;
  kind?: "soft" | "solid" | "good";
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`chip ${kind === "solid" ? "is-solid" : kind === "good" ? "is-good" : ""} ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

export function Pin({
  children,
  x,
  y,
  kind = "red",
  right,
  className = "",
}: {
  children: ReactNode;
  x?: number;
  y?: number;
  kind?: "red" | "ink" | "soft";
  right?: number;
  className?: string;
}) {
  const style: CSSProperties = { top: y };
  if (right !== undefined) style.right = right;
  else style.left = x;
  return (
    <span
      className={`pin ${kind === "ink" ? "is-ink" : kind === "soft" ? "is-soft" : ""} ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

/** Curved arrow in slide coordinates; draw it inside a full-canvas wrapper. */
export function Arrow({
  from,
  to,
  bend = 60,
  color = "var(--primary)",
  width = 5,
  delay = 0,
}: {
  from: [number, number];
  to: [number, number];
  bend?: number;
  color?: string;
  width?: number;
  delay?: number;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * bend;
  const cy = my + (dx / len) * bend;
  const ang = Math.atan2(y2 - cy, x2 - cx);
  const a = 22;
  const hx1 = x2 - a * Math.cos(ang - 0.45);
  const hy1 = y2 - a * Math.sin(ang - 0.45);
  const hx2 = x2 - a * Math.cos(ang + 0.45);
  const hy2 = y2 - a * Math.sin(ang + 0.45);
  const L = Math.round(len * 1.3);
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[7] h-full w-full"
      viewBox="0 0 1920 1080"
      fill="none"
    >
      <path
        className="draw"
        style={{ ["--len" as string]: L, animationDelay: `${delay}s` }}
        d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <path
        className="fade-in"
        style={{ animationDelay: `${delay + 0.6}s` }}
        d={`M${hx1} ${hy1} L${x2} ${y2} L${hx2} ${hy2}`}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Browser window frame; content is authored at its own natural size. */
export function Win({
  url,
  children,
  className = "",
  style,
}: {
  url?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`win ${className}`} style={style}>
      <div className="win-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="win-url">{url ?? "localhost:3000/index.html"}</span>
      </div>
      <div className="win-body">{children}</div>
    </div>
  );
}

/** Scales a natural-size mock down into a smaller box (top-left origin). */
export function Fit({
  w,
  h,
  k,
  children,
  className = "",
  style,
}: {
  w: number;
  h: number;
  k: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{ width: w * k, height: h * k, position: "relative", overflow: "hidden", ...style }}
    >
      <div
        style={{
          width: w,
          height: h,
          transform: `scale(${k})`,
          transformOrigin: "0 0",
          position: "absolute",
          left: 0,
          top: 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export type SlideDef = {
  title: string;
  /** Number of pages (builds) this slide takes. */
  steps: number;
  render: (step: number, n: number) => ReactNode;
};

/** Module-level opener (red): huge outlined number, title and a topic stack. */
export function ModuleOpener({
  n,
  num,
  module,
  title,
  topics,
  icon,
}: {
  n: number;
  num: string;
  module: string;
  title: string;
  topics: string[];
  icon: ReactNode;
}) {
  return (
    <Slide tone="red" module={module} n={n} bare>
      <div className="absolute right-[90px] top-[70px] z-0 text-white/95" style={{ opacity: 0.2 }}>
        <div
          className="outline-num"
          style={{ fontSize: 760, color: "transparent", WebkitTextStroke: "5px #fff" }}
        >
          {num}
        </div>
      </div>
      <div className="absolute left-[150px] top-[230px] z-10 flex items-center gap-8">
        <span className="grid h-[132px] w-[132px] place-items-center rounded-[48px_16px_48px_16px] bg-white text-primary shadow-[0_30px_60px_-24px_oklch(0.2_0.1_25/0.6)]">
          {icon}
        </span>
        <span className="kick opacity-90">Module {num}</span>
      </div>
      <h1
        className="slide-title-lg absolute left-[150px] top-[400px] z-10 w-[1200px]"
        style={{ fontSize: 150 }}
      >
        {title}
      </h1>
      <div className="absolute left-[150px] top-[760px] z-10 flex flex-wrap gap-x-5 gap-y-4">
        {topics.map((t, i) => (
          <span
            key={t}
            className="fade-in inline-flex items-center gap-4 rounded-[18px_6px_18px_6px] bg-white/15 px-7 py-4 text-[32px] font-semibold backdrop-blur-sm"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <span className="mono text-[24px] opacity-70">{String(i + 1).padStart(2, "0")}</span>
            {t}
          </span>
        ))}
      </div>
    </Slide>
  );
}

/** Section opener: topics are listed as a declaration block — the deck's CSS-flavoured agenda. */
export function SectionOpener({
  n,
  tone = "ink",
  module,
  parent,
  title,
  selector,
  items,
  icon,
  track,
}: {
  n: number;
  tone?: Tone;
  module: string;
  parent: string;
  title: string;
  selector: string;
  items: string[];
  icon: ReactNode;
  track?: number;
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
      {track !== undefined && (
        <div className="absolute bottom-[130px] left-[150px] z-10 flex items-center gap-4">
          {["Styling", "Spacing", "Size", "Family", "Color"].map((t, i) => (
            <span
              key={t}
              className="mono rounded-full px-6 py-2 text-[24px] font-bold"
              style={
                i === track
                  ? { background: "var(--primary)", color: "#fff" }
                  : { background: "oklch(1 0 0 / 0.1)", opacity: 0.7 }
              }
            >
              {t}
            </span>
          ))}
        </div>
      )}
      <Panel
        title={`${selector}.css`}
        className="dk absolute right-[130px] top-[200px] z-10 w-[700px]"
        style={{ height: 150 + items.length * 66 + 70 }}
      >
        <div className="p-8">
          <Code code={code} size={38} />
        </div>
      </Panel>
    </Slide>
  );
}

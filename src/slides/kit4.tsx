import type { CSSProperties, ReactNode } from "react";
import { Win } from "./kit";

/** Additive components for Batch 5 (Container, max/min sizing, units, percentages). */

const RED = "#ff6b6b";
const GREEN = "#51cf66";
const BLUE = "#4dabf7";
const PURPLE = "#cc5de8";

/** Handwritten-style annotation pill, positioned in its parent's coordinates. */
export function Note({
  x,
  y,
  children,
  color = RED,
  w,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  w?: number;
}) {
  return (
    <span
      className="absolute rounded-lg px-3 py-1 text-[22px] font-bold leading-tight"
      style={{
        left: x,
        top: y,
        width: w,
        color: "#fff",
        background: color,
        boxShadow: "0 2px 8px rgba(0,0,0,.25)",
      }}
    >
      {children}
    </span>
  );
}

/** Original "more difficult" badge (rotated rubber-stamp). */
export function Stamp({ children = "More difficult" }: { children?: ReactNode }) {
  return (
    <div
      className="grid place-items-center"
      style={{ transform: "rotate(-12deg)", width: 560, height: 560 }}
    >
      <div
        className="grid place-items-center rounded-full"
        style={{ width: 520, height: 520, border: "14px solid #ff6b6b", background: "#c92a2a" }}
      >
        <div
          className="grid place-items-center rounded-full"
          style={{ width: 430, height: 430, border: "6px dashed #ffe3e3" }}
        >
          <span
            className="px-6 py-3 text-center text-[78px] font-black uppercase leading-[1.05] tracking-wide"
            style={{ color: "#fff5f5" }}
          >
            {children}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Fictional site mock ---------------- */
export type SiteProps = {
  brand: string;
  accent?: string;
  dark?: boolean;
  /** container width in mock px (default 1200) */
  col?: number;
  /** page width in mock px (default 1500) */
  w?: number;
  nav?: string[];
  cta?: string;
  head: ReactNode;
  sub?: string;
  buttons?: string[];
  art?: "dash" | "people" | "phone" | "doc" | "none";
  center?: boolean;
  /** red container outline + tint over the column */
  container?: boolean;
  /** outline each hero button in red and show a note under the buttons */
  outlineButtons?: boolean;
  buttonNote?: ReactNode;
  /** green outline around the whole page */
  body?: boolean;
  children?: ReactNode;
};

function Art({ kind, accent }: { kind: NonNullable<SiteProps["art"]>; accent: string }) {
  if (kind === "none") return null;
  const base: CSSProperties = {
    width: 420,
    height: 300,
    borderRadius: 18,
    background: `linear-gradient(150deg, ${accent}22, ${accent}66)`,
    position: "relative",
    overflow: "hidden",
  };
  if (kind === "phone")
    return (
      <div style={{ ...base, width: 240, height: 340 }}>
        <div
          className="absolute inset-x-6 top-6 bottom-0 rounded-t-3xl bg-white"
          style={{ boxShadow: "0 10px 30px rgba(0,0,0,.2)" }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="mx-4 mt-4 h-10 rounded-lg"
              style={{ background: i === 0 ? accent : "#e9ecef" }}
            />
          ))}
        </div>
      </div>
    );
  if (kind === "people")
    return (
      <div style={base}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 90,
              height: 90,
              left: 50 + i * 110,
              top: 60 + (i % 2) * 70,
              background: ["#ffa94d", "#da77f2", "#69db7c"][i],
            }}
          />
        ))}
        <div
          className="absolute bottom-0 left-0 right-0 h-20"
          style={{ background: `${accent}55` }}
        />
      </div>
    );
  if (kind === "doc")
    return (
      <div style={base}>
        <div className="absolute inset-6 rounded-xl bg-white p-5">
          <div className="h-5 w-2/3 rounded" style={{ background: accent }} />
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="mt-4 h-3 rounded bg-[#dee2e6]"
              style={{ width: `${95 - i * 9}%` }}
            />
          ))}
        </div>
      </div>
    );
  return (
    <div style={base}>
      <div className="absolute inset-5 rounded-xl bg-white p-5">
        <div className="flex h-full items-end gap-4">
          {[40, 70, 55, 90, 65, 110].map((h, i) => (
            <div key={i} className="flex-1 rounded-t" style={{ height: h, background: accent }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** A 1500 × 520 page mock for a fictional product site. Overlays go in `children`. */
export function SiteMock({
  brand,
  accent = "#4c6ef5",
  dark = false,
  col = 1200,
  w = 1500,
  nav = ["Product", "Pricing", "Customers", "Docs"],
  cta = "Get started",
  head,
  sub,
  buttons = ["Get started"],
  art = "dash",
  center = false,
  container = false,
  outlineButtons = false,
  buttonNote,
  body = false,
  children,
}: SiteProps) {
  const left = (w - col) / 2;
  const fg = dark ? "#f1f3f5" : "#212529";
  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: w,
        height: 520,
        background: dark ? "#0b1020" : "#fff",
        color: fg,
        outline: body ? `8px solid ${GREEN}` : undefined,
        outlineOffset: -8,
      }}
    >
      <div
        className="absolute flex items-center justify-between"
        style={{ left, width: col, top: 0, height: 72 }}
      >
        <span className="text-[30px] font-black" style={{ color: accent }}>
          ◆ {brand}
        </span>
        <span className="flex gap-9 text-[20px] opacity-80">
          {nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span
          className="rounded-lg px-5 py-2 text-[20px] font-bold text-white"
          style={{ background: accent }}
        >
          {cta}
        </span>
      </div>
      <div
        className="absolute flex items-center gap-14"
        style={{
          left: left + 40,
          width: col - 80,
          top: 100,
          height: 380,
          justifyContent: center ? "center" : "space-between",
          flexDirection: center ? "column" : "row",
          textAlign: center ? "center" : "left",
        }}
      >
        <div
          className="flex flex-col gap-5"
          style={{ maxWidth: center ? 800 : buttonNote ? 760 : 560 }}
        >
          <div className="text-[52px] font-black leading-[1.08]">{head}</div>
          {sub && <div className="text-[22px] leading-snug opacity-75">{sub}</div>}
          <div className="flex gap-4" style={{ justifyContent: center ? "center" : "flex-start" }}>
            {buttons.map((b, i) => (
              <span
                key={b}
                className="rounded-lg px-6 py-3 text-[22px] font-bold"
                style={{
                  ...(i === 0
                    ? { background: accent, color: "#fff" }
                    : { border: `2px solid ${accent}`, color: accent }),
                  ...(outlineButtons ? { outline: `4px solid ${RED}`, outlineOffset: 4 } : {}),
                }}
              >
                {b}
              </span>
            ))}
          </div>
          {buttonNote && <div className="flex flex-wrap gap-3">{buttonNote}</div>}
        </div>
        {!center && <Art kind={art} accent={accent} />}
      </div>
      {container && (
        <div
          className="absolute"
          style={{
            left,
            width: col,
            top: 0,
            bottom: 0,
            border: `5px solid ${RED}`,
            background: "rgba(255,107,107,.22)",
          }}
        />
      )}
      {children}
    </div>
  );
}

/** Site mock inside a browser window, bottom-anchored like the other mock slides. */
export function SiteWin({ children, url }: { children: ReactNode; url: string }) {
  return (
    <Win url={url} className="absolute bottom-0 left-0" style={{ width: 1500, height: 572 }}>
      <div className="relative" style={{ width: 1500, height: 520 }}>
        {children}
      </div>
    </Win>
  );
}

/* ---------------- width diagrams ---------------- */
/** Browser (gray) with an element (green) whose rendered width follows the property. */
export function BrowserBox({
  browser,
  el,
  k = 0.22,
  label,
  elLabel,
  tone = "dark",
  color = GREEN,
}: {
  browser: number;
  el: number;
  k?: number;
  label?: string;
  elLabel?: string;
  tone?: "dark" | "light";
  color?: string;
}) {
  const txt = tone === "dark" ? "#dee2e6" : "#495057";
  const over = el > browser;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2 text-[22px] font-bold" style={{ color: txt }}>
        <span>←</span>
        <span className="mono">{browser}px</span>
        <span>→</span>
        <span className="opacity-60">{label ?? "browser"}</span>
      </div>
      <div className="relative" style={{ width: Math.max(browser, el) * k + 10, height: 96 }}>
        <div
          className="absolute left-0 top-0"
          style={{ width: browser * k, height: 96, border: `4px solid ${txt}88`, borderRadius: 4 }}
        />
        <div
          className="absolute left-0 top-[10px]"
          style={{
            width: el * k,
            height: 76,
            border: `4px solid ${color}`,
            background: `${color}44`,
            borderRadius: 4,
          }}
        />
        {over && (
          <div
            className="absolute"
            style={{ left: browser * k, top: -6, width: 3, height: 108, background: RED }}
          />
        )}
      </div>
      <div className="flex items-center gap-2 text-[22px] font-bold" style={{ color }}>
        <span>←</span>
        <span className="mono">{elLabel ?? `${el}px`}</span>
        <span>→</span>
      </div>
    </div>
  );
}

/** Three property cards (width / max-width / min-width) with a tiny line diagram. */
export function ThreeProps({
  dim,
  show = [0, 1, 2],
}: {
  dim: "width" | "height";
  show?: number[];
}) {
  const items = [
    {
      p: dim,
      v: "500px",
      d: `Sets a fixed ${dim}`,
      c: GREEN,
      out: `Fixed at 500px`,
      len: 0,
    },
    {
      p: `max-${dim}`,
      v: "500px",
      d: `Sets an element's ${dim} that it won't exceed`,
      c: BLUE,
      out: "Won't go above 500px",
      len: -1,
    },
    {
      p: `min-${dim}`,
      v: "500px",
      d: `Sets an element's ${dim} that it won't shrink below`,
      c: PURPLE,
      out: "Won't go below 500px",
      len: 1,
    },
  ];
  return (
    <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${show.length}, 1fr)` }}>
      {items
        .filter((_, i) => show.includes(i))
        .map((x) => (
          <div
            key={x.p}
            className="flex flex-col items-center gap-4 rounded-2xl p-7 text-center"
            style={{ border: `4px solid ${x.c}`, background: "rgba(255,255,255,.04)" }}
          >
            <span className="text-[40px] font-black" style={{ color: x.c }}>
              {x.p.replace("-", " ")}
            </span>
            <span className="mono text-[30px] font-bold" style={{ color: "#74c0fc" }}>
              {x.p}: {x.v};
            </span>
            <span className="text-[26px] opacity-85">{x.d}</span>
            {dim === "height" ? (
              <div className="relative mt-2 h-[150px] w-full">
                <div
                  className="absolute rounded"
                  style={{
                    left: 90,
                    top: x.len === -1 ? 50 : x.len === 1 ? 0 : 20,
                    bottom: 0,
                    width: 8,
                    background: x.c,
                  }}
                />
                <div
                  className="absolute"
                  style={{ left: 60, width: 150, top: 20, borderTop: `4px dashed ${RED}` }}
                />
                <span
                  className="mono absolute text-[22px] font-bold"
                  style={{ left: 215, top: 2, color: "#dee2e6" }}
                >
                  500px
                </span>
              </div>
            ) : (
              <div className="relative mt-2 h-[70px] w-full">
                <div
                  className="absolute top-8 h-[8px] rounded"
                  style={{
                    left: 20,
                    width: x.len === -1 ? 140 : x.len === 1 ? 260 : 200,
                    background: x.c,
                  }}
                />
                <div
                  className="absolute top-2 h-[60px]"
                  style={{ left: 220, width: 0, borderLeft: `4px dashed ${RED}` }}
                />
                <span
                  className="mono absolute left-[225px] top-0 text-[22px] font-bold"
                  style={{ color: "#dee2e6" }}
                >
                  500px
                </span>
              </div>
            )}
            <span className="text-[26px] font-bold" style={{ color: RED }}>
              {x.out}
            </span>
          </div>
        ))}
    </div>
  );
}

/** Simple styled table used for the summary slides. */
export function SpecTable({
  head,
  rows,
  hi = -1,
}: {
  head: string[];
  rows: ReactNode[][];
  hi?: number;
}) {
  return (
    <table className="w-full border-collapse text-[26px]">
      <thead>
        <tr>
          {head.map((h) => (
            <th
              key={h}
              className="border-2 border-white/25 px-4 py-3 text-left text-[24px] font-bold uppercase tracking-wide"
              style={{ color: "#da77f2" }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} style={{ background: i === hi ? "rgba(255,107,107,.18)" : undefined }}>
            {r.map((c, j) => (
              <td key={j} className="border-2 border-white/25 px-4 py-3">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

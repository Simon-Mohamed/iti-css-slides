import type { CSSProperties, ReactNode } from "react";

/* ---------- Batch 3 additive components: box-model visuals ---------- */

export const BOX = {
  content: "#9775fa",
  padding: "#69db7c",
  border: "#ff6b6b",
  margin: "#339af0",
} as const;

export type Sides = { t: number; r: number; b: number; l: number };
export type SideInput = number | Sides;
export const sides = (v: SideInput | undefined): Sides =>
  typeof v === "number" ? { t: v, r: v, b: v, l: v } : (v ?? { t: 0, r: 0, b: 0, l: 0 });
export type Layer = "content" | "padding" | "border" | "margin";

const dimmed = (c: string, on: boolean) => (on ? c : `${c}33`);

/**
 * The CSS box model drawn as nested layers (margin › border › padding › content).
 * Sizes are real CSS px values; `k` scales them for display.
 */
export function BoxDiagram({
  cw,
  ch,
  pad = 0,
  bor = 0,
  mar = 0,
  k = 1,
  layers = ["content", "padding", "border", "margin"],
  label,
  only,
  text = "CONTENT",
  textSize = 26,
  radius = 0,
  className = "",
  style,
}: {
  cw: number;
  ch: number;
  pad?: SideInput;
  bor?: SideInput;
  mar?: SideInput;
  k?: number;
  layers?: Layer[];
  /** Which layer prints its numeric values on each side. */
  label?: Layer | undefined;
  /** Print only this side's value. */
  only?: "t" | "r" | "b" | "l" | undefined;
  text?: ReactNode;
  textSize?: number;
  radius?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const P = sides(pad);
  const B = sides(bor);
  const M = sides(mar);
  const on = (l: Layer) => layers.includes(l);
  const num = (
    side: "t" | "r" | "b" | "l",
    v: number,
    show: boolean,
    c: string,
    style: CSSProperties,
  ) =>
    show && v * k >= 24 && (!only || only === side) ? (
      <span
        className="mono absolute z-10 text-[22px] font-bold"
        style={{ color: c, transform: "translate(-50%,-50%)", ...style }}
      >
        {v}px
      </span>
    ) : null;
  return (
    <div
      className={`relative inline-block ${className}`}
      style={{
        boxSizing: "content-box",
        padding: `${M.t * k}px ${M.r * k}px ${M.b * k}px ${M.l * k}px`,
        border: `3px dashed ${dimmed(BOX.margin, on("margin"))}`,
        background: on("margin") ? `${BOX.margin}12` : "transparent",
        transition: "all .5s",
        ...style,
      }}
    >
      <div
        style={{
          boxSizing: "content-box",
          borderStyle: "solid",
          borderColor: dimmed(BOX.border, on("border")),
          borderWidth: `${B.t * k}px ${B.r * k}px ${B.b * k}px ${B.l * k}px`,
          borderRadius: radius,
          background: dimmed(BOX.padding, on("padding")),
          padding: `${P.t * k}px ${P.r * k}px ${P.b * k}px ${P.l * k}px`,
          transition: "all .5s",
        }}
      >
        <div
          className="grid h-full w-full place-items-center font-bold text-white"
          style={{
            width: cw * k,
            height: ch * k,
            background: dimmed(BOX.content, on("content")),
            fontSize: textSize,
            transition: "all .5s",
          }}
        >
          {text}
        </div>
      </div>
      {/* numeric labels */}
      {label === "margin" && (
        <>
          {num("t", M.t, true, BOX.margin, { left: "50%", top: M.t * k * 0.5 })}
          {num("b", M.b, true, BOX.margin, {
            left: "50%",
            bottom: M.b * k * 0.5,
            top: "auto",
            transform: "translate(-50%,50%)",
          })}
          {num("l", M.l, true, BOX.margin, { left: M.l * k * 0.5, top: "50%" })}
          {num("r", M.r, true, BOX.margin, {
            right: M.r * k * 0.5,
            left: "auto",
            top: "50%",
            transform: "translate(50%,-50%)",
          })}
        </>
      )}
      {label === "padding" && (
        <>
          {num("t", P.t, true, "#17803a", { left: "50%", top: (M.t + B.t + P.t / 2) * k })}
          {num("b", P.b, true, "#17803a", {
            left: "50%",
            bottom: (M.b + B.b + P.b / 2) * k,
            top: "auto",
            transform: "translate(-50%,50%)",
          })}
          {num("l", P.l, true, "#17803a", { left: (M.l + B.l + P.l / 2) * k, top: "50%" })}
          {num("r", P.r, true, "#17803a", {
            right: (M.r + B.r + P.r / 2) * k,
            left: "auto",
            transform: "translate(50%,-50%)",
          })}
        </>
      )}
    </div>
  );
}

/** Dimension line with an end-cap arrow at both ends and a label. */
export function Dim({
  x,
  y,
  len,
  dir = "h",
  label,
  color = "#ff6b6b",
  labelSide = "top",
}: {
  x: number;
  y: number;
  len: number;
  dir?: "h" | "v";
  label?: ReactNode;
  color?: string;
  labelSide?: "top" | "bottom" | "left" | "right";
}) {
  const h = dir === "h";
  const w = h ? len : 18;
  const hh = h ? 18 : len;
  return (
    <div className="absolute" style={{ left: x, top: y, width: w, height: hh }}>
      <svg width={w} height={hh} className="absolute left-0 top-0 overflow-visible">
        {h ? (
          <>
            <line x1="2" y1="9" x2={len - 2} y2="9" stroke={color} strokeWidth="3" />
            <path
              d={`M2 9 L12 3 M2 9 L12 15 M${len - 2} 9 L${len - 12} 3 M${len - 2} 9 L${len - 12} 15`}
              stroke={color}
              strokeWidth="3"
              fill="none"
            />
          </>
        ) : (
          <>
            <line x1="9" y1="2" x2="9" y2={len - 2} stroke={color} strokeWidth="3" />
            <path
              d={`M9 2 L3 12 M9 2 L15 12 M9 ${len - 2} L3 ${len - 12} M9 ${len - 2} L15 ${len - 12}`}
              stroke={color}
              strokeWidth="3"
              fill="none"
            />
          </>
        )}
      </svg>
      {label && (
        <span
          className="mono absolute whitespace-nowrap text-[26px] font-bold"
          style={{
            color,
            ...(h
              ? {
                  left: "50%",
                  transform: "translateX(-50%)",
                  [labelSide === "bottom" ? "top" : "bottom"]: 24,
                }
              : {
                  top: "50%",
                  transform: "translateY(-50%)",
                  [labelSide === "left" ? "right" : "left"]: 28,
                }),
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/** Rectangle whose corners are rounded by a quarter-circle cut-out of radius r. */
export function RadiusDemo({
  w,
  h,
  r,
  mode = "round",
  color = "#4dabf7",
  showR = true,
}: {
  w: number;
  h: number;
  r: number;
  mode?: "cut" | "round";
  color?: string;
  showR?: boolean;
}) {
  const piece = `M0 0 L${r} 0 A${r} ${r} 0 0 0 0 ${r} Z`;
  const corners = [
    "",
    `translate(${w} 0) scale(-1 1)`,
    `translate(0 ${h}) scale(1 -1)`,
    `translate(${w} ${h}) scale(-1 -1)`,
  ];
  const cut = mode === "cut";
  return (
    <div className="relative" style={{ width: w, height: h }}>
      <div
        className="absolute inset-0"
        style={{ background: color, borderRadius: cut ? 0 : r, transition: "border-radius .7s" }}
      />
      <svg width={w} height={h} className="absolute inset-0 overflow-visible">
        {corners.map((t, i) => (
          <g key={i} transform={t} style={{ opacity: cut ? 1 : 0, transition: "opacity .5s" }}>
            <rect x="0" y="0" width={r} height={r} fill="none" stroke="#ff6b6b" strokeWidth="3" />
            <path d={piece} fill="#ff6b6b" fillOpacity="0.55" stroke="#ff6b6b" strokeWidth="3" />
            <path
              d={`M${r} 0 L${r} ${r} L0 ${r}`}
              fill="none"
              stroke="#fff"
              strokeOpacity=".6"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
          </g>
        ))}
        {showR && cut && (
          <text
            x={w - r + 4}
            y={r - 6}
            fill="#fff"
            fontSize="22"
            fontWeight="700"
            fontFamily="monospace"
          >
            {r}px
          </text>
        )}
      </svg>
    </div>
  );
}

export const SPACING = [
  5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 125, 150, 200, 250, 300, 400, 500,
];

/** Horizontal bar chart of a spacing scale. `upTo` reveals bars progressively. */
export function ScaleBars({
  upTo = SPACING.length,
  base = 10,
  unit = 2,
  rowH = 31,
}: {
  upTo?: number;
  base?: number;
  unit?: number;
  rowH?: number;
}) {
  return (
    <div className="flex flex-col" style={{ gap: 4 }}>
      {SPACING.map((v, i) => (
        <div key={v} className="flex items-center gap-4" style={{ height: rowH - 4 }}>
          <span
            className="mono w-[88px] text-right text-[21px] font-bold"
            style={{ color: v === base ? "var(--primary)" : "#69db7c" }}
          >
            {v}px
          </span>
          <span
            className="block rounded-r-md transition-all duration-500"
            style={{
              height: rowH - 10,
              width: i < upTo ? v * unit : 0,
              background: v === base ? "var(--primary)" : "#cc5de8",
              opacity: i < upTo ? 1 : 0,
              outline: v === base ? "3px solid var(--primary)" : "none",
              outlineOffset: 3,
            }}
          />
        </div>
      ))}
    </div>
  );
}

/** Small "poster" card used as an original stand-in for an image. */
export function Poster({
  w = 150,
  h = 200,
  hue = 250,
  title,
  pad = 0,
  bor = 0,
  borColor = "#ff6b6b",
}: {
  w?: number;
  h?: number;
  hue?: number;
  title: string;
  pad?: number;
  bor?: number;
  borColor?: string;
}) {
  return (
    <div
      style={{
        width: w + pad * 2 + bor * 2,
        height: h + pad * 2 + bor * 2,
        padding: pad,
        border: `${bor}px solid ${borColor}`,
        background: pad ? "#69db7c" : "transparent",
        boxSizing: "border-box",
        transition: "all .5s",
      }}
    >
      <div
        className="relative grid h-full w-full place-items-center overflow-hidden text-center text-[22px] font-bold leading-tight text-white"
        style={{
          background: `linear-gradient(160deg, hsl(${hue} 70% 62%), hsl(${hue + 50} 70% 40%))`,
        }}
      >
        <span className="absolute right-3 top-3 h-[90px] w-[90px] rounded-full bg-white/20" />
        <span className="relative px-3">{title}</span>
      </div>
    </div>
  );
}

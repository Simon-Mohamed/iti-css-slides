import type { CSSProperties, ReactNode } from "react";
import { Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";

/* ---------- Flexbox deck primitives (Batch 7, additive) ---------- */
export const FX = {
  purple: "#9775fa",
  green: "#51cf66",
  orange: "#ff922b",
  red: "#ff6b6b",
  blue: "#4dabf7",
  yellow: "#fcc419",
  gray: "#868e96",
};
const ITEM_COLORS = [FX.orange, FX.green, FX.blue, FX.yellow];
export const MOD = "flexbox";

/** Arrow drawn from (x,y) pointing in `dir`, `len` long. */
export function Arrow({
  x,
  y,
  len,
  dir = "r",
  c = FX.red,
  t = 4,
}: {
  x: number;
  y: number;
  len: number;
  dir?: "r" | "l" | "d" | "u";
  c?: string;
  t?: number;
}) {
  const rot = { r: 0, d: 90, l: 180, u: 270 }[dir];
  return (
    <div
      className="pointer-events-none absolute"
      style={{
        left: x,
        top: y - t / 2,
        width: len,
        height: t,
        background: c,
        transformOrigin: "0 50%",
        transform: `rotate(${rot}deg)`,
      }}
    >
      <i
        className="absolute"
        style={{
          right: -2,
          top: t / 2 - 9,
          borderLeft: `15px solid ${c}`,
          borderTop: "9px solid transparent",
          borderBottom: "9px solid transparent",
        }}
      />
    </div>
  );
}

/** Two-headed arrow (for spacing and size callouts). */
export function Dbl({
  x,
  y,
  len,
  vertical = false,
  c = FX.red,
}: {
  x: number;
  y: number;
  len: number;
  vertical?: boolean;
  c?: string;
}) {
  return vertical ? (
    <>
      <Arrow x={x} y={y + len / 2} len={len / 2} dir="u" c={c} t={3} />
      <Arrow x={x} y={y + len / 2} len={len / 2} dir="d" c={c} t={3} />
    </>
  ) : (
    <>
      <Arrow x={x + len / 2} y={y} len={len / 2} dir="l" c={c} t={3} />
      <Arrow x={x + len / 2} y={y} len={len / 2} dir="r" c={c} t={3} />
    </>
  );
}

/** Coloured handwritten-style label. */
export function Lab({
  x,
  y,
  c = FX.red,
  children,
  size = 26,
  w,
  align,
}: {
  x: number;
  y: number;
  c?: string;
  children: ReactNode;
  size?: number;
  w?: number;
  align?: "center" | "right";
}) {
  return (
    <span
      className="mono absolute font-bold leading-tight"
      style={{
        left: x,
        top: y,
        color: c,
        fontSize: size,
        width: w,
        whiteSpace: w ? "normal" : "nowrap",
        textAlign: align,
      }}
    >
      {children}
    </span>
  );
}

/** Code caption: property in blue, value in green. */
export function Cap({
  prop,
  value,
  size = 26,
  className = "",
  style,
}: {
  prop: string;
  value: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`mono font-bold ${className}`} style={{ fontSize: size, ...style }}>
      <span style={{ color: FX.blue }}>{prop}: </span>
      <span style={{ color: FX.green }}>{value};</span>
    </span>
  );
}

export const cont = (c = FX.purple, extra: CSSProperties = {}): CSSProperties => ({
  border: `4px solid ${c}`,
  background: `${c}55`,
  ...extra,
});
export const itm = (c = FX.green, extra: CSSProperties = {}): CSSProperties => ({
  border: `3px solid ${c}`,
  background: `${c}66`,
  ...extra,
});

type It = { w?: number; h?: number };
const ROW_ITEMS: It[] = [
  { w: 56, h: 62 },
  { w: 56, h: 104 },
  { w: 56, h: 78 },
  { w: 56, h: 30 },
];
const COL_ITEMS: It[] = [
  { w: 64, h: 44 },
  { w: 104, h: 44 },
  { w: 80, h: 44 },
  { w: 32, h: 44 },
];

/** A real CSS flex container drawn with items and (optionally) the two axes. */
export function FlexDiagram({
  w = 480,
  h,
  dir = "row",
  justify = "flex-start",
  align = "stretch",
  gap = 0,
  items,
  numbered = false,
  axes = true,
  mainLabel = false,
  crossLabel = false,
  title,
  minimal = false,
  extraH = 130,
}: {
  w?: number;
  h?: number;
  dir?: "row" | "row-reverse" | "column" | "column-reverse";
  justify?: string;
  align?: string;
  gap?: number;
  items?: It[];
  numbered?: boolean;
  axes?: boolean;
  mainLabel?: boolean;
  crossLabel?: boolean;
  title?: string;
  minimal?: boolean;
  extraH?: number;
}) {
  const isRow = dir.startsWith("row");
  const its = items ?? (isRow ? ROW_ITEMS : COL_ITEMS);
  const stretch = align === "stretch";
  const maxH = Math.max(...its.map((i) => i.h ?? 40));
  const sumH = its.reduce((a, i) => a + (i.h ?? 40), 0) + gap * (its.length - 1);
  const H = h ?? (isRow ? maxH + 8 : sumH + 8);
  const W = w;
  const pad = 4;
  const mx = W / 2;
  const my = H / 2;
  const mainDir = { row: "r", "row-reverse": "l", column: "d", "column-reverse": "u" }[dir] as
    "r" | "l" | "d" | "u";
  const crossDir = isRow ? "d" : "r";
  return (
    <div className="relative" style={{ width: W + 80, height: H + extraH }}>
      {title && (
        <div className="absolute left-0 top-0 w-full">
          <Cap
            prop={title.split(":")[0] ?? ""}
            value={(title.split(":")[1] ?? "").trim()}
            size={22}
          />
        </div>
      )}
      <div className="absolute" style={{ left: 20, top: 40, width: W, height: H }}>
        <div
          className="absolute inset-0"
          style={{
            ...cont(),
            display: "flex",
            flexDirection: dir,
            justifyContent: justify,
            alignItems: align,
            gap,
            padding: pad,
            boxSizing: "border-box",
          }}
        >
          {its.map((it, i) => (
            <div
              key={i}
              className="mono grid place-items-center text-[20px] font-bold"
              style={{
                ...itm(ITEM_COLORS[i % 4]),
                color: "#fff",
                width: stretch && !isRow ? undefined : it.w,
                height: stretch && isRow ? undefined : it.h,
                boxSizing: "border-box",
              }}
            >
              {numbered ? i + 1 : ""}
            </div>
          ))}
        </div>
        {axes && !minimal && (
          <>
            {isRow ? (
              <>
                <Arrow
                  x={mainDir === "r" ? -16 : W + 16}
                  y={my}
                  len={W + 34}
                  dir={mainDir}
                  c={FX.red}
                />
                <Arrow x={W * 0.36} y={-14} len={H + 36} dir="d" c={FX.orange} />
              </>
            ) : (
              <>
                <Arrow
                  x={mx}
                  y={mainDir === "d" ? -12 : H + 12}
                  len={H + 28}
                  dir={mainDir}
                  c={FX.red}
                  t={4}
                />
                <Arrow x={-14} y={H * 0.45} len={W + 40} dir={crossDir} c={FX.orange} />
              </>
            )}
          </>
        )}
        {mainLabel && (
          <Lab x={isRow ? W + 22 : mx + 14} y={isRow ? my - 40 : H + 6} c={FX.red} size={22}>
            main axis
          </Lab>
        )}
        {crossLabel && (
          <Lab
            x={isRow ? W * 0.36 + 12 : W + 28}
            y={isRow ? H + 8 : H * 0.45 - 34}
            c={FX.orange}
            size={22}
          >
            cross axis
          </Lab>
        )}
      </div>
    </div>
  );
}

/* ---------- live page-mock building blocks ---------- */
export function Browser({
  url,
  w = 1500,
  h = 540,
  children,
  className = "",
}: {
  url: string;
  w?: number;
  h?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Win url={url} className={className} style={{ width: w, height: h }}>
      <div className="relative h-full overflow-hidden bg-white" style={{ color: "#212529" }}>
        {children}
      </div>
    </Win>
  );
}

export function Btn({
  children,
  kind = "solid",
  accent = "#4c6ef5",
  style,
}: {
  children: ReactNode;
  kind?: "solid" | "outline" | "dark";
  accent?: string;
  style?: CSSProperties;
}) {
  const base: CSSProperties = {
    padding: "8px 18px",
    borderRadius: 8,
    fontSize: 18,
    fontWeight: 600,
    whiteSpace: "nowrap",
    lineHeight: 1.2,
    boxSizing: "border-box",
  };
  const k: CSSProperties =
    kind === "solid"
      ? { background: accent, color: "#fff", border: `2px solid ${accent}` }
      : kind === "dark"
        ? { background: "#111827", color: "#fff", border: "2px solid #111827" }
        : { background: "#fff", color: accent, border: `2px solid ${accent}` };
  return <span style={{ ...base, ...k, ...style }}>{children}</span>;
}

/** Standard slide: title + lead + content block, flex-deck module. */
export function S({
  n,
  title,
  lead,
  children,
  tone = "ink",
  module = MOD,
  size = "md",
}: {
  n: number;
  title: string;
  lead?: string;
  children?: ReactNode;
  tone?: "ink" | "light";
  module?: string;
  size?: "md" | "lg";
}) {
  return (
    <Slide tone={tone} module={module} n={n}>
      <Title size={size === "lg" ? "lg" : "md"} {...(lead ? { lead } : {})}>
        {title}
      </Title>
      <div className="relative mt-6">{children}</div>
    </Slide>
  );
}

export const def = (title: string, render: (n: number) => ReactNode): SlideDef => ({
  title,
  steps: 1,
  render: (_s, n) => render(n),
});

import type { CSSProperties, ReactNode } from "react";
import { Cascade, Code, Panel, Slide } from "./kit";
import type { SlideDef } from "./kit";
import { Arrow, cont, FX, itm, Lab, S as BaseS } from "./kit5";

/* ---------- CSS Grid deck primitives (Batch 9, additive) ---------- */
export const GRID = "css-grid";
export const RESP = "responsive-design";
export const POS = "positioning";

export const ITEM_C = [FX.orange, FX.green, FX.blue, FX.yellow];
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

/** Pixel widths for an fr template: frs share (total − gaps). */
export const frPx = (total: number, frs: number[], gap = 0) => {
  const free = total - gap * (frs.length - 1);
  const t = sum(frs);
  return frs.map((f) => (free * f) / t);
};

export type GItem = {
  c?: string;
  label?: ReactNode;
  col?: string;
  row?: string;
  style?: CSSProperties;
  /** inset inside its grid area */
  m?: number;
};

/**
 * A real CSS grid with pixel tracks, plus optional overlays:
 * numbered grid lines, gap bands, axes. The returned box is exactly the grid;
 * overlays are positioned outside it, so wrap in a `relative` block with margins.
 */
export function GridBox({
  cols,
  rows,
  cg = 0,
  rg = 0,
  items = [],
  lines = false,
  negs = false,
  gaps = false,
  axes = false,
  cells = false,
  pad = 0,
  color = FX.purple,
  m = 10,
  size = 26,
  style,
}: {
  cols: number[];
  rows: number[];
  cg?: number;
  rg?: number;
  items?: (GItem | null)[];
  lines?: boolean;
  negs?: boolean;
  gaps?: boolean;
  axes?: boolean;
  cells?: boolean;
  pad?: number;
  color?: string;
  m?: number;
  size?: number;
  style?: CSSProperties;
}) {
  const W = sum(cols) + cg * (cols.length - 1) + pad * 2;
  const H = sum(rows) + rg * (rows.length - 1) + pad * 2;
  const xs = [pad];
  cols.forEach((c, i) => xs.push(xs[i]! + c + (i < cols.length - 1 ? cg : 0)));
  const ys = [pad];
  rows.forEach((r, i) => ys.push(ys[i]! + r + (i < rows.length - 1 ? rg : 0)));
  const nc = cols.length;
  const nr = rows.length;
  const dash = (c: string): CSSProperties => ({ borderColor: c });
  return (
    <div className="relative" style={{ width: W, height: H, ...style }}>
      <div
        className="absolute inset-0"
        style={{
          ...cont(color),
          display: "grid",
          gridTemplateColumns: cols.map((c) => `${c}px`).join(" "),
          gridTemplateRows: rows.map((r) => `${r}px`).join(" "),
          columnGap: cg,
          rowGap: rg,
          padding: pad,
          boxSizing: "border-box",
        }}
      >
        {items.map((it, i) =>
          it ? (
            <div
              key={i}
              className="mono grid place-items-center font-bold"
              style={{
                ...itm(it.c ?? FX.green),
                margin: it.m ?? m,
                fontSize: size,
                color: "#fff",
                ...(it.col ? { gridColumn: it.col } : {}),
                ...(it.row ? { gridRow: it.row } : {}),
                ...it.style,
              }}
            >
              {it.label}
            </div>
          ) : (
            <div key={i} />
          ),
        )}
      </div>
      {cells &&
        rows.flatMap((_, r) =>
          cols.map((_, c) => (
            <div
              key={`${r}-${c}`}
              className="pointer-events-none absolute"
              style={{
                left: xs[c]!,
                top: ys[r]!,
                width: cols[c]!,
                height: rows[r]!,
                border: `2px dashed ${FX.orange}`,
                boxSizing: "border-box",
              }}
            />
          )),
        )}
      {gaps &&
        cg > 0 &&
        cols.slice(0, -1).map((c, i) => (
          <div
            key={`cg${i}`}
            className="pointer-events-none absolute"
            style={{
              left: xs[i]! + c,
              top: 0,
              width: cg,
              height: H,
              background: `${FX.orange}aa`,
              border: `3px solid ${FX.orange}`,
              boxSizing: "border-box",
            }}
          />
        ))}
      {gaps &&
        rg > 0 &&
        rows.slice(0, -1).map((r, i) => (
          <div
            key={`rg${i}`}
            className="pointer-events-none absolute"
            style={{
              left: 0,
              top: ys[i]! + r,
              width: W,
              height: rg,
              background: `${FX.red}99`,
              border: `3px solid ${FX.red}`,
              boxSizing: "border-box",
            }}
          />
        ))}
      {lines && (
        <>
          {xs.map((x, i) => (
            <div key={`vl${i}`} className="pointer-events-none">
              <i
                className="absolute"
                style={{
                  left: x - 1,
                  top: -14,
                  width: 0,
                  height: H + 28,
                  borderLeft: `3px dashed ${FX.orange}`,
                }}
              />
              <Lab x={x - 8} y={-14 - size - 10} c={FX.red} size={size}>
                {i + 1}
              </Lab>
              {negs && (
                <Lab x={x - (i === 0 ? 0 : 16)} y={H + 18} c={FX.orange} size={size}>
                  {i - nc - 1}
                </Lab>
              )}
            </div>
          ))}
          {ys.map((y, i) => (
            <div key={`hl${i}`} className="pointer-events-none">
              <i
                className="absolute"
                style={{
                  top: y - 1,
                  left: -14,
                  height: 0,
                  width: W + 28,
                  borderTop: `3px dashed ${FX.orange}`,
                }}
              />
              <Lab x={-14 - size * 1.1 - 10} y={y - size / 2 - 2} c={FX.red} size={size}>
                {i + 1}
              </Lab>
              {negs && (
                <Lab x={W + 22} y={y - size / 2 - 2} c={FX.orange} size={size}>
                  {i - nr - 1}
                </Lab>
              )}
            </div>
          ))}
        </>
      )}
      {axes && (
        <>
          <Arrow x={-(lines ? 84 : 56)} y={0} len={H} dir="d" c={FX.red} />
          <Lab x={-(lines ? 230 : 190)} y={H / 2 - 24} c={FX.red} size={22} w={110} align="right">
            column axis
          </Lab>
          <Arrow x={0} y={H + (negs ? 62 : 38)} len={W} dir="r" c={FX.orange} />
          <Lab x={W - 150} y={H + (negs ? 76 : 52)} c={FX.orange} size={22}>
            row axis
          </Lab>
        </>
      )}
    </div>
  );
}

/** Flex row with real CSS flex layout (used by the wrap / align-content slides). */
export function WrapBox({
  w,
  h,
  n = 4,
  iw = 100,
  ih = 36,
  wrap = "wrap",
  ac,
  gap = 8,
  axes = false,
  pad = 6,
  shrink,
  style,
}: {
  w: number;
  h?: number;
  n?: number;
  iw?: number;
  ih?: number;
  wrap?: "wrap" | "nowrap" | "wrap-reverse";
  ac?: string;
  gap?: number;
  axes?: boolean;
  pad?: number;
  shrink?: number;
  style?: CSSProperties;
}) {
  return (
    <div className="relative" style={{ width: w, ...(h ? { height: h } : {}) }}>
      <div
        style={{
          ...cont(),
          display: "flex",
          flexWrap: wrap,
          gap,
          padding: pad,
          boxSizing: "border-box",
          width: w,
          ...(h ? { height: h } : {}),
          ...(ac ? { alignContent: ac } : {}),
          ...style,
        }}
      >
        {Array.from({ length: n }).map((_, i) => (
          <div
            key={i}
            style={{
              ...itm(ITEM_C[i % 4]),
              width: iw,
              height: ih,
              boxSizing: "border-box",
              ...(shrink !== undefined ? { flexShrink: shrink } : {}),
            }}
          />
        ))}
      </div>
      {axes && h && (
        <>
          <Arrow x={-20} y={h / 2} len={w + 50} dir="r" c={FX.red} />
          <Arrow x={w * 0.55} y={4} len={h + 20} dir="d" c={FX.orange} />
        </>
      )}
    </div>
  );
}

/** Small fictional-site pieces for the mock screens. */
export function Skel({
  w,
  h = 10,
  c = "#ced4da",
  style,
}: {
  w: number | string;
  h?: number;
  c?: string;
  style?: CSSProperties;
}) {
  return <div style={{ width: w, height: h, borderRadius: 4, background: c, ...style }} />;
}

export function Tile({
  c = "#dbe4ff",
  children,
  style,
}: {
  c?: string;
  children?: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        background: c,
        borderRadius: 10,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export const hl = (c = FX.red): CSSProperties => ({
  outline: `4px solid ${c}`,
  outlineOffset: -2,
});

/** Standard slide with the content block scaled up for the 1920 canvas. */
export function S6({ z = 1.2, children, ...p }: Parameters<typeof BaseS>[0] & { z?: number }) {
  return (
    <BaseS {...p}>
      <div style={{ zoom: z }}>{children}</div>
    </BaseS>
  );
}

/** Section opener (same look as SectionOpener2) whose panel never falls below its content height. */
export const opener6 = (
  module: string,
  parent: string,
  title: string,
  selector: string,
  items: string[],
  icon: ReactNode,
): SlideDef => ({
  title,
  steps: 1,
  render: (_s, n) => {
    const code = `.${selector} {\n${items.map((i) => `  ${i};`).join("\n")}${items.length ? "\n" : ""}}`;
    return (
      <Slide tone="ink" module={module} n={n} bare>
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
          style={{ height: Math.max(310, 160 + items.length * 66 + 70) }}
        >
          <div className="p-8">
            <Code code={code} size={38} />
          </div>
        </Panel>
      </Slide>
    );
  },
});

import type { CSSProperties, ReactNode } from "react";

/* Original page mocks, authored at true pixel sizes (62px / 20px / 16px ...) so the numbers on slides are real. */

export type Notes = Record<string, string>;
export type Marks = {
  mark?: string[];
  notes?: Notes;
  below?: string[];
  top?: boolean;
  tags?: "none" | "boxes" | "bi";
};

export function mk(
  m: Marks,
  id: string,
  extra: { k?: "b" | "i"; t?: string; cls?: string; style?: CSSProperties } = {},
) {
  const on = m.mark?.includes(id);
  const tagged = m.tags && m.tags !== "none";
  const k = m.tags === "boxes" ? "b" : extra.k;
  return {
    "data-note": on ? m.notes?.[id] : undefined,
    ...(tagged && extra.t ? { "data-t": extra.t, "data-k": k } : {}),
    className:
      `${on ? "mk-on" : ""} ${on && m.below?.includes(id) ? "note-b" : on && m.top ? "note-top" : ""} ${extra.cls ?? ""}`.trim(),
    style: extra.style,
  } as const;
}

export function Feather({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="#4f93e6" aria-hidden="true">
      <path d="M26 3C16 3 8 9 6 19l-3 9 3-1 4-5c8 1 14-4 16-12 1-3 1-5 0-7zM9 22c3-6 8-10 14-13-5 4-9 8-11 13z" />
    </svg>
  );
}

export function Phone({ size = 1 }: { size?: number }) {
  return (
    <svg width={34 * size} height={52 * size} viewBox="0 0 34 52" aria-hidden="true">
      <rect x="2" y="2" width="30" height="48" rx="7" fill="#2a2e3d" />
      <rect x="6" y="9" width="22" height="32" rx="2" fill="#7fb5f5" />
      <rect x="9" y="13" width="16" height="4" rx="2" fill="#fff" />
      <rect x="9" y="20" width="16" height="3" rx="1.5" fill="#dbeafe" />
      <rect x="9" y="26" width="10" height="3" rx="1.5" fill="#dbeafe" />
    </svg>
  );
}

export type HeroTweak = {
  h1ta?: "left" | "center" | "right";
  pta?: "left" | "center" | "right";
  h1lh?: number;
  plh?: number;
  h1ls?: number;
  h1w?: number;
  pw?: number;
  h1fs?: number;
  pfs?: number;
  font?: string;
};

/** Quill landing hero: nav + headline + sub + two buttons. 1500 × 520. */
export function QuillHero({ m = {}, t = {} }: { m?: Marks; t?: HeroTweak }) {
  const inTag = m.tags && m.tags !== "none";
  return (
    <div
      className={`qm ${inTag ? "tg" : ""}`}
      style={{ width: 1500, height: 520, fontFamily: t.font }}
    >
      <nav
        {...mk(m, "nav", { t: "nav", k: "b" })}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 96,
          padding: "0 250px",
          marginTop: 0,
        }}
      >
        <span
          {...mk(m, "logo", { t: "img", k: "i" })}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontWeight: 700,
            fontSize: 28,
            color: "#4f93e6",
            padding: "4px 8px",
          }}
        >
          <Feather /> Quill
        </span>
        <span
          {...mk(m, "navbtns")}
          style={{ display: "inline-flex", gap: 22, fontSize: 16, padding: 4 }}
        >
          <a
            {...mk(m, "login", { t: "a", k: "i" })}
            className="mk-btn is-line"
            style={{ fontSize: 16 }}
          >
            Login
          </a>
          <a
            {...mk(m, "register", { t: "a", k: "i" })}
            className="mk-btn is-fill"
            style={{ fontSize: 16 }}
          >
            Register
          </a>
        </span>
      </nav>
      <section
        {...mk(m, "section", { t: "section", k: "b" })}
        style={{
          margin: "0 6px",
          height: 410,
          paddingTop: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h1
          {...mk(m, "h1", { t: "h1", k: "b" })}
          style={{
            width: 900,
            margin: 0,
            fontSize: t.h1fs ?? 62,
            fontWeight: t.h1w ?? 700,
            textAlign: t.h1ta ?? "center",
            lineHeight: t.h1lh ?? 1.2,
            letterSpacing: t.h1ls ?? 0,
            padding: "10px 0",
          }}
        >
          <span {...mk(m, "span", { t: "span", k: "i" })} className="mk-mark">
            Mindful living
          </span>{" "}
          for the
          <br />
          digital world <Phone size={1.1} />
        </h1>
        <p
          {...mk(m, "p", { t: "p", k: "b" })}
          style={{
            width: 900,
            margin: "14px 0 26px",
            fontSize: t.pfs ?? 20,
            fontWeight: t.pw ?? 400,
            textAlign: t.pta ?? "center",
            lineHeight: t.plh ?? 1.5,
          }}
        >
          The ultimate bullet journal app to document, reflect, and embrace your personal journey
        </p>
        <span {...mk(m, "ctas")} style={{ display: "inline-flex", gap: 22, padding: 4 }}>
          <a
            {...mk(m, "start", { t: "a", k: "i" })}
            className="mk-btn is-fill"
            style={{ fontSize: 16 }}
          >
            Get Started
          </a>
          <a
            {...mk(m, "more", { t: "a", k: "i" })}
            className="mk-btn is-line"
            style={{ fontSize: 16 }}
          >
            Learn More
          </a>
        </span>
      </section>
    </div>
  );
}

export type FeatTweak = {
  headTa?: "left" | "center";
  subTa?: "left" | "center";
  headLh?: number;
  subLh?: number;
  pLh?: number;
  headLs?: number;
  headFs?: number;
  subFs?: number;
  pFs?: number;
  headW?: number;
  pW?: number;
};

/** Quill feature block: centred headline, then text + illustration. 1500 × 520. */
export function QuillFeature({ m = {}, t = {} }: { m?: Marks; t?: FeatTweak }) {
  return (
    <div className="qm" style={{ width: 1500, height: 520, padding: "62px 0 0" }}>
      <h2
        {...mk(m, "head")}
        style={{
          margin: "0 auto",
          width: 1200,
          fontSize: t.headFs ?? 48,
          fontWeight: t.headW ?? 700,
          textAlign: t.headTa ?? "center",
          lineHeight: t.headLh ?? 1.2,
          letterSpacing: t.headLs ?? 0,
          padding: "8px 0",
        }}
      >
        Finally, a{" "}
        <span className="mk-mark" style={{ background: "#ff9a2e" }}>
          simple and easy
        </span>{" "}
        to use journal app
      </h2>
      <div
        style={{
          display: "flex",
          gap: 90,
          justifyContent: "center",
          alignItems: "center",
          marginTop: 70,
        }}
      >
        <div style={{ width: 620 }}>
          <h3
            {...mk(m, "sub")}
            style={{
              margin: 0,
              fontSize: t.subFs ?? 40,
              fontWeight: 700,
              lineHeight: t.subLh ?? 1.2,
              textAlign: t.subTa ?? "left",
              padding: "6px 0",
            }}
          >
            Write all your journals in a few clicks
          </h3>
          <p
            {...mk(m, "para")}
            style={{
              margin: "14px 0 0",
              fontSize: t.pFs ?? 20,
              fontWeight: t.pW ?? 400,
              lineHeight: t.pLh ?? 1.5,
              textAlign: t.subTa ?? "left",
              padding: "4px 0",
            }}
          >
            Unlock the simplicity of online journaling - say goodbye to the hassle of pen and paper
            and hello to effortless journaling with just a few clicks.
          </p>
        </div>
        <div
          style={{
            width: 280,
            height: 230,
            borderRadius: 28,
            background: "linear-gradient(160deg,#e8f1fd,#f6f0ff)",
            display: "grid",
            placeItems: "center",
          }}
        >
          <Phone size={3.2} />
        </div>
      </div>
    </div>
  );
}

/** Quill call-to-action band and footer. 1500 × 520. */
export function QuillCta({ m = {} }: { m?: Marks }) {
  return (
    <div className="qm" style={{ width: 1500, height: 520, paddingTop: 56 }}>
      <div
        style={{
          width: 760,
          margin: "0 auto",
          borderRadius: 18,
          background: "#1c7ed6",
          color: "#fff",
          textAlign: "center",
          padding: "52px 0 46px",
        }}
      >
        <h2
          {...mk(m, "ctah")}
          style={{
            margin: 0,
            fontSize: 48,
            fontWeight: 700,
            display: "inline-block",
            padding: "6px 14px",
          }}
        >
          Get Started Now
        </h2>
        <div style={{ marginTop: 18 }}>
          <a
            {...mk(m, "ctab")}
            className="mk-btn"
            style={{ background: "#9b79f4", color: "#fff", fontSize: 16, display: "inline-flex" }}
          >
            Get Started
          </a>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 42 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontWeight: 700,
            fontSize: 22,
            color: "#4f93e6",
          }}
        >
          <Feather size={24} /> Quill
        </div>
        <div
          {...mk(m, "foot")}
          style={{
            display: "inline-block",
            marginTop: 12,
            fontSize: 16,
            padding: "4px 10px",
            position: "relative",
          }}
        >
          <span style={{ display: "block" }}>Home &nbsp; Login &nbsp; Register</span>
        </div>
        <div
          {...mk(m, "made")}
          style={{
            display: "block",
            width: "fit-content",
            margin: "34px auto 0",
            fontSize: 12,
            color: "#555",
            padding: "2px 8px",
          }}
        >
          Made with ♥ in London
        </div>
      </div>
    </div>
  );
}

/* ---------------- Dan's list ---------------- */
export type DanStage = "plain" | "bi" | "grouped" | "content" | "box" | "layout";

export function DanArt({
  w = 420,
  h = 240,
  border = false,
}: {
  w?: number;
  h?: number;
  border?: boolean;
}) {
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 420 240"
      style={{
        display: "block",
        border: border ? "8px solid #5bd58a" : undefined,
        boxSizing: "border-box",
        borderRadius: border ? 6 : 0,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9a8ec" />
          <stop offset="1" stopColor="#f2c6dd" />
        </linearGradient>
      </defs>
      <rect width="420" height="240" fill="url(#dg)" />
      <circle cx="300" cy="80" r="34" fill="#ffe27a" />
      <path
        d="M0 200 L90 120 L150 170 L230 90 L330 190 L420 140 L420 240 L0 240Z"
        fill="#7a5aa8"
        opacity="0.85"
      />
      <text
        x="26"
        y="48"
        fontFamily="DM Sans, sans-serif"
        fontWeight="700"
        fontSize="26"
        fill="#5a3a82"
      >
        Nine Hundred
      </text>
      <text
        x="26"
        y="78"
        fontFamily="DM Sans, sans-serif"
        fontWeight="500"
        fontSize="22"
        fill="#5a3a82"
      >
        Dollarydoos
      </text>
    </svg>
  );
}

const DAN_LIST = [
  "Boaty McBoat Face",
  "Hamish and Andy",
  "Michael McIntyre",
  "Corey Worthington",
  "Dollarydoos",
];

/** Dan's Top 5 page, authored in stages that mirror how CSS layers onto the same HTML. 1000 × 520. */
export function DanPage({
  stage,
  tags,
  mark,
  notes,
  below,
  top,
}: {
  stage: DanStage;
  tags?: Marks["tags"];
  mark?: string[];
  notes?: Notes;
  below?: string[];
  top?: boolean;
}) {
  const m: Marks = {
    tags: tags ?? (stage === "bi" || stage === "grouped" ? "bi" : "none"),
    mark: mark ?? [],
    notes: notes ?? {},
    below: below ?? [],
    top: top ?? false,
  };
  const styled = stage === "content" || stage === "box" || stage === "layout";
  const boxy = stage === "box" || stage === "layout";
  const layout = stage === "layout";
  const grouped = stage === "grouped";

  const head = (
    <>
      <h1
        {...mk(m, "h1", { t: "h1", k: "b" })}
        style={{
          margin: 0,
          fontSize: layout ? 34 : 40,
          fontWeight: 700,
          textAlign: layout ? "left" : "center",
          color: styled ? "#3d9be9" : "#111",
          textDecoration: styled ? "underline" : "none",
          lineHeight: 1.2,
          padding: "10px 14px",
        }}
      >
        Dan’s Top 5 Best Things on the Internet
      </h1>
      <p
        {...mk(m, "p", { t: "p", k: "b" })}
        style={{
          margin: "14px 0 0",
          fontSize: layout ? 22 : 24,
          textAlign: layout ? "left" : "center",
          padding: "10px 14px",
          lineHeight: 1.4,
        }}
      >
        This is my list of the{" "}
        <span
          {...mk(m, "span", { t: "span", k: "i" })}
          style={{ color: styled ? "#9b6cf0" : undefined, fontWeight: styled ? 700 : 400 }}
        >
          funniest things
        </span>{" "}
        I’ve seen on the internet
      </p>
    </>
  );
  const img = (
    <span
      {...mk(m, "img", { t: "img", k: "i" })}
      style={{ display: "inline-block", lineHeight: 0, margin: boxy ? "0 6px" : 0, padding: 0 }}
    >
      <DanArt w={layout ? 380 : 400} h={layout ? 217 : 228} border={boxy} />
    </span>
  );
  const list = (
    <ol
      {...mk(m, "ol", { t: "ol", k: "b" })}
      style={{
        margin: 0,
        padding:
          stage === "plain" || stage === "bi" || grouped
            ? "16px 20px 16px 52px"
            : "10px 20px 10px 56px",
        fontSize: layout ? 22 : 24,
        lineHeight: stage === "plain" || stage === "bi" || grouped ? 1.2 : layout ? 1.45 : 1.6,
        background: styled ? "#dfe2e7" : undefined,
        width: layout ? 380 : 440,
        listStylePosition: "outside",
      }}
    >
      {DAN_LIST.map((x) => (
        <li
          key={x}
          data-t={m.tags && m.tags !== "none" ? "li" : undefined}
          data-k="b"
          style={{ padding: "3px 6px", margin: m.tags && m.tags !== "none" ? "6px 0" : 0 }}
        >
          {x}
        </li>
      ))}
    </ol>
  );

  return (
    <div
      className={`qm ${m.tags && m.tags !== "none" ? "tg" : ""}`}
      style={{
        width: 1000,
        height: 520,
        padding: `${styled ? 66 : 44}px 46px 0`,
        fontFamily: "Arial, 'Liberation Sans', sans-serif",
      }}
    >
      {layout ? (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}
        >
          <div>
            {head}
            <div style={{ marginTop: 16 }}>{list}</div>
          </div>
          <div style={{ paddingTop: 70, display: "flex", justifyContent: "center" }}>{img}</div>
        </div>
      ) : grouped ? (
        <div
          {...mk(m, "div", { t: "div", k: "b" })}
          style={{ padding: "26px 16px 6px", outline: "3px solid var(--primary)" }}
        >
          {head}
          <div
            {...mk(m, "section", { t: "section", k: "b" })}
            style={{
              marginTop: 22,
              display: "flex",
              gap: 20,
              padding: "26px 16px 8px",
              outline: "3px solid var(--primary)",
            }}
          >
            {img}
            {list}
          </div>
        </div>
      ) : (
        <>
          {head}
          <div
            style={{
              marginTop: boxy ? 56 : 28,
              display: "flex",
              gap: 44,
              alignItems: "flex-start",
              justifyContent: boxy ? "center" : "flex-start",
              paddingLeft: boxy ? 0 : 0,
            }}
          >
            {img}
            {list}
          </div>
        </>
      )}
    </div>
  );
}

export function Stage({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}

export type HeroSt = {
  hFs?: number;
  hW?: number;
  hLh?: number;
  hLs?: number;
  hTa?: "left" | "center";
  pFs?: number;
  pW?: number;
  pLh?: number;
  pTa?: "left" | "center";
  bFs?: number;
  font?: string;
  hFont?: string;
  bg?: string;
  fg?: string;
  accent?: string;
  hCase?: "none" | "uppercase";
  hStyle?: "normal" | "italic";
};

/** Generic marketing hero (original brands) for font / size / weight guidance. Natural size 1300 × 500. */
export function Hero({
  m = {},
  brand,
  links = ["Features", "Pricing", "About"],
  head,
  sub,
  btns = ["Get started"],
  st = {},
  w = 1300,
  h = 500,
  align,
}: {
  m?: Marks;
  brand: string;
  links?: string[];
  head: ReactNode;
  sub: ReactNode;
  btns?: string[];
  st?: HeroSt;
  w?: number;
  h?: number;
  align?: "center" | "left";
}) {
  const left = (align ?? st.hTa ?? "center") === "left";
  const accent = st.accent ?? "#5b4de0";
  return (
    <div
      style={{
        width: w,
        height: h,
        background: st.bg ?? "#fff",
        color: st.fg ?? "#161827",
        fontFamily: st.font ?? "Inter, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 70px",
          height: 74,
        }}
      >
        <span
          style={{
            fontWeight: 700,
            fontSize: 24,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: 7,
              background: accent,
              display: "inline-block",
            }}
          />{" "}
          {brand}
        </span>
        <span style={{ display: "inline-flex", gap: 34, fontSize: 15, opacity: 0.8 }}>
          {links.map((l) => (
            <span key={l} {...mk(m, "nav:" + l)} style={{ padding: 2 }}>
              {l}
            </span>
          ))}
        </span>
      </div>
      <div
        style={{
          padding: left ? "46px 70px 0" : "46px 150px 0",
          textAlign: left ? "left" : "center",
          display: "flex",
          flexDirection: "column",
          alignItems: left ? "flex-start" : "center",
          width: left ? 760 : undefined,
          margin: left ? 0 : "0 auto",
        }}
      >
        <h1
          {...mk(m, "h")}
          style={{
            margin: 0,
            fontFamily: st.hFont ?? st.font,
            fontSize: st.hFs ?? 56,
            fontWeight: st.hW ?? 700,
            lineHeight: st.hLh ?? 1.15,
            letterSpacing: st.hLs ?? 0,
            textTransform: st.hCase ?? "none",
            fontStyle: st.hStyle ?? "normal",
            textAlign: st.hTa ?? (left ? "left" : "center"),
            padding: "6px 10px",
          }}
        >
          {head}
        </h1>
        <p
          {...mk(m, "p")}
          style={{
            margin: "20px 0 26px",
            fontSize: st.pFs ?? 20,
            fontWeight: st.pW ?? 400,
            lineHeight: st.pLh ?? 1.5,
            maxWidth: 860,
            textAlign: st.pTa ?? (left ? "left" : "center"),
            padding: "4px 10px",
          }}
        >
          {sub}
        </p>
        <span {...mk(m, "btns")} style={{ display: "inline-flex", gap: 16, padding: 4 }}>
          {btns.map((b, i) => (
            <span
              key={b}
              style={{
                padding: "13px 28px",
                borderRadius: 12,
                fontSize: st.bFs ?? 16,
                fontWeight: 600,
                background: i === 0 ? accent : "transparent",
                color: i === 0 ? "#fff" : accent,
                border: `2px solid ${accent}`,
              }}
            >
              {b}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

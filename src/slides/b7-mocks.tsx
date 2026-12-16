import type { CSSProperties, ReactNode } from "react";
import { Btn, cont, FX, itm } from "./kit5";

const o = (on: boolean | undefined, c: string, extra?: CSSProperties) =>
  on ? (c === FX.purple ? cont(c, extra) : itm(c, extra)) : (extra ?? {});

/** Navigation bar. `box` outlines the container, `items` outlines each child. */
export function Nav({
  box = false,
  items = false,
  brand = "Planly",
  links = ["Product", "Templates", "Pricing", "Stories"],
  right = ["Login", "Try for free"],
  dark = false,
  pad = "14px 40px",
  style,
}: {
  box?: boolean;
  items?: boolean;
  brand?: ReactNode;
  links?: string[];
  right?: string[];
  dark?: boolean;
  pad?: string;
  style?: CSSProperties;
}) {
  const fg = dark ? "#f1f3f5" : "#212529";
  const it = (extra?: CSSProperties) => o(items, FX.green, { padding: items ? 4 : 0, ...extra });
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: pad,
        color: fg,
        fontSize: 18,
        ...o(box, FX.purple),
        ...style,
      }}
    >
      <span style={{ ...it(), fontWeight: 800, fontSize: 24 }}>{brand}</span>
      {links.length > 0 && (
        <span style={{ ...it(), display: "flex", gap: 28 }}>
          {links.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </span>
      )}
      <span style={{ ...it(), display: "flex", gap: 16, alignItems: "center" }}>
        {right.map((r, i) =>
          i === right.length - 1 ? (
            <Btn
              key={r}
              kind={dark ? "outline" : "solid"}
              style={{ padding: "6px 14px", fontSize: 16 }}
            >
              {r}
            </Btn>
          ) : (
            <span key={r}>{r}</span>
          ),
        )}
      </span>
    </div>
  );
}

/** Centered hero as a column of children (heading, text, buttons, logos). */
export function Hero({
  box = false,
  items = false,
  head = "The Complete Toolkit to Run Your Business",
  sub = "Why use multiple apps when you can use just one? Manage projects, share files and automate your workflow, all in one app.",
  buttons = ["Get started", "See what's new"],
  logos = true,
  mt = 20,
  w = 760,
}: {
  box?: boolean;
  items?: boolean;
  head?: ReactNode;
  sub?: string;
  buttons?: string[];
  logos?: boolean;
  mt?: number;
  w?: number;
}) {
  const it = (extra?: CSSProperties) => o(items, FX.green, extra);
  return (
    <div
      style={{
        margin: `${mt}px auto 0`,
        width: w,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: items ? 8 : 14,
        textAlign: "center",
        padding: box ? 12 : 0,
        boxSizing: "border-box",
        ...o(box, FX.purple),
      }}
    >
      <div style={{ ...it({ width: "100%" }), fontSize: 52, fontWeight: 800, lineHeight: 1.05 }}>
        {head}
      </div>
      <div style={{ ...it({ width: "100%" }), fontSize: 17, color: items ? "#212529" : "#495057" }}>
        {sub}
      </div>
      <div
        style={{
          ...it({ width: "100%" }),
          display: "flex",
          gap: 14,
          justifyContent: "center",
          padding: items ? 4 : 0,
        }}
      >
        {buttons.map((b, i) => (
          <Btn key={b} kind={i === 0 ? "solid" : "outline"}>
            {b}
          </Btn>
        ))}
      </div>
      {logos && (
        <div
          style={{
            ...it({ width: "100%" }),
            display: "flex",
            gap: 40,
            justifyContent: "center",
            color: "#868e96",
            fontStyle: "italic",
            fontSize: 17,
            padding: items ? 4 : 0,
          }}
        >
          <span>Loved by</span>
          <span>1,200 teams</span>
          <span>worldwide</span>
        </div>
      )}
    </div>
  );
}

/** Quill header (logo left, Login / Register right). */
export function QNav({
  box = false,
  items = false,
  style,
}: {
  box?: boolean;
  items?: boolean;
  style?: CSSProperties;
}) {
  const it = (extra?: CSSProperties) => o(items, FX.green, extra);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 60px",
        ...o(box, FX.purple),
        ...style,
      }}
    >
      <span style={{ ...it(), fontWeight: 800, fontSize: 24, color: "#4c6ef5" }}>Quill</span>
      <span style={{ ...it(), display: "flex", gap: 12 }}>
        <Btn kind="outline" accent="#4c6ef5" style={{ padding: "6px 16px", fontSize: 15 }}>
          Login
        </Btn>
        <Btn kind="solid" accent="#4c6ef5" style={{ padding: "6px 16px", fontSize: 15 }}>
          Register
        </Btn>
      </span>
    </div>
  );
}

/** Quill hero text block. */
export function QHero({ mt = 60 }: { mt?: number }) {
  return (
    <div style={{ marginTop: mt, textAlign: "center", color: "#212529" }}>
      <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1 }}>
        <span style={{ background: "#9775fa", color: "#fff", padding: "0 10px" }}>
          Mindful living
        </span>{" "}
        for the
        <br />
        digital world
      </div>
      <div style={{ fontSize: 16, color: "#495057", marginTop: 14 }}>
        The ultimate bullet journal app to document, reflect, and embrace your personal journey
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 18 }}>
        <Btn style={{ padding: "6px 16px", fontSize: 15 }}>Get Started</Btn>
        <Btn kind="outline" style={{ padding: "6px 16px", fontSize: 15 }}>
          Learn More
        </Btn>
      </div>
    </div>
  );
}

/** Quill call-to-action banner + footer. */
export function QBottom({
  cta = false,
  ctaPad = false,
  footer = false,
  footerRows = false,
  footerGap,
  mt = 20,
}: {
  cta?: boolean;
  ctaPad?: boolean;
  footer?: boolean;
  footerRows?: boolean;
  footerGap?: number;
  mt?: number;
}) {
  const row = (extra?: CSSProperties) => o(footerRows, FX.green, extra);
  return (
    <div style={{ marginTop: mt }}>
      <div
        style={{
          margin: "0 auto",
          width: 760,
          background: "#1c7ed6",
          borderRadius: 14,
          color: "#fff",
          textAlign: "center",
          padding: "34px 0",
          ...(cta
            ? {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                ...o(true, FX.purple, { background: "#1c7ed6" }),
              }
            : {}),
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 800,
            ...(ctaPad ? { outline: `4px solid ${FX.red}`, padding: "12px 40px" } : {}),
            ...(cta ? itm(FX.green, { padding: "6px 20px", background: "transparent" }) : {}),
          }}
        >
          Get Started Now
        </div>
        <div style={{ marginTop: 10 }}>
          <Btn
            style={{
              background: "#9775fa",
              border: "2px solid #9775fa",
              padding: "4px 14px",
              fontSize: 14,
            }}
          >
            Get Started
          </Btn>
        </div>
      </div>
      <div
        style={{
          margin: "24px auto 0",
          width: 760,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: footerGap ?? 6,
          padding: footer ? 8 : 0,
          color: "#212529",
          fontSize: 16,
          ...o(footer, FX.purple),
        }}
      >
        <span style={{ ...row(), color: "#4c6ef5", fontWeight: 800, fontSize: 20 }}>Quill</span>
        <span style={{ ...row(), letterSpacing: 8 }}>● ● ● ● ●</span>
        <span style={{ ...row(), display: "flex", gap: 18 }}>
          <span>Home</span>
          <span>Login</span>
          <span>Register</span>
        </span>
        <span style={{ ...row(), fontSize: 13, color: "#868e96" }}>Made with care</span>
      </div>
    </div>
  );
}

/** A small icon-like circle used for logos / socials. */
export function Dot({
  size = 56,
  c = "#1c7ed6",
  children,
}: {
  size?: number;
  c?: string;
  children?: ReactNode;
}) {
  return (
    <span
      className="grid place-items-center"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: c,
        color: "#fff",
        fontWeight: 800,
        fontSize: size * 0.4,
      }}
    >
      {children}
    </span>
  );
}

import type { CSSProperties, ReactNode } from "react";
import { Feather, mk } from "./mocks";
import type { Marks } from "./mocks";

/* Batch 2 mocks: original pages with fictional brands, authored at true pixel sizes. */

export const PAL = {
  primary: "#2f6bff",
  primaryTint: "#e3ecff",
  primaryShade: "#1b3fa8",
  secondary: "#7c4dff",
  secondaryTint: "#ece4ff",
  tertiary: "#ffb020",
  grey: "#5b6372",
  greyShade: "#1f2430",
  greyTint: "#eef0f5",
};

const S = (extra: CSSProperties): CSSProperties => ({ ...extra });

/** Ledgerly: a fictional accounting SaaS page. `section` picks the hero or the dark feature band. 1500 × 560. */
export function Ledgerly({
  m = {},
  section = "hero",
}: {
  m?: Marks;
  section?: "hero" | "features";
}) {
  const nav = (
    <nav
      style={S({
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 74,
        padding: "0 56px",
        fontSize: 15,
      })}
    >
      <span
        {...mk(m, "logo")}
        style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: 4 }}
      >
        <span
          style={{
            width: 26,
            height: 26,
            borderRadius: 8,
            background: PAL.primary,
            display: "inline-block",
          }}
        />
        <b
          style={{
            fontSize: 20,
            color: section === "hero" ? PAL.greyShade : "#fff",
          }}
        >
          Ledgerly
        </b>
      </span>
      <span
        style={{
          display: "flex",
          gap: 30,
          color: section === "hero" ? PAL.grey : "#c9c4ee",
        }}
      >
        <span>Product</span>
        <span>Customers</span>
        <span>Pricing</span>
        <span>Resources</span>
      </span>
      <span style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <span style={{ color: section === "hero" ? PAL.grey : "#c9c4ee" }}>Sign in</span>
        <span
          style={{
            border: `1.5px solid ${section === "hero" ? PAL.greyShade : "#fff"}`,
            color: section === "hero" ? PAL.greyShade : "#fff",
            borderRadius: 8,
            padding: "7px 16px",
            fontWeight: 600,
          }}
        >
          Book a demo
        </span>
      </span>
    </nav>
  );

  if (section === "features") {
    const cards = [
      ["Onboarding", "Work with our onboarding team, including CPAs, to implement best practices."],
      ["Customer support", "You’ll work with a named customer success manager who is always on."],
      ["Help center", "Dig deeper into guides, docs and training resources at your fingertips."],
      ["Templates", "Use our templates to kick-start your processes and get going faster."],
    ];
    return (
      <div
        style={{
          width: 1500,
          height: 560,
          background: "#1a1446",
          color: "#fff",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {nav}
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <div
            {...mk(m, "bandhead")}
            style={{ fontSize: 40, fontWeight: 600, display: "inline-block", padding: 4 }}
          >
            With you every step of the way
          </div>
          <div style={{ marginTop: 14, fontSize: 17, color: "#c9c4ee" }}>
            Our team of engineers and CPAs is here to support users through every step.
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 52 }}>
          {cards.map(([t, d], i) => (
            <div
              key={t}
              {...mk(m, i === 0 ? "card" : "card" + i)}
              style={{
                width: 270,
                height: 230,
                background: "#fff",
                borderRadius: 14,
                padding: 22,
                color: PAL.greyShade,
              }}
            >
              <span
                {...mk(m, i === 0 ? "icon" : "icon" + i)}
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: PAL.primaryTint,
                  marginBottom: 14,
                }}
              >
                <span style={{ width: 20, height: 20, borderRadius: 6, background: PAL.primary }} />
              </span>
              <b style={{ fontSize: 19 }}>{t}</b>
              <p style={{ marginTop: 8, fontSize: 14.5, lineHeight: 1.5, color: PAL.grey }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const bars = [40, 62, 48, 80, 66, 100, 84];
  return (
    <div
      style={{
        width: 1500,
        height: 560,
        background: "#fffaf3",
        fontFamily: "Inter, sans-serif",
        color: PAL.greyShade,
      }}
    >
      {nav}
      <div style={{ display: "flex", padding: "26px 56px 0", gap: 40 }}>
        <div style={{ width: 640 }}>
          <span
            {...mk(m, "badge")}
            style={{
              display: "inline-block",
              background: PAL.tertiary,
              color: "#3a2500",
              fontWeight: 700,
              fontSize: 13,
              borderRadius: 999,
              padding: "5px 14px",
              letterSpacing: 0.5,
            }}
          >
            NEW · AI-ASSISTED CLOSE
          </span>
          <h1
            {...mk(m, "head")}
            style={{
              fontSize: 54,
              lineHeight: 1.1,
              fontWeight: 700,
              margin: "18px 0 0",
              color: PAL.greyShade,
              display: "block",
            }}
          >
            Close your books in days, not weeks.
          </h1>
          <p
            {...mk(m, "sub")}
            style={{ fontSize: 18, lineHeight: 1.5, color: PAL.grey, margin: "18px 0 0" }}
          >
            Companies rely on Ledgerly to streamline the month-end close and report with confidence.
          </p>
          <div style={{ display: "flex", gap: 14, marginTop: 26, alignItems: "center" }}>
            <span
              {...mk(m, "input")}
              style={{
                width: 250,
                height: 48,
                border: `1.5px solid #dde1ea`,
                borderRadius: 10,
                background: PAL.greyTint,
                color: "#9aa1b0",
                display: "flex",
                alignItems: "center",
                padding: "0 16px",
                fontSize: 15,
              }}
            >
              Your email
            </span>
            <span
              {...mk(m, "cta")}
              style={{
                height: 48,
                borderRadius: 10,
                background: PAL.primary,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                padding: "0 24px",
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              Start for free →
            </span>
            <span
              {...mk(m, "btn2")}
              style={{
                height: 48,
                borderRadius: 10,
                background: PAL.secondary,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                padding: "0 22px",
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              Watch demo
            </span>
          </div>
          <div
            {...mk(m, "rating")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              marginTop: 22,
              fontSize: 14,
              color: PAL.grey,
              padding: 3,
            }}
          >
            <span style={{ width: 20, height: 20, borderRadius: "50%", background: PAL.primary }} />
            Rated 4.8 / 5 on 1,200 reviews
          </div>
        </div>
        <div
          {...mk(m, "device")}
          style={{
            width: 640,
            height: 330,
            borderRadius: 22,
            background: PAL.greyShade,
            padding: 14,
            marginTop: 6,
          }}
        >
          <div
            style={{
              height: "100%",
              borderRadius: 12,
              background: "#fff",
              padding: 22,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <b style={{ fontSize: 16, color: PAL.greyShade }}>Revenue</b>
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "flex-end",
                gap: 16,
                borderBottom: "1.5px solid #dde1ea",
              }}
            >
              {bars.map((b, i) => (
                <span
                  key={i}
                  style={{
                    flex: 1,
                    height: `${b}%`,
                    borderRadius: "8px 8px 0 0",
                    background: i === 5 ? PAL.primary : PAL.primaryTint,
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: 13, color: PAL.grey }}>Jan · Feb · Mar · Apr · May · Jun</span>
          </div>
        </div>
      </div>
      <div
        {...mk(m, "logos")}
        style={{
          display: "flex",
          gap: 54,
          justifyContent: "center",
          marginTop: 22,
          fontWeight: 700,
          fontSize: 17,
          color: "#a7adbb",
          padding: 6,
        }}
      >
        <span>Northwind</span>
        <span>Brightloop</span>
        <span>Cobalt&amp;Co</span>
        <span>Fieldwork</span>
        <span>Tessera</span>
      </div>
    </div>
  );
}

/** Quill "My Journals" page. 1500 × 560. */
export function QuillJournals({ m = {} }: { m?: Marks }) {
  const J = [
    ["Career Path Reflection", "2nd December 2023", "#d0ebff"],
    ["AI Idea", "12th December 2023", "#ffe8cc"],
    ["Public Speaking", "14th December 2023", "#e5dbff"],
    ["Unhealthy Eating", "18th December 2023", "#ffe8cc"],
  ];
  return (
    <div
      style={{
        width: 1500,
        height: 560,
        background: "#fff",
        fontFamily: "Poppins, sans-serif",
        color: "#212529",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "26px 90px 0",
        }}
      >
        <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
          <Feather size={26} />
          <b style={{ fontSize: 20, color: "#1c7ed6" }}>Quill</b>
        </span>
        <span style={{ display: "flex", gap: 20, color: "#495057", fontSize: 16 }}>
          <span>Home</span>
          <span>Log out</span>
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "34px 90px 0",
        }}
      >
        <b
          {...mk(m, "title")}
          style={{ fontSize: 26, fontWeight: 600, color: "#212529", padding: 3 }}
        >
          My Journals
        </b>
        <span
          {...mk(m, "create")}
          style={{
            background: "#339af0",
            color: "#fff",
            fontSize: 15,
            fontWeight: 600,
            padding: "10px 22px",
            borderRadius: 8,
          }}
        >
          Create Journal
        </span>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 26,
          padding: "28px 90px 0",
        }}
      >
        {J.map(([t, d, c], i) => (
          <div
            key={t}
            {...mk(m, i === 0 ? "card" : "card" + i)}
            style={{
              border: "1.5px solid #e9ecef",
              borderRadius: 12,
              background: "#f8f9fa",
              height: 150,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <span
              {...mk(m, i === 0 ? "icon" : "icon" + i)}
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: c,
                display: "grid",
                placeItems: "center",
              }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: i === 0 ? "#339af0" : i === 2 ? "#9775fa" : "#ff922b",
                }}
              />
            </span>
            <b style={{ fontSize: 18, fontWeight: 600 }}>{t}</b>
            <span style={{ fontSize: 13, color: "#495057" }}>{d}</span>
            <span
              style={{
                background: "#339af0",
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                padding: "4px 18px",
                borderRadius: 6,
                marginTop: 2,
              }}
            >
              View
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Paylane: a fictional spend-management site with a dark hero and a light testimonials band. 1500 × 560. */
export function Paylane({ m = {} }: { m?: Marks }) {
  return (
    <div style={{ width: 1500, height: 560, fontFamily: "Inter, sans-serif", background: "#fff" }}>
      <div style={{ height: 330, background: "#0e3b34", color: "#fff", padding: "0 70px" }}>
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 72,
            fontSize: 14,
          }}
        >
          <b style={{ fontSize: 20 }}>Paylane</b>
          <span style={{ display: "flex", gap: 26, color: "#b9d6cf" }}>
            <span>Cards</span>
            <span>Expenses</span>
            <span>Pricing</span>
            <span>Company</span>
          </span>
          <span
            style={{
              background: "#2de0a5",
              color: "#052a22",
              fontWeight: 700,
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            Get a demo
          </span>
        </nav>
        <div style={{ display: "flex", gap: 60, marginTop: 24 }}>
          <div style={{ width: 640 }}>
            <h1 style={{ fontSize: 48, lineHeight: 1.1, fontWeight: 600, margin: 0 }}>
              Business spend, reinvented.
            </h1>
            <p
              {...mk(m, "hp1")}
              style={{
                fontSize: 17,
                lineHeight: 1.5,
                color: "#fff",
                margin: "16px 0 0",
                display: "inline-block",
              }}
            >
              We’re reinventing business spend with one global solution combining corporate cards
              and expense management.
            </p>
            <div style={{ marginTop: 14 }}>
              <p
                {...mk(m, "hp2")}
                style={{ fontSize: 14, color: "#fff", margin: 0, display: "inline-block" }}
              >
                PCI DSS Level 1, SOC 2 and ISO 27001 certified.
              </p>
            </div>
          </div>
          <div
            style={{
              width: 360,
              height: 180,
              borderRadius: 18,
              background: "linear-gradient(135deg,#1c6b5d,#2de0a5)",
              marginTop: 6,
            }}
          />
        </div>
      </div>
      <div style={{ padding: "26px 70px 0" }}>
        <b style={{ fontSize: 26, color: "#0e1b19" }}>Finance teams love Paylane</b>
        <div style={{ display: "flex", gap: 60, marginTop: 20 }}>
          {[
            [
              "lp1",
              "“Since switching to Paylane we save roughly two days a month in reconciliation. It is a tool our whole team loves.”",
              "Magdalena Volkova, Finance Manager",
            ],
            [
              "lp2",
              "“Receipts used to take weeks to chase. Now every transaction has its receipt before the month ends.”",
              "Samir Haddad, Head of Operations",
            ],
          ].map(([id, q, who]) => (
            <div key={id} style={{ width: 650 }}>
              <p
                {...mk(m, id!)}
                style={{
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: "#5b6372",
                  margin: 0,
                  display: "inline-block",
                }}
              >
                {q}
              </p>
              <div style={{ marginTop: 12, fontSize: 14, color: "#0e1b19", fontWeight: 600 }}>
                {who}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Pinned: a fictional dark bookmarks-app hero whose heading mixes a type selector (h1) and a class (.gradient). 1500 × 560. */
export function PinnedHero({ m = {} }: { m?: Marks }) {
  return (
    <div
      style={{
        width: 1500,
        height: 560,
        background: "radial-gradient(circle at 70% 20%, #2a1d63, #0c0a22 60%)",
        color: "#fff",
        fontFamily: "Inter, sans-serif",
        padding: "0 90px",
      }}
    >
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 80,
          fontSize: 15,
        }}
      >
        <b style={{ fontSize: 22 }}>Pinned</b>
        <span style={{ display: "flex", gap: 28, color: "#b8b2e8" }}>
          <span>Features</span>
          <span>Pricing</span>
          <span>Log in</span>
        </span>
      </nav>
      <div style={{ marginTop: 80, width: 760 }}>
        <h1
          {...mk(m, "h1")}
          style={{
            fontSize: 56,
            lineHeight: 1.1,
            fontWeight: 700,
            margin: 0,
            display: "inline-block",
            padding: 6,
          }}
        >
          <span
            {...mk(m, "gradient")}
            style={{
              backgroundImage: "linear-gradient(90deg,#34e0a1,#7c8cff)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Bookmarks
          </span>{" "}
          for Minimalists and Web Junkies
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.5, color: "#b8b2e8", marginTop: 22 }}>
          The most compact bookmark manager for all your browsers and devices.
        </p>
        <span
          style={{
            display: "inline-block",
            marginTop: 22,
            background: "#34e0a1",
            color: "#06241a",
            fontWeight: 700,
            padding: "12px 26px",
            borderRadius: 10,
          }}
        >
          Get started
        </span>
      </div>
    </div>
  );
}

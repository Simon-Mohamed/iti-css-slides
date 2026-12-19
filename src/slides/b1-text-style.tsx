import { Type, Brush, MoveVertical, Palette, Triangle } from "lucide-react";
import {
  Chip,
  Code,
  Decl,
  ModuleOpener,
  Panel,
  Pin,
  SectionOpener,
  Slide,
  Title,
  Win,
} from "./kit";
import type { SlideDef } from "./kit";
import { Hero, FernlyCta, FernlyFeature, FernlyHero } from "./mocks";

const opener: SlideDef = {
  title: "CSS Text",
  steps: 1,
  render: (_s, n) => (
    <ModuleOpener
      n={n}
      num="02"
      module="css-text"
      title="CSS Text"
      icon={<Type size={64} />}
      topics={["Text styling", "Text spacing", "Text size", "Font", "Color"]}
    />
  ),
};

const GROUPS = [
  { k: "Styling", c: "var(--bm-margin)" },
  { k: "Spacing", c: "var(--bm-content)" },
  { k: "Family", c: "var(--bm-padding)" },
  { k: "Color", c: "var(--primary)" },
  { k: "Size", c: "var(--bm-border)" },
];

const map: SlideDef = {
  title: "Text properties",
  steps: 3,
  render: (step, n) => {
    const lit = (i: number) => step === 0 || (step === 1 ? i <= 1 : i >= 3);
    const GL = [Brush, MoveVertical, null, Palette, Triangle] as const;
    return (
      <Slide tone="light" module="css-text" n={n}>
        <Title size="md" lead="Five families of text properties.">
          Text properties
        </Title>
        <div className="mt-16 grid grid-cols-5 gap-8">
          {GROUPS.map((g, i) => {
            const Ic = GL[i];
            return (
              <div
                key={g.k}
                className={`card flex flex-col items-center !p-8 ${lit(i) && step > 0 ? "is-on" : ""}`}
                style={{ opacity: lit(i) ? 1 : 0.3, transition: "opacity .4s" }}
              >
                <div
                  className="grid h-[150px] w-[150px] place-items-center rounded-[48px_14px_48px_14px] text-white"
                  style={{ background: g.c }}
                >
                  {Ic ? (
                    <Ic size={80} strokeWidth={1.8} />
                  ) : (
                    <span className="font-display text-[84px] font-black">Aa</span>
                  )}
                </div>
                <div className="mt-8 font-display text-[52px] font-extrabold">{g.k}</div>
              </div>
            );
          })}
        </div>
        <div className="mt-12 h-[70px]">
          {step === 1 && (
            <Chip className="fade-in !text-[30px]">
              styling + spacing: a mix of a few properties
            </Chip>
          )}
          {step === 2 && (
            <Chip className="fade-in !text-[30px]">
              color + size: more theory, and it applies throughout CSS
            </Chip>
          )}
        </div>
      </Slide>
    );
  },
};

const sec: SlideDef = {
  title: "Text styling",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener
      n={n}
      module="css-text"
      parent="CSS Text"
      title="Text styling"
      selector="text-styling"
      items={["font-weight", "text-decoration", "font-style", "text-transform", "list-style"]}
      icon={<Brush size={50} />}
      track={0}
    />
  ),
};

/** Property intro: big declaration with pins. */
function PropIntro({
  n,
  mod,
  prop,
  value,
  lead,
  children,
  deco,
}: {
  n: number;
  mod: string;
  prop: string;
  value: string;
  lead: string;
  children: React.ReactNode;
  deco?: string;
}) {
  return (
    <Slide tone="ink" module={mod} n={n}>
      <Title size="md" lead={lead}>
        {prop}
      </Title>
      <div className="relative mt-14 flex justify-center">
        <Decl prop={prop} value={value} size={84} />
      </div>
      <div className="mt-12">{children}</div>
      {deco}
    </Slide>
  );
}
void PropIntro;

const WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const weight: SlideDef = {
  title: "font-weight",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="text-styling" n={n}>
      <Title size="md" lead="Sets the thickness of text characters.">
        font-weight
      </Title>
      {step === 0 ? (
        <div className="relative mt-20 flex justify-center">
          <Decl prop="font-weight" value="bold" size={110} />
          <div className="absolute -bottom-40 flex gap-4">
            <Chip>bold = 700</Chip>
            <Chip>normal = 400</Chip>
            <Chip>or a number, 100–900</Chip>
          </div>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-9 gap-4">
          {WEIGHTS.map((w) => (
            <div
              key={w}
              className={`card flex flex-col items-center !p-5 ${w === 400 || w === 700 ? "is-on" : ""}`}
            >
              <div
                className="font-sans text-[110px] leading-none"
                style={{ fontFamily: "Inter, sans-serif", fontWeight: w }}
              >
                Aa
              </div>
              <div className="mono mt-4 text-[28px] font-bold text-primary">{w}</div>
              <div className="mono mt-1 text-[20px] opacity-70">
                {w === 400 ? "normal" : w === 500 ? "medium" : w === 700 ? "bold" : " "}
              </div>
            </div>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="mt-8 flex gap-4">
          <Chip kind="good">400 · default for most text</Chip>
          <Chip kind="good">700 · default for headings</Chip>
        </div>
      )}
    </Slide>
  ),
};

const weightGuide: SlideDef = {
  title: "font-weight guidance",
  steps: 3,
  render: (step, n) => {
    const v = [
      {
        brand: "Lumen",
        head: "Build any app, 10x faster.",
        sub: "With Lumen you can build native mobile apps, responsive web apps and internal tools visually and collaboratively. Source code included, so you’re never locked in.",
        st: { hW: 600, pW: 300, hFs: 56 },
        notes: { h: "600", p: "300" },
      },
      {
        brand: "Postly",
        head: (
          <>
            Email marketing
            <br />
            and beyond
          </>
        ),
        sub: "An affordable, easy platform to send emails, grow your list and automate communication.",
        st: { hW: 500, pW: 400, hFs: 60, bg: "#f3f8fc", accent: "#1aa0f0" },
        notes: { h: "500", p: "400" },
      },
      {
        brand: "Hirely",
        head: <>Your radically easy-to-use hiring tool</>,
        sub: "Don’t let stellar talent fall through the cracks of a messy hiring process. Organize your hiring in minutes.",
        st: {
          hW: 900,
          pW: 400,
          hFs: 66,
          bg: "#f5efe4",
          fg: "#241a17",
          accent: "#4a63f0",
          hFont: "Montserrat, Inter, sans-serif",
        },
        notes: { h: "900", p: "400" },
      },
    ][step]!;
    return (
      <Slide tone="light" module="text-styling" n={n}>
        <Title size="sm" lead="Headings should be 500–900, other text 300–400.">
          font-weight guidance
        </Title>
        <Win
          url={`${v.brand.toLowerCase()}.app`}
          className="absolute bottom-0 left-0"
          style={{ width: 1300, height: 600 }}
        >
          <Hero
            key={step}
            brand={v.brand}
            head={v.head}
            sub={v.sub}
            st={v.st}
            m={{ mark: ["h", "p"], notes: v.notes }}
            h={548}
          />
        </Win>
        <div className="absolute bottom-0 right-0 w-[260px]">
          <Chip kind="solid" className="!text-[30px]">
            h1 · {v.notes.h}
          </Chip>
          <div className="h-3" />
          <Chip className="!text-[30px]">p · {v.notes.p}</Chip>
        </div>
      </Slide>
    );
  },
};

const decoration: SlideDef = {
  title: "text-decoration",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="text-styling" n={n}>
      <Title size="md" lead="Sets decorative lines on text.">
        text-decoration
      </Title>
      {step === 0 ? (
        <div className="relative mt-24 flex justify-center">
          <Decl
            prop="text-decoration"
            size={66}
            parts={[
              { t: "underline", tip: "line" },
              { t: "blue", tip: "color" },
              { t: "dotted", tip: "style" },
            ]}
          />
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-3 gap-8">
          {[
            {
              h: "Line values",
              d: "underline is the default for <a>; none for most elements",
              items: ["line-through", "overline", "underline", "none"].map((v) => [v, `${v}`]),
            },
            {
              h: "Color values",
              d: "named, hex or rgb",
              items: [
                ["red", "red"],
                ["#2f6fe4", "#2f6fe4"],
                ["rgb(40,160,90)", "rgb(40,160,90)"],
              ],
            },
            {
              h: "Style values",
              d: "solid is the default",
              items: ["solid", "double", "dotted", "dashed", "wavy"].map((v) => [v, v]),
            },
          ].map((g, gi) => (
            <div key={g.h} className="card !p-8">
              <div className="font-display text-[44px] font-extrabold text-primary">{g.h}</div>
              <div className="mt-2 text-[24px] opacity-70">{g.d}</div>
              <div className="mt-6 flex flex-col gap-3">
                {g.items.map(([label, val]) => (
                  <div
                    key={label}
                    className="text-[36px] font-semibold"
                    style={
                      gi === 0
                        ? { textDecoration: val === "none" ? "none" : val }
                        : gi === 1
                          ? { textDecoration: `underline ${val}`, textDecorationThickness: 4 }
                          : {
                              textDecoration: `underline ${val} var(--primary)`,
                              textDecorationThickness: 4,
                            }
                    }
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Slide>
  ),
};

const decoGuide: SlideDef = {
  title: "text-decoration guidance",
  steps: 2,
  render: (step, n) => {
    const good = step === 1;
    return (
      <Slide tone="light" module="text-styling" n={n}>
        <Title
          size="md"
          lead="Always remove the underline from anchor tags, and very rarely use text-decoration."
        >
          text-decoration guidance
        </Title>
        <div className="mt-12 grid grid-cols-2 gap-10">
          <div className="card !p-10">
            <div className="mono text-[24px] font-bold text-primary">
              {good ? "a { text-decoration: none; }" : "a { /* default underline */ }"}
            </div>
            <div className="mt-8 flex gap-10 rounded-[20px] bg-primary-soft p-8 text-[40px] font-semibold">
              {["Features", "Pricing", "Login"].map((x) => (
                <span key={x} style={{ textDecoration: good ? "none" : "underline" }}>
                  {x}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <Chip kind={good ? "good" : "soft"}>
                {good ? "✓ clean navigation" : "✗ noisy navigation"}
              </Chip>
            </div>
          </div>
          <div className="card !p-10">
            <div className="mono text-[24px] font-bold text-primary">
              {good ? "font-weight + color" : "text-decoration: underline"}
            </div>
            <p className="mt-8 rounded-[20px] bg-primary-soft p-8 text-[38px] leading-snug">
              Removing{" "}
              {["uhhhhh", "sss-", "click"].map((w) => (
                <b
                  key={w}
                  style={
                    good
                      ? { color: "var(--primary)", fontWeight: 800 }
                      : { fontWeight: 400, textDecoration: "underline" }
                  }
                >
                  {w}{" "}
                </b>
              ))}
              filler sounds from your podcast.
            </p>
            <div className="mt-6">
              <Chip kind={good ? "good" : "soft"}>
                {good ? "✓ style with weight and color instead" : "✗ looks like a link"}
              </Chip>
            </div>
          </div>
        </div>
      </Slide>
    );
  },
};

const fstyle: SlideDef = {
  title: "font-style",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="text-styling" n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "Sets the style of a font."
            : "Can sometimes be used to draw attention. I prefer weight and color."
        }
      >
        {step === 0 ? "font-style" : "font-style guidance"}
      </Title>
      {step === 0 ? (
        <>
          <div className="relative mt-16 flex justify-center">
            <Decl prop="font-style" value="italic" size={96} />
          </div>
          <div className="mt-20 grid grid-cols-4 gap-6">
            {["normal", "italic", "oblique", "oblique 10deg"].map((v) => (
              <div key={v} className={`card !p-7 ${v === "normal" ? "is-on" : ""}`}>
                <div className="text-[56px]" style={{ fontStyle: v as "italic" }}>
                  Aa Fernly
                </div>
                <div className="mono mt-3 text-[24px] font-bold text-primary">{v}</div>
                {v === "normal" && <div className="mono text-[20px] opacity-70">default</div>}
              </div>
            ))}
          </div>
        </>
      ) : (
        <Win url="gluebook.app" className="mt-10" style={{ width: 1300, height: 470 }}>
          <Hero
            brand="Gluebook"
            head={
              <>
                Cut your publishing time{" "}
                <em style={{ fontStyle: "italic", color: "#ffd27a" }}>in half.</em>
              </>
            }
            sub="Publish your newsletter to your subscribers and website at the same time, without copy-pasting between them."
            st={{
              bg: "#0c4258",
              fg: "#fff",
              hFont: "'Playfair Display', serif",
              hW: 600,
              hFs: 54,
              accent: "#e8421e",
            }}
            m={{ mark: ["h"], notes: { h: "italic" }, top: true }}
            h={418}
          />
        </Win>
      )}
    </Slide>
  ),
};

const transform: SlideDef = {
  title: "text-transform",
  steps: 3,
  render: (step, n) => (
    <Slide tone={step === 0 ? "ink" : "light"} module="text-styling" n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "Sets the capitalisation of text."
            : step === 1
              ? "Stick with sentence case: only the first letter of the first word is uppercase."
              : "Bloggers, edgy brands and studios sometimes use uppercase for visual impact."
        }
      >
        {step === 0 ? "text-transform" : "text-transform guidance"}
      </Title>
      {step === 0 ? (
        <>
          <div className="relative mt-16 flex justify-center">
            <Decl prop="text-transform" value="uppercase" size={92} />
          </div>
          <div className="mt-20 grid grid-cols-4 gap-6">
            {["none", "uppercase", "lowercase", "capitalize"].map((v) => (
              <div key={v} className={`card !p-7 ${v === "none" ? "is-on" : ""}`}>
                <div
                  className="text-[40px] font-semibold leading-tight"
                  style={{ textTransform: v as "none" }}
                >
                  welcome to fernly
                </div>
                <div className="mono mt-3 text-[24px] font-bold text-primary">{v}</div>
                {v === "none" && <div className="mono text-[20px] opacity-70">default</div>}
                {v === "capitalize" && (
                  <div className="mono text-[20px] opacity-70">first letter of each word</div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <Win
          url={step === 1 ? "teamly.app" : "contrast.studio"}
          className="absolute bottom-0 left-0"
          style={{ width: 1300, height: 560 }}
        >
          {step === 1 ? (
            <Hero
              brand="Teamly"
              head={<>The recruitment software your candidates & team will love</>}
              sub="Join over 122,000 recruiters and discover a new way to attract, nurture, and hire top talent."
              st={{ bg: "#ffe9ef", fg: "#6a1038", accent: "#d02a6a", hW: 700, hFs: 54 }}
              m={{ mark: ["h"], notes: { h: "sentence" }, top: true }}
              h={508}
            />
          ) : (
            <Hero
              brand="Contrast"
              head={<>“Contrast is an amazing design partner for start-ups”</>}
              sub="Matt Mochary, CEO coach"
              st={{
                bg: "#f1f1f1",
                fg: "#111",
                accent: "#111",
                hW: 800,
                hCase: "uppercase",
                hFs: 58,
                hLh: 1.05,
                hLs: -1,
              }}
              m={{ mark: ["h"], notes: { h: "uppercase" }, top: true }}
              btns={["Book a call"]}
              h={508}
            />
          )}
        </Win>
      )}
    </Slide>
  ),
};

const listStyle: SlideDef = {
  title: "list-style",
  steps: 2,
  render: (step, n) => (
    <Slide tone={step === 0 ? "ink" : "light"} module="text-styling" n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "Sets the style of a list."
            : "Always set list-style to none when lists are used for structural purposes."
        }
      >
        {step === 0 ? "list-style" : "list-style guidance"}
      </Title>
      {step === 0 ? (
        <>
          <div className="relative mt-16 flex justify-center">
            <Decl prop="list-style" value="disc" size={96} />
          </div>
          <div className="mt-20 grid grid-cols-5 gap-5">
            {["none", "disc", "circle", "square", "decimal"].map((v) => (
              <div
                key={v}
                className={`card !p-7 ${v === "disc" || v === "decimal" ? "is-on" : ""}`}
              >
                <ul
                  className="text-[34px]"
                  style={{ listStyle: v, paddingLeft: v === "none" ? 0 : 38 }}
                >
                  <li>Home</li>
                  <li>Login</li>
                  <li>Join</li>
                </ul>
                <div className="mono mt-3 text-[24px] font-bold text-primary">{v}</div>
                {v === "disc" && <div className="mono text-[18px] opacity-70">default for ul</div>}
                {v === "decimal" && (
                  <div className="mono text-[18px] opacity-70">default for ol</div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-14 grid grid-cols-2 gap-10">
          <div className="card !p-10">
            <div className="mono text-[24px] font-bold text-primary">{"<ul> default"}</div>
            <ul
              className="mt-6 flex gap-12 rounded-[20px] bg-primary-soft p-8 text-[36px] font-semibold"
              style={{ listStyle: "disc", paddingLeft: 60 }}
            >
              {["Blog", "Company", "Pricing"].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="mt-6">
              <Chip>✗ bullets inside a navigation bar</Chip>
            </div>
          </div>
          <div className="card is-on !p-10">
            <div className="mono text-[24px] font-bold text-primary">
              ul {"{ list-style: none; }"}
            </div>
            <ul
              className="mt-6 flex gap-12 rounded-[20px] bg-primary-soft p-8 text-[36px] font-semibold"
              style={{ listStyle: "none" }}
            >
              {["Blog", "Company", "Pricing"].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="mt-6">
              <Chip kind="good">✓ a structural list, no list styling</Chip>
            </div>
          </div>
        </div>
      )}
    </Slide>
  ),
};

const fernlyWeights: SlideDef = {
  title: "Fernly homepage: font-weight",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title size="sm" lead="Headings 700, everything else 400.">
        Fernly homepage
      </Title>
      <Win
        url="fernly.app"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 572 }}
      >
        {step === 0 && (
          <FernlyHero
            m={{
              mark: ["h1", "p", "navbtns", "ctas"],
              notes: { h1: "700", p: "400", navbtns: "400", ctas: "400" },
            }}
            t={{ h1w: 700 }}
          />
        )}
        {step === 1 && (
          <FernlyFeature
            m={{ mark: ["head", "sub", "para"], notes: { head: "700", sub: "700", para: "400" } }}
          />
        )}
        {step === 2 && (
          <FernlyCta
            m={{ mark: ["ctah", "ctab", "foot"], notes: { ctah: "700", ctab: "400", foot: "400" } }}
          />
        )}
      </Win>
    </Slide>
  ),
};

export const BATCH1_TEXT_STYLE: SlideDef[] = [
  opener,
  map,
  sec,
  weight,
  weightGuide,
  decoration,
  decoGuide,
  fstyle,
  transform,
  listStyle,
  fernlyWeights,
];
void Code;
void Panel;

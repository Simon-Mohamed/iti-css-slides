import { Ruler } from "lucide-react";
import { Chip, Code, Decl, SectionOpener, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { Hero, FernlyCta, FernlyFeature, FernlyHero } from "./mocks";

const sizeSec: SlideDef = {
  title: "Text size",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener
      n={n}
      module="css-text"
      parent="CSS Text"
      title="Text size"
      selector="text-size"
      items={["font-size", "pixels", "type-scale"]}
      icon={<Ruler size={50} />}
      track={2}
    />
  ),
};

const fontSize: SlideDef = {
  title: "font-size",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="text-size" n={n}>
      <Title size="md" lead="Sets the size of the text.">
        font-size
      </Title>
      <div className="mt-12 flex justify-center">
        <Decl prop="font-size" value="16px" size={96} />
      </div>
      <div className="mt-16 grid grid-cols-2 gap-10">
        <div className="card !p-8" style={{ opacity: step >= 0 ? 1 : 0 }}>
          <div className="font-display text-[48px] font-extrabold text-primary">Absolute units</div>
          <p className="mt-2 text-[28px] opacity-80">
            Fixed size that does not change in relation to parent elements.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Chip kind="solid">px</Chip>
            {["pt", "in", "cm", "mm"].map((u) => (
              <Chip key={u}>{u}</Chip>
            ))}
          </div>
          <p className="mono mt-4 text-[22px] opacity-70">
            px is commonly used; the rest are uncommon
          </p>
        </div>
        <div className="card !p-8 transition-opacity" style={{ opacity: step === 1 ? 1 : 0.2 }}>
          <div className="font-display text-[48px] font-extrabold text-primary">Relative units</div>
          <p className="mt-2 text-[28px] opacity-80">
            Based on the size of a parent element, and adjust proportionally when it changes.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {["%", "em", "rem", "vh", "vw"].map((u) => (
              <Chip key={u}>{u}</Chip>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  ),
};

const balloon: SlideDef = {
  title: "Relative units: parent and child",
  steps: 2,
  render: (step, n) => {
    const parent = step === 0 ? 16 : 28;
    return (
      <Slide tone="light" module="text-size" n={n}>
        <Title
          size="md"
          lead="A relative size is a fraction of its parent: when the parent grows, the child grows with it."
        >
          Parent and child
        </Title>
        <div className="mt-14 grid grid-cols-[1fr_620px] gap-14">
          <div
            className="card flex flex-col items-start justify-center gap-6 !p-12"
            style={{ minHeight: 470 }}
          >
            <div className="chip">parent</div>
            <div
              className="rounded-[20px] border-[4px] border-dashed border-primary p-8 transition-all"
              style={{ fontSize: parent * 2 }}
            >
              <div style={{ fontSize: "1em" }}>1em = {parent}px</div>
              <div
                className="mt-2 rounded-[14px] bg-primary px-6 py-2 text-white"
                style={{ fontSize: "1.25em" }}
              >
                child · 1.25em = {parent * 1.25}px
              </div>
            </div>
            <p className="mono text-[24px] opacity-70">(drawn at 2× so it is easy to read)</p>
          </div>
          <div className="panel p-8">
            <Code
              size={34}
              code={`.parent {\n  font-size: ${parent}px;\n}\n\n.child {\n  font-size: 1.25em;\n}`}
              hl={[1, 2]}
            />
          </div>
        </div>
      </Slide>
    );
  },
};

const pixels: SlideDef = {
  title: "Pixels",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="text-size" n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "A single point of light on a digital display."
            : "A CSS pixel has a length of 1/96 inch (0.0104 inch). A pixel is small."
        }
      >
        Pixels
      </Title>
      <div className="mt-12 grid grid-cols-[1fr_760px] items-center gap-14">
        <div
          className="relative rounded-[28px] border-[4px] border-white/30"
          style={{
            height: 520,
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 0.07) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.07) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <span
            className="pop absolute bg-primary"
            style={{ left: 380, top: 180, width: 20, height: 20 }}
          />
          <span className="chip pop absolute" style={{ left: 250, top: 120 }}>
            1 pixel
          </span>
          {step === 1 && (
            <div className="fade-in absolute flex flex-col" style={{ left: 480, top: 150 }}>
              {Array.from({ length: 10 }).map((_, i) => (
                <span
                  key={i}
                  className="block w-[20px] border-b-2 border-ink bg-primary"
                  style={{ height: 20 }}
                />
              ))}
            </div>
          )}
          {step === 1 && (
            <span
              className="mono fade-in absolute text-[30px] font-bold"
              style={{ left: 530, top: 230 }}
            >
              10px = 0.104 inch
            </span>
          )}
        </div>
        <div className="panel dk p-8">
          <Code size={40} code={`.pixel {\n  font-size: 10px;\n}`} />
          <p className="mono mt-6 text-[24px] opacity-80">1px ≈ 0.0104 in · 10px ≈ 0.104 in</p>
        </div>
      </div>
    </Slide>
  ),
};

const sizeGuide: SlideDef = {
  title: "font-size guidance",
  steps: 3,
  render: (step, n) => {
    const v = [
      {
        brand: "Skimmy",
        head: <>Your browser is a mess. It’s not your fault.</>,
        sub: "Skimmy is a new way to manage your tabs that helps declutter your browser and your mind.",
        st: { hFs: 72, pFs: 18, bFs: 16, bg: "#fbf3e8", accent: "#111" },
        notes: { h: "72px", p: "18px", btns: "16px" },
      },
      {
        brand: "Skimmy",
        head: <>Skimmy solves the three main problems that cause tab overload.</>,
        sub: "01 Reminding & Resumption: you’re constantly switching between unfinished tasks all day.",
        st: { hFs: 48, pFs: 24, bFs: 16, bg: "#fbf3e8", accent: "#111", hW: 600 },
        notes: { h: "48px", p: "24px" },
      },
      {
        brand: "Orbitly",
        head: <>Your secret weapon for a thriving social media presence.</>,
        sub: "Boost your social media activity with high-quality content tailored to your audience.",
        st: { hFs: 66, pFs: 28, bFs: 16, bg: "#f6f7f9", accent: "#f2c400", hW: 800 },
        notes: { h: "66px", p: "28px" },
      },
    ][step]!;
    return (
      <Slide tone="light" module="text-size" n={n}>
        <Title size="sm" lead="Regular text should be 16–32px and headings can be over 60px.">
          font-size guidance
        </Title>
        <Win
          url="example.app"
          className="absolute bottom-0 left-0"
          style={{ width: 1400, height: 610 }}
        >
          <Hero
            key={step}
            brand={v.brand}
            head={v.head}
            sub={v.sub}
            st={v.st}
            w={1400}
            h={558}
            m={{ mark: Object.keys(v.notes), notes: v.notes }}
          />
        </Win>
      </Slide>
    );
  },
};

const SCALE: [number, string][] = [
  [62, "h1"],
  [48, "h2"],
  [40, "h3"],
  [32, "h4"],
  [24, "h5"],
  [20, "p"],
  [16, "a"],
  [12, "small"],
];
const typeScale: SlideDef = {
  title: "Type scale",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="text-size" n={n}>
      <Title
        size="sm"
        lead="Use a type scale: a structured hierarchy of font sizes that creates visual consistency and limits choices."
      >
        Type scale
      </Title>
      <div className="relative mt-8 flex flex-col gap-2">
        {SCALE.map(([px, tag]) => (
          <div key={tag} className="grid grid-cols-[130px_90px_1fr] items-baseline gap-4">
            <span
              className="mono text-[28px] font-bold"
              style={{ color: px === 16 && step === 1 ? "var(--primary)" : "var(--tk-val)" }}
            >
              {px}px
            </span>
            <span className="mono text-[24px]" style={{ color: "var(--tk-tag)" }}>
              {tag}
            </span>
            <span
              className="font-display font-extrabold leading-tight"
              style={{ fontSize: px, color: "oklch(0.78 0.12 300)" }}
            >
              Welcome to Fernly
            </span>
          </div>
        ))}
        {step === 1 && (
          <div className="fade-in absolute right-0 top-4 flex flex-col gap-3">
            <Chip kind="solid">base 16px</Chip>
            <Chip>× ~1.25 going up</Chip>
            <Chip>÷ ~1.25 going down</Chip>
          </div>
        )}
      </div>
    </Slide>
  ),
};

const fernlySizes: SlideDef = {
  title: "Fernly homepage: font-size",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title size="sm" lead="Sizes pulled from the type scale.">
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
              notes: { h1: "62px", p: "20px", navbtns: "16px", ctas: "16px" },
            }}
          />
        )}
        {step === 1 && (
          <FernlyFeature
            m={{
              mark: ["head", "sub", "para"],
              notes: { head: "48px", sub: "40px", para: "20px" },
            }}
          />
        )}
        {step === 2 && (
          <FernlyCta
            m={{
              mark: ["ctah", "ctab", "foot", "made"],
              notes: { ctah: "48px", ctab: "16px", foot: "16px", made: "12px" },
            }}
          />
        )}
      </Win>
    </Slide>
  ),
};

/* ---------------- Font ---------------- */
const fontSec: SlideDef = {
  title: "Font",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener
      n={n}
      module="css-text"
      parent="CSS Text"
      title="Font"
      selector="font"
      items={["typefaces", "font-family", "google-fonts"]}
      icon={<span className="font-display text-[40px] font-black">Aa</span>}
      track={3}
    />
  ),
};

const FACES = [
  {
    k: "Serif",
    f: "'Playfair Display', serif",
    d: "Extra details on the end of strokes",
    ex: "Times",
  },
  { k: "Sans-serif", f: "Inter, sans-serif", d: "Straight ends and much cleaner", ex: "Arial" },
  {
    k: "Monospace",
    f: "'JetBrains Mono', monospace",
    d: "Letters are the same width",
    ex: "Courier New",
  },
  {
    k: "Cursive",
    f: "'Dancing Script', cursive",
    d: "Joining strokes or mimic handwriting",
    ex: "Comic Sans MS",
  },
  {
    k: "Display",
    f: "'Bowlby One', sans-serif",
    d: "Attention grabbing and artistic",
    ex: "Impact",
  },
];
const typefaces: SlideDef = {
  title: "Typeface",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="font" n={n}>
      <Title
        size="md"
        lead="A typeface (a specific font) is a set of characters with consistent visual characteristics, organised into groups."
      >
        Typeface
      </Title>
      <div className="mt-12 grid grid-cols-5 gap-6">
        {FACES.map((f, i) => (
          <div key={f.k} className="card fade-in !p-7" style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="text-[100px] leading-none text-primary" style={{ fontFamily: f.f }}>
              Text
            </div>
            <div className="mt-6 font-display text-[36px] font-extrabold">{f.k}</div>
            <p className="mt-2 text-[24px] leading-snug text-muted-foreground">{f.d}</p>
            <div className="mono mt-4 text-[22px] font-bold" style={{ color: "var(--tk-val)" }}>
              {f.ex}
            </div>
          </div>
        ))}
      </div>
    </Slide>
  ),
};

const faceUses: SlideDef = {
  title: "Typeface personality",
  steps: 5,
  render: (step, n) => {
    const U = [
      {
        t: "Serif typeface",
        d: "A classic feel used by brands to communicate luxury and reliability.",
        who: "Luxury",
        brand: "Fern & Co",
        head: "Plants made easy",
        sub: "We help you discover the best plants for your space, deliver them to your door and help you look after them.",
        st: {
          hFont: "'Playfair Display', serif",
          hW: 600,
          hFs: 64,
          bg: "#f6f3ea",
          accent: "#2f5d3a",
        },
      },
      {
        t: "Sans-serif typeface",
        d: "A modern and clean feel used by brands to communicate simplicity and clarity.",
        who: "Tech",
        brand: "Sendly",
        head: "Cold emails that start warm business conversations",
        sub: "Send cold emails and follow-ups with one of our 3 custom products.",
        st: { hFs: 54, hW: 600, accent: "#e0533a" },
      },
      {
        t: "Monospace typeface",
        d: "A technical feel used by brands to communicate accuracy and precision.",
        who: "Precise",
        brand: "Tabula",
        head: "The spreadsheet you’ve always wanted",
        sub: "Query, analyze, and report on live data from the comfort of your spreadsheet.",
        st: {
          font: "'JetBrains Mono', monospace",
          hFs: 50,
          hW: 500,
          bg: "#e7dcfb",
          accent: "#14b886",
        },
      },
      {
        t: "Cursive typeface",
        d: "A personal feel used to connect with people on a more emotional level.",
        who: "Personal",
        brand: "When & Where",
        head: "Lina & Omar",
        sub: "We’re getting married · 06.17.2027",
        st: {
          hFont: "'Dancing Script', cursive",
          hW: 700,
          hFs: 96,
          bg: "#e3ece8",
          fg: "#c8665a",
          accent: "#e98b7e",
        },
      },
      {
        t: "Display typeface",
        d: "A creative feel used by brands to communicate playfulness and rule-breaking.",
        who: "Fun",
        brand: "Gummi",
        head: "THE OG & CULT-FAVORITE GUMMIES",
        sub: "Monday meetings. Sketchy politicians. Ads you can’t skip. Our original gummies are here to help.",
        st: {
          hFont: "'Bowlby One', sans-serif",
          hW: 400,
          hFs: 52,
          bg: "#ffe6f4",
          fg: "#2a2f7a",
          accent: "#2a2f7a",
          hLh: 1.1,
        },
      },
    ][step]!;
    return (
      <Slide tone="light" module="font" n={n}>
        <Title size="sm" lead={U.d}>
          {U.t}
        </Title>
        <Win
          url="example.app"
          className="absolute bottom-0 left-0"
          style={{ width: 1300, height: 560 }}
        >
          <Hero
            key={step}
            brand={U.brand}
            head={U.head}
            sub={U.sub}
            st={U.st}
            h={508}
            btns={["Learn more"]}
            m={{ mark: ["h"], notes: { h: U.who } }}
          />
        </Win>
      </Slide>
    );
  },
};

const family: SlideDef = {
  title: "font-family",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="font" n={n}>
      <Title size="md" lead="Sets a prioritised list of font names (typefaces) or font categories.">
        font-family
      </Title>
      <div className="relative mt-20 flex justify-center">
        <div className="code" style={{ fontSize: 70 }}>
          <span className="tk-prop">font-family</span>
          <span className="tk-pun">: </span>
          <span className="relative inline-block">
            <span className="tk-val">'Tahoma'</span>
            <span className="pin tip dn pop">first choice</span>
          </span>
          <span className="tk-pun">, </span>
          <span className="relative inline-block">
            <span className="tk-val">sans-serif</span>
            <span className="pin tip dn pop is-soft">fallback</span>
          </span>
          <span className="tk-pun">;</span>
        </div>
      </div>
      {step === 1 && (
        <div className="fade-in mt-24 grid grid-cols-2 gap-10">
          {[
            ["Tahoma", "99.9%", "91.7%"],
            ["Futura", "1.3%", "94.4%"],
          ].map(([f, w, m]) => (
            <div key={f} className="card !p-8">
              <div className="font-display text-[56px] font-extrabold">{f}</div>
              <div className="mt-4 flex gap-6">
                <Chip kind="solid">Windows {w}</Chip>
                <Chip>macOS {m}</Chip>
              </div>
            </div>
          ))}
        </div>
      )}
      <p
        className="mt-10 text-[36px] font-semibold"
        style={{ color: "color-mix(in oklab, var(--primary) 65%, white)" }}
      >
        {step === 0
          ? "If the first font is missing, the browser tries the next one."
          : "Fonts only display in your browser if they are installed on your machine."}
      </p>
    </Slide>
  ),
};

const SANS = ["Roboto", "Open Sans", "Montserrat", "Poppins", "Inter"];
const fontGuide: SlideDef = {
  title: "Font guidance",
  steps: 3,
  render: (step, n) => (
    <Slide tone={step === 0 ? "ink" : "light"} module="font" n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "To play it safe, pick a popular sans-serif font."
            : "Select one or two fonts, no more."
        }
      >
        Font guidance
      </Title>
      {step === 0 ? (
        <div className="mt-10 flex flex-col gap-3">
          {SANS.map((f) => (
            <div key={f} className="grid grid-cols-[320px_1fr] items-center gap-8">
              <span className="mono text-[30px] font-bold opacity-70">{f}</span>
              <span
                className="text-[52px]"
                style={{
                  fontFamily: `'${f}', sans-serif`,
                  color: "oklch(0.78 0.12 300)",
                  fontWeight: f === "Poppins" ? 600 : 500,
                }}
              >
                Hella sustainable big mood typewriter
              </span>
            </div>
          ))}
          <Chip kind="solid" className="mt-4 w-fit">
            Poppins · one of my favourites
          </Chip>
        </div>
      ) : (
        <Win
          url="board.app"
          className="absolute bottom-0 left-0"
          style={{ width: 1300, height: 520 }}
        >
          {step === 1 ? (
            <Hero
              brand="Board"
              head="Whiteboard together, even while apart."
              sub="Visual communication that feels second-nature."
              btns={["Create a board"]}
              st={{ font: "Inter, sans-serif", hFs: 56, hW: 700, fg: "#1c2a50", accent: "#6a5af0" }}
              h={468}
              m={{ mark: ["h"], notes: { h: "Inter" } }}
            />
          ) : (
            <Hero
              brand="Cofolio"
              align="left"
              head="Discover design interns at top tech companies."
              sub="Case studies, portfolios and open roles in one place."
              btns={["See portfolios"]}
              st={{
                font: "Inter, sans-serif",
                hFont: "Poppins, sans-serif",
                hFs: 52,
                hW: 700,
                accent: "#3f6ff0",
              }}
              h={468}
              m={{ mark: ["h", "p"], notes: { h: "Poppins", p: "Inter" } }}
            />
          )}
        </Win>
      )}
    </Slide>
  ),
};

const gfonts: SlideDef = {
  title: "Google Fonts",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module="font" n={n}>
      <Title
        size="md"
        lead="Fonts are available online and do not rely on the fonts installed on an individual user’s device."
      >
        Google Fonts
      </Title>
      <div className="mt-12 grid grid-cols-3 gap-8">
        {["Find a font you like", "Embed it with a link tag in HTML", "Add font-family in CSS"].map(
          (t, i) => (
            <div
              key={t}
              className={`card flex items-center gap-5 !p-6 ${i === step ? "is-on" : ""}`}
              style={{ opacity: i <= step ? 1 : 0.3 }}
            >
              <span className="grid h-[72px] w-[72px] place-items-center rounded-[24px_8px_24px_8px] bg-primary font-display text-[44px] font-black text-white">
                {i + 1}
              </span>
              <span className="text-[30px] font-semibold leading-tight">{t}</span>
            </div>
          ),
        )}
      </div>
      <div className="mt-10">
        {step === 0 && (
          <div className="card !p-8">
            <div className="mono text-[24px] font-bold text-primary">fonts.google.com</div>
            <div className="mt-6 grid grid-cols-4 gap-5">
              {["Roboto", "Open Sans", "Montserrat", "Poppins"].map((f) => (
                <div key={f} className="rounded-[18px] bg-white/10 p-5">
                  <div className="text-[52px] leading-none" style={{ fontFamily: `'${f}'` }}>
                    Aa
                  </div>
                  <div className="mono mt-3 text-[22px]">{f}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 1 && (
          <div className="panel dk">
            <div className="p-8">
              <Code
                size={30}
                lang="html"
                code={`<head>\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link href="https://fonts.googleapis.com/css2?family=Poppins&display=swap"\n        rel="stylesheet">\n</head>`}
              />
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="panel dk">
            <div className="p-8">
              <Code size={44} code={`body {\n  font-family: 'Poppins', sans-serif;\n}`} />
            </div>
          </div>
        )}
      </div>
    </Slide>
  ),
};

const fernlyFont: SlideDef = {
  title: "Fernly homepage: font-family",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title size="sm" lead="One typeface across the whole page.">
        Fernly homepage
      </Title>
      <Win
        url="fernly.app"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 572 }}
      >
        <FernlyHero
          m={{
            mark: ["h1", "p", "navbtns", "ctas"],
            notes: { h1: "Poppins", p: "Poppins", navbtns: "Poppins", ctas: "Poppins" },
          }}
        />
      </Win>
    </Slide>
  ),
};

export const BATCH1_TEXT_SIZE_FONT: SlideDef[] = [
  sizeSec,
  fontSize,
  balloon,
  pixels,
  sizeGuide,
  typeScale,
  fernlySizes,
  fontSec,
  typefaces,
  faceUses,
  family,
  fontGuide,
  gfonts,
  fernlyFont,
];

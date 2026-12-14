import { BookMarked, MoveVertical, Paintbrush, Palette, Ruler, CaseSensitive } from "lucide-react";
import { Chip, Code, Decl, Panel, SectionOpener, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { Mixer, PlaceCol, Swatch } from "./kit2";
import { QuillCta, QuillFeature, QuillHero } from "./mocks";
import { Ledgerly, QuillJournals } from "./mocks2";

/* ---------- RGB channels ---------- */
const CH: [number, number, number][] = [
  [0, 0, 0],
  [152, 116, 249],
  [232, 202, 9],
];
const channels: SlideDef = {
  title: "RGB channels",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module="color" n={n}>
      <Title
        size="md"
        lead="RGB values range from 0 (minimum intensity) to 255 (maximum intensity)."
      >
        Pixel
      </Title>
      <div className="mt-8 flex justify-center">
        <Mixer rgb={CH[step]!} height={500} />
      </div>
    </Slide>
  ),
};

/* ---------- hexadecimal ---------- */
const HEXD = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
const hexValues: SlideDef = {
  title: "Hexadecimal values",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="color" n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "Decimal values use a base 10 numbering system."
            : "Hexadecimal values use a base 16 numbering system."
        }
      >
        Hexadecimal values
      </Title>
      {step === 0 && (
        <div className="mt-20 grid grid-cols-[520px_1fr] items-center gap-8">
          <div>
            <Chip kind="solid">10 digits · base 10</Chip>
            <div className="mt-6 grid grid-cols-5 gap-3">
              {HEXD.slice(0, 10).map((d) => (
                <span
                  key={d}
                  className="mono grid h-[78px] place-items-center rounded-[20px_8px_20px_8px] border-2 border-border bg-white text-[40px] font-bold"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 pr-16">
            <PlaceCol digit="2" base={10} power={2} />
            <PlaceCol digit="4" base={10} power={1} />
            <PlaceCol digit="9" base={10} power={0} />
            <div className="flex flex-col items-center">
              <span className="mono text-[96px] font-black leading-none text-primary">249</span>
              <span className="mono whitespace-nowrap text-[22px] font-bold opacity-60">
                200 + 40 + 9
              </span>
            </div>
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="mt-14">
          <Chip kind="solid">16 digits · base 16</Chip>
          <div className="mt-8 grid grid-cols-8 gap-5">
            {HEXD.map((d, i) => (
              <div
                key={d}
                className="fade-in flex flex-col items-center gap-2"
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <span
                  className={`mono grid h-[110px] w-full place-items-center rounded-[28px_10px_28px_10px] text-[62px] font-extrabold ${i > 9 ? "bg-primary text-white" : "border-2 border-border bg-white"}`}
                >
                  {d}
                </span>
                <span className="mono text-[30px] font-bold opacity-70">
                  {i > 9 ? i : ""}&nbsp;
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[32px] text-muted-foreground">
            After 9 the letters <b className="text-primary">A–F</b> stand for the values 10–15.
          </p>
        </div>
      )}
      {step === 2 && (
        <div className="mt-20 flex items-center justify-center gap-10">
          <PlaceCol digit="F" base={16} power={1} />
          <PlaceCol digit="9" base={16} power={0} color="oklch(0.55 0.15 255)" />
          <div className="flex flex-col items-start gap-4">
            <span className="mono text-[96px] font-black leading-none text-primary">= 249</span>
            <span className="mono text-[28px] font-bold opacity-70">240 + 9</span>
            <Chip kind="good">More compact · commonly used in computing</Chip>
          </div>
        </div>
      )}
    </Slide>
  ),
};

/* ---------- RGB vs hex notation ---------- */
const CONV = [
  { c: "R", dec: 152, q: 9, r: 8, hex: "98", col: "#ff4d4d" },
  { c: "G", dec: 116, q: 7, r: 4, hex: "74", col: "#2fbf5b" },
  { c: "B", dec: 249, q: 15, r: 9, hex: "F9", col: "#3d8bff" },
];
const notation: SlideDef = {
  title: "RGB and hexadecimal notation",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module="color" n={n}>
      <Title
        size="md"
        lead="Color values can be represented in either RGB or hexadecimal notation."
      >
        RGB and hexadecimal notation
      </Title>
      {step === 0 ? (
        <div className="mt-20 grid grid-cols-[1fr_250px_1fr] items-center gap-6">
          <div className="card !p-8 text-center">
            <Chip>RGB</Chip>
            <div className="mono mt-6 whitespace-nowrap text-[50px] font-extrabold">
              rgb(<span style={{ color: CONV[0]!.col }}>152</span>,{" "}
              <span style={{ color: CONV[1]!.col }}>116</span>,{" "}
              <span style={{ color: CONV[2]!.col }}>249</span>)
            </div>
          </div>
          <div
            className="mx-auto h-[230px] w-[230px] rounded-[70px_24px_70px_24px] shadow-[0_40px_70px_-30px_#9874F9]"
            style={{ background: "#9874F9" }}
          />
          <div className="card !p-8 text-center">
            <Chip>Hexadecimal</Chip>
            <div className="relative mt-6 inline-block">
              <div className="mono text-[50px] font-extrabold">#9874F9</div>
              <span className="pin tip dn pop">hash</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-3 gap-8">
          {CONV.map((x, i) => (
            <div
              key={x.c}
              className="card fade-in !p-8"
              style={{ animationDelay: `${i * 0.12}s`, borderTop: `10px solid ${x.col}` }}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-[64px] font-black" style={{ color: x.col }}>
                  {x.c}
                </span>
                <span className="mono text-[64px] font-extrabold">{x.dec}</span>
              </div>
              <div className="mono mt-5 text-[28px] leading-snug opacity-80">
                {x.dec} ÷ 16 = {x.q} remainder {x.r}
              </div>
              <div className="mt-5 flex items-center gap-4">
                <span className="mono text-[26px] font-bold opacity-60">
                  {x.q === 15 ? "F" : x.q} · {x.r} →
                </span>
                <span
                  className="mono rounded-[16px_6px_16px_6px] px-5 py-1 text-[64px] font-black text-white"
                  style={{ background: x.col }}
                >
                  {x.hex}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="mt-8 text-[30px] font-semibold text-muted-foreground">
        {step === 0
          ? "This notation is used across CSS for specifying colors for text, backgrounds, borders, shadows and more."
          : "#" + CONV.map((c) => c.hex).join("") + " = rgb(152, 116, 249)"}
      </p>
    </Slide>
  ),
};

/* ---------- shades of grey ---------- */
const GREYS: [number, string, string | null][] = [
  [0, "#000000", "#000"],
  [64, "#404040", null],
  [136, "#888888", "#888"],
  [192, "#C0C0C0", null],
  [255, "#ffffff", "#fff"],
];
const greys: SlideDef = {
  title: "Shades of grey",
  steps: 3,
  render: (step, n) => (
    <Slide tone="ink" module="color" n={n}>
      <Title
        size="md"
        lead="When all three channels of RGB have the same value we get a shade of grey."
      >
        Shades of grey
      </Title>
      {step < 2 ? (
        <div className="relative mt-8">
          <div className="grid grid-cols-5 gap-5">
            {GREYS.map(([v, hex], i) => (
              <div
                key={v}
                className="fade-in flex flex-col gap-4"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div
                  className="h-[320px] rounded-[44px_14px_44px_14px] border-[3px] border-white/25"
                  style={{ background: `rgb(${v},${v},${v})` }}
                />
                <div className="mono whitespace-nowrap text-[24px] font-bold">
                  rgb(<span style={{ color: "#ff6b6b" }}>{v}</span>,{" "}
                  <span style={{ color: "#51d88a" }}>{v}</span>,{" "}
                  <span style={{ color: "#6aa8ff" }}>{v}</span>)
                </div>
                <div
                  className="mono text-[34px] font-extrabold text-primary transition-opacity"
                  style={{ opacity: step === 1 ? 1 : 0 }}
                >
                  {hex}
                </div>
              </div>
            ))}
          </div>
          {step === 1 && (
            <div className="fade-in mt-2 flex items-center gap-5">
              <Chip kind="solid">256 values</Chip>
              <span className="mono text-[28px] font-bold opacity-80">
                0 – 255 → 256 possible greys, from black to white
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-[1fr_760px] items-center gap-14">
          <div className="flex flex-col gap-4">
            {GREYS.map(([v, hex, short]) => (
              <div
                key={v}
                className="flex items-center gap-6"
                style={{ opacity: short ? 1 : 0.35 }}
              >
                <span
                  className="h-[54px] w-[54px] rounded-[16px_6px_16px_6px] border-2 border-white/30"
                  style={{ background: hex }}
                />
                <span className="mono w-[230px] text-[36px] font-bold">{hex}</span>
                <span className="mono text-[36px] font-bold text-primary">
                  {short ? `→ ${short}` : "pairs differ"}
                </span>
              </div>
            ))}
          </div>
          <div className="card !p-10">
            <Chip kind="solid">Shorthand</Chip>
            <p className="mt-5 text-[32px] font-semibold leading-snug">
              When each pair of values in a hex color are the same, we can use the shorthand.
            </p>
            <div className="mono mt-8 flex items-center gap-8 text-[72px] font-black">
              <span>
                #<span style={{ color: "#ff6b6b" }}>22</span>
                <span style={{ color: "#51d88a" }}>aa</span>
                <span style={{ color: "#6aa8ff" }}>66</span>
              </span>
              <span className="text-primary">→</span>
              <span>
                #<span style={{ color: "#ff6b6b" }}>2</span>
                <span style={{ color: "#51d88a" }}>a</span>
                <span style={{ color: "#6aa8ff" }}>6</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </Slide>
  ),
};

/* ---------- color property ---------- */
const colorProp: SlideDef = {
  title: "color",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module="color" n={n}>
      <Title size="md" lead="Specifies the color of text.">
        CSS color
      </Title>
      {step === 0 ? (
        <div className="mt-24 flex flex-col items-center gap-20">
          <Decl prop="color" value="#9874F9" size={110} />
          <div className="card w-[1100px] !p-14 text-center">
            <span className="font-display text-[84px] font-black" style={{ color: "#9874F9" }}>
              Mindful living
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-[1fr_560px] items-center gap-12">
          <div className="flex flex-col gap-5">
            {[
              ["hex", "#9874F9", "most commonly used"],
              ["rgb", "rgb(152, 116, 249)", ""],
              ["rgba", "rgba(152, 116, 249, 0.5)", "adds transparency"],
              ["hsl", "hsl(256, 92%, 72%)", ""],
            ].map(([k, v, note], i) => (
              <div
                key={k}
                className={`card fade-in flex items-center gap-6 !rounded-[40px_14px_40px_14px] !p-6 ${k === "hex" ? "is-on" : ""}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <span
                  className="h-[62px] w-[62px] shrink-0 rounded-full"
                  style={{ background: v, opacity: k === "rgba" ? 0.6 : 1 }}
                />
                <span className="mono w-[100px] text-[30px] font-extrabold text-primary">{k}</span>
                <span className="mono whitespace-nowrap text-[30px] font-bold">{v}</span>
                {note && (
                  <span className="ml-auto whitespace-nowrap text-[22px] opacity-70">{note}</span>
                )}
              </div>
            ))}
          </div>
          <div className="panel">
            <div className="p-8">
              <Code
                size={27}
                code={`p {\n  color: #9874F9;\n}\n\nh1 {\n  color: rgb(152, 116, 249);\n}`}
              />
            </div>
          </div>
        </div>
      )}
    </Slide>
  ),
};

/* ---------- palette anatomy ---------- */
const RAMP = {
  primary: ["#e3ecff", "#9bb8ff", "#2f6bff", "#1f49c4", "#0f2766"],
  secondary: ["#ece4ff", "#c2adff", "#7c4dff", "#5a30d6", "#2e1a73"],
  grey: ["#eef0f5", "#b6bccb", "#5b6372", "#343a48", "#1f2430"],
};
const ROW_H = [100, 100, 138, 100, 100];
function Column({
  name,
  ramp,
  show = true,
  note,
}: {
  name: string;
  ramp: string[];
  show?: boolean;
  note?: string | undefined;
}) {
  return (
    <div
      className="flex w-[240px] flex-col items-center transition-opacity"
      style={{ opacity: show ? 1 : 0 }}
    >
      <span className="mb-3 font-display text-[40px] font-extrabold uppercase tracking-wide opacity-70">
        {name}
      </span>
      {ramp.map((c, i) => (
        <div key={c} className="relative grid place-items-center" style={{ height: ROW_H[i] }}>
          <span
            className="block rounded-full border-2 border-black/10 shadow-[0_14px_22px_-12px_rgba(0,0,0,.5)]"
            style={{ width: i === 2 ? 130 : 92, height: i === 2 ? 130 : 92, background: c }}
          />
          {note && i === 2 && (
            <span className="pin tip pop is-ink absolute left-[96px] top-[52px] whitespace-nowrap">
              {note}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
const palette: SlideDef = {
  title: "Color palette",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module="color" n={n}>
      <Title
        size="sm"
        lead={
          step === 0
            ? "Have at least 2 colors in your color palette: a primary and a grey color."
            : "Adding a secondary color introduces variety and contrast, often making designs more appealing."
        }
      >
        Color guidance
      </Title>
      <div className="relative mt-2 flex items-start justify-center gap-16">
        <div className="mt-[62px] flex w-[240px] flex-col items-end text-[30px] font-bold text-primary">
          <span className="mono flex items-center justify-end" style={{ height: 200 }}>
            tints
          </span>
          <span className="mono flex items-center justify-end" style={{ height: 138 }}>
            color palette
          </span>
          <span className="mono flex items-center justify-end" style={{ height: 200 }}>
            shades
          </span>
        </div>
        <Column name="Primary" ramp={RAMP.primary} />
        <Column name="Secondary" ramp={RAMP.secondary} show={step === 1} />
        <Column
          name="Grey"
          ramp={RAMP.grey}
          note={step === 0 ? "a dark version of a color" : undefined}
        />
      </div>
    </Slide>
  ),
};

/* ---------- palette in a real page ---------- */
const PAGE: {
  lead: string;
  section: "hero" | "features";
  marks: string[];
  notes: Record<string, string>;
  below?: string[];
}[] = [
  {
    lead: "Primary colors are used to highlight important parts of a page, and tints and shades create contrast.",
    section: "hero",
    marks: ["cta", "rating"],
    notes: { cta: "primary", rating: "primary" },
  },
  {
    lead: "Grey, with tints and shades, is often used for fonts.",
    section: "hero",
    marks: ["head", "sub", "input"],
    notes: { head: "grey shade", sub: "grey", input: "grey tint" },
  },
  {
    lead: "Color is used in images and illustrations for consistency.",
    section: "hero",
    marks: ["device"],
    notes: { device: "primary tints & shades" },
    below: ["device"],
  },
  {
    lead: "Color is used throughout the design for components and sections.",
    section: "features",
    marks: ["icon", "bandhead"],
    notes: { icon: "primary tint", bandhead: "dark section" },
  },
  {
    lead: "Primary colors are typically used on dominant elements such as buttons, background colors and more.",
    section: "hero",
    marks: ["cta", "device", "logo"],
    notes: { cta: "primary", device: "primary", logo: "primary" },
    below: ["device"],
  },
  {
    lead: "Secondary colors are used to add variety.",
    section: "hero",
    marks: ["btn2"],
    notes: { btn2: "secondary" },
  },
  {
    lead: "Tertiary colors add further variety.",
    section: "hero",
    marks: ["badge"],
    notes: { badge: "tertiary" },
  },
];
const inPage: SlideDef = {
  title: "Color roles in a real page",
  steps: PAGE.length,
  render: (step, n) => {
    const p = PAGE[step]!;
    return (
      <Slide tone="light" module="color" n={n}>
        <Title size="sm" lead={p.lead}>
          Color guidance
        </Title>
        <Win
          url="ledgerly.example"
          className="absolute bottom-0 left-0"
          style={{ width: 1500, height: 612 }}
        >
          <Ledgerly
            key={step}
            section={p.section}
            m={{ mark: p.marks, notes: p.notes, below: p.below ?? [] }}
          />
        </Win>
      </Slide>
    );
  },
};

/* ---------- Quill palette board ---------- */
const QP = [
  ["Primary", ["Arctic", "#d0ebff"], ["Sky Blue", "#339af0"], ["Deep Sea", "#1c7ed6"]],
  [
    "Secondary",
    ["Moonlight Iris", "#e5dbff"],
    ["Lavender", "#9775fa"],
    ["Velvet Night", "#7048e8"],
  ],
  ["Tertiary", ["Dawn", "#ffe8cc"], ["Pumpkin", "#ff922b"], ["Lava", "#f76707"]],
  ["Grey", ["Pebble", "#f1f3f5"], ["Slate", "#495057"], ["Graphite", "#212529"]],
] as const;
const ROWS = ["tint", "color palette", "shade"];
const quillBoard: SlideDef = {
  title: "Quill colors",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="quill-colors" n={n}>
      <Title
        size="md"
        lead="The full Quill palette: four colors, each with a tint, a base and a shade."
      >
        Quill colors
      </Title>
      <div className="mt-8 grid grid-cols-[150px_repeat(4,1fr)] gap-x-6 gap-y-5 rounded-[44px_16px_44px_16px] bg-white p-9 text-ink">
        <span />
        {QP.map(([name]) => (
          <span
            key={name}
            className="font-display text-[30px] font-extrabold uppercase tracking-wider opacity-60"
          >
            {name}
          </span>
        ))}
        {ROWS.map((r, ri) => (
          <div key={r} className="contents">
            <span className="mono flex items-center text-[24px] font-extrabold text-primary">
              {r}
            </span>
            {QP.map(([name, ...rows], c) => {
              const [nm, hex] = rows[ri]!;
              return (
                <div
                  key={name}
                  className="fade-in"
                  style={{ animationDelay: `${(ri * 4 + c) * 0.04}s` }}
                >
                  <Swatch
                    color={hex}
                    size={84}
                    label={<span className="text-[27px]">{nm}</span>}
                    sub={<span className="!text-[22px]">{hex}</span>}
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Slide>
  ),
};

/* ---------- Quill pages ---------- */
const quillHome: SlideDef = {
  title: "Quill homepage colors",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="quill-homepage" n={n}>
      <Title size="sm" lead="Each part of the Quill homepage takes a color role from the palette.">
        Quill homepage
      </Title>
      <Win
        url="quill.app"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 572 }}
      >
        {step === 0 && (
          <QuillHero
            m={{
              mark: ["logo", "register", "span", "h1", "p", "start"],
              notes: {
                logo: "primary",
                register: "primary",
                span: "secondary",
                h1: "grey shade",
                p: "grey",
                start: "primary",
              },
            }}
          />
        )}
        {step === 1 && (
          <QuillFeature
            m={{
              mark: ["head", "sub"],
              notes: { head: "tertiary + grey shade", sub: "grey shade" },
              top: true,
            }}
          />
        )}
        {step === 2 && (
          <QuillCta
            m={{
              mark: ["ctah", "ctab", "made"],
              notes: { ctah: "primary", ctab: "secondary", made: "grey" },
            }}
          />
        )}
      </Win>
    </Slide>
  ),
};

const quillJournals: SlideDef = {
  title: "Quill journals page",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="quill-journals" n={n}>
      <Title size="sm" lead="Tints give cards and icons their soft backgrounds.">
        Quill journals page
      </Title>
      <Win
        url="quill.app/journals"
        className="absolute bottom-0 left-0"
        style={{ width: 1500, height: 612 }}
      >
        <QuillJournals
          m={{
            mark: ["title", "card", "icon"],
            notes: { title: "grey shade", card: "grey tint", icon: "blue tint" },
          }}
        />
      </Win>
    </Slide>
  ),
};

/* ---------- style guide ---------- */
const guideSec: SlideDef = {
  title: "CSS text style guide",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener
      n={n}
      module="css-text"
      parent="CSS Text"
      title="Style guide"
      selector="style-guide"
      items={["font-weight", "line-height", "letter-spacing", "font-family", "font-size", "color"]}
      icon={<BookMarked size={50} />}
    />
  ),
};

const GROUPS = [
  { Icon: Paintbrush, name: "Styling", props: ["font-weight"], color: "#f08c00" },
  {
    Icon: MoveVertical,
    name: "Spacing",
    props: ["line-height", "letter-spacing"],
    color: "#1c7ed6",
  },
  { Icon: CaseSensitive, name: "Family", props: ["font-family"], color: "#9c36b5" },
  { Icon: Palette, name: "Color", props: ["color"], color: "#2f9e44" },
  { Icon: Ruler, name: "Size", props: ["font-size"], color: "#e0393e" },
];
const textMap: SlideDef = {
  title: "Text properties recap",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="css-text" n={n}>
      <Title
        size="md"
        lead="The text properties we have used in Quill, grouped by what they control."
      >
        Text properties
      </Title>
      <div className="relative mt-10 h-[520px]">
        <svg className="absolute inset-0" width="1640" height="520" fill="none">
          <path
            className="draw"
            style={{ ["--len" as string]: 2200 }}
            d="M170 210 L495 350 L820 210 L1145 350 L1470 210"
            stroke="var(--primary)"
            strokeWidth="6"
            strokeDasharray="2 18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {GROUPS.map((g, i) => (
          <div
            key={g.name}
            className="pop absolute flex w-[300px] -translate-x-1/2 flex-col items-center gap-3 text-center"
            style={{
              left: 170 + i * 325,
              top: i % 2 === 0 ? 150 : 290,
              animationDelay: `${i * 0.12}s`,
            }}
          >
            <span
              className="grid h-[120px] w-[120px] place-items-center rounded-[40px_14px_40px_14px] text-white shadow-[0_24px_40px_-18px_rgba(0,0,0,.5)]"
              style={{ background: g.color }}
            >
              <g.Icon size={64} strokeWidth={1.8} />
            </span>
            <span className="font-display text-[44px] font-extrabold" style={{ color: g.color }}>
              {g.name}
            </span>
            {g.props.map((p) => (
              <span key={p} className="mono text-[26px] font-bold opacity-80">
                {p}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Slide>
  ),
};

type Spec = { key: string; rows: [string, string][] };
const SPECS: Spec[] = [
  {
    key: "font-weight",
    rows: [
      ["h1", "700"],
      ["everything else", "400"],
    ],
  },
  {
    key: "line-height",
    rows: [
      ["h1", "1.2"],
      ["p", "1.5"],
    ],
  },
  { key: "letter-spacing", rows: [["large headings", "-2px"]] },
  { key: "font-family", rows: [["all text", "Poppins, sans-serif"]] },
  {
    key: "font-size",
    rows: [
      ["h1", "62px"],
      ["h2", "48px"],
      ["h3", "40px"],
      ["h4", "32px"],
      ["h5", "24px"],
      ["p", "20px"],
      ["a", "16px"],
      ["small", "12px"],
    ],
  },
];
const SPEC_NOTES = [
  "Bold headings, regular text.",
  "Tight headings, roomy paragraphs.",
  "A little negative spacing tightens big headings.",
  "One typeface across the whole product.",
  "Every size comes from the type scale.",
];
function Specimen({ step }: { step: number }) {
  const pop: React.CSSProperties = { fontFamily: "Poppins, sans-serif" };
  if (step === 0)
    return (
      <div className="flex flex-col gap-8" style={pop}>
        <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.1 }}>Mindful living</div>
        <div style={{ fontSize: 30, fontWeight: 400, lineHeight: 1.4 }}>
          The ultimate bullet journal app to document, reflect and embrace your personal journey.
        </div>
      </div>
    );
  if (step === 1)
    return (
      <div className="grid grid-cols-2 gap-10" style={pop}>
        {[1, 1.2, 1.5].slice(1).map((lh) => (
          <div key={lh} className="flex flex-col gap-3">
            <span className="mono text-[28px] font-bold text-primary">line-height: {lh}</span>
            <div
              className="rounded-[20px] bg-white/60 p-5"
              style={{
                fontSize: lh === 1.2 ? 52 : 28,
                fontWeight: lh === 1.2 ? 700 : 400,
                lineHeight: lh,
                outline: "2px dashed var(--primary)",
              }}
            >
              {lh === 1.2
                ? "Mindful living for the digital world"
                : "Unlock the simplicity of online journaling and say goodbye to the hassle of pen and paper."}
            </div>
          </div>
        ))}
      </div>
    );
  if (step === 2)
    return (
      <div className="flex flex-col gap-8" style={pop}>
        <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.2, letterSpacing: "0px" }}>
          Write all your journals in a few clicks
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "-2px",
            color: "var(--primary)",
          }}
        >
          Write all your journals in a few clicks
        </div>
        <div className="mono flex gap-14 text-[26px] font-bold">
          <span>letter-spacing: 0</span>
          <span className="text-primary">letter-spacing: -2px</span>
        </div>
      </div>
    );
  if (step === 3)
    return (
      <div className="flex flex-col gap-4" style={pop}>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.1 }}>Poppins</div>
        <div style={{ fontSize: 40, fontWeight: 400 }}>Aa Bb Cc Dd Ee Ff Gg 0123456789</div>
        <Chip kind="solid" className="w-fit">
          Google Fonts · sans-serif
        </Chip>
      </div>
    );
  return (
    <div className="flex flex-col gap-1" style={pop}>
      {SPECS[4]!.rows.map(([t, px]) => (
        <div key={t} className="flex items-baseline gap-6">
          <span className="mono w-[90px] text-[24px] font-bold text-primary">{px}</span>
          <span className="mono w-[60px] text-[22px] opacity-60">{t}</span>
          <span
            style={{ fontSize: parseInt(px), fontWeight: 700, lineHeight: 1.1, color: "#7048e8" }}
          >
            Welcome to Quill
          </span>
        </div>
      ))}
    </div>
  );
}
const styleGuide: SlideDef = {
  title: "Quill style guide",
  steps: SPECS.length,
  render: (step, n) => (
    <Slide tone="light" module="quill-style-guide" n={n}>
      <Title size="sm" lead={SPEC_NOTES[step]}>
        Quill style guide
      </Title>
      <div className="mt-6 grid grid-cols-[600px_1fr] gap-10">
        <Panel title="style-guide.md" className="dk">
          <div className="flex flex-col gap-3 p-7">
            {SPECS.map((s, i) => (
              <div
                key={s.key}
                className="rounded-[18px] px-5 py-3 transition-all"
                style={{
                  opacity: i === step ? 1 : 0.35,
                  background: i === step ? "oklch(1 0 0 / .1)" : "transparent",
                  outline: i === step ? "3px solid var(--primary)" : "none",
                }}
              >
                <div className="mono text-[28px] font-bold" style={{ color: "var(--tk-prop)" }}>
                  {s.key}
                </div>
                {i === step &&
                  s.rows.length <= 2 &&
                  s.rows.map(([a, b]) => (
                    <div key={a} className="mono text-[24px]">
                      <span className="opacity-70">{a}</span> <span className="tk-pun">→</span>{" "}
                      <span style={{ color: "var(--tk-val)" }}>{b}</span>
                    </div>
                  ))}
                {i === step && s.rows.length > 2 && (
                  <div className="mono text-[22px] opacity-80">
                    h1 62 · h2 48 · h3 40 · h4 32 · h5 24 · p 20 · a 16 · small 12
                  </div>
                )}
              </div>
            ))}
          </div>
        </Panel>
        <div className="card flex items-center !p-12">
          <div key={step} className="fade-in w-full">
            <Specimen step={step} />
          </div>
        </div>
      </div>
    </Slide>
  ),
};

export const BATCH2_COLOR: SlideDef[] = [
  channels,
  hexValues,
  notation,
  greys,
  colorProp,
  palette,
  inPage,
  quillBoard,
  quillHome,
  quillJournals,
  guideSec,
  textMap,
  styleGuide,
];

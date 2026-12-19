import type { CSSProperties, ReactNode } from "react";
import { Image as ImageIcon, WrapText } from "lucide-react";
import { Cascade, Chip, Panel, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";

/* ---------- shared: original artwork drawn as inline SVG (no external files) ---------- */
const svgUri = (svg: string) => `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;

/** 400 × 300 sunrise landscape: the "photo" used in every demo. */
export const LAND = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9e6b"/><stop offset="1" stop-color="#ffe6bd"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><circle cx="292" cy="96" r="46" fill="#fff4d8"/><path d="M0 300V196l92-84 82 72 72-52 154 116v52z" fill="#c4423b"/><path d="M0 300v-58l124-72 98 70 80-42 98 62v40z" fill="#7d2630"/><path d="M0 300v-26l110-34 120 32 170-26v54z" fill="#3d1620"/></svg>`,
);

/** 64 × 64 leaf tile for the repeat demos. */
const TILE = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#fff7ee"/><path d="M32 8c14 6 20 20 12 34-4 7-12 12-12 12S20 49 20 42C12 28 18 14 32 8z" fill="#e0393e"/><path d="M32 16v34" stroke="#fff7ee" stroke-width="3" stroke-linecap="round"/></svg>`,
);

const photo = (w: number, h: number, extra: CSSProperties = {}): CSSProperties => ({
  width: w,
  height: h,
  backgroundImage: LAND,
  backgroundSize: "cover",
  backgroundPosition: "center",
  borderRadius: 18,
  ...extra,
});

const COPY =
  "Morning in the old market starts with the smell of fresh bread. Shopkeepers roll up their shutters, the first trams hum past, and the street slowly fills with voices, bicycles and steam from tea glasses. By nine the whole neighbourhood is awake.";
const COPY2 =
  "Evenings are slower. Families gather on balconies, lanterns come on one by one, and the call of the last vendor fades behind the rooftops.";

const FLOAT = "float";
const BG = "background";
const ink = "#1f2230";

/* ================================================================== FLOAT */

const floatOpener: SlideDef = {
  title: "Float",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={FLOAT}
      parent="CSS Layout"
      title="Float"
      selector="float"
      items={["float-left", "float-right", "clear", "clearfix"]}
      icon={<WrapText size={50} />}
    />
  ),
};

const floatBasic: SlideDef = {
  title: "float: left and right",
  steps: 3,
  render: (step, n) => {
    const side = step === 0 ? "none" : step === 1 ? "left" : "right";
    const code = `img {\n  float: ${side};\n}`;
    const lead = [
      "By default an image sits inline, so the text starts below it.",
      "float: left pulls the image to the left edge. The text wraps around it.",
      "float: right does the same on the right edge.",
    ][step]!;
    return (
      <Slide tone="light" module={FLOAT} n={n}>
        <Title size="md" lead={lead}>
          float: left and right
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_560px] items-start gap-12">
          <Win url="article.html" style={{ height: 560 }}>
            <div className="p-9" style={{ color: ink }}>
              <h3 className="font-display text-[38px] font-extrabold">Morning in the market</h3>
              <div className="mt-4 text-[24px] leading-[1.45]">
                <div
                  key={step}
                  className="fade-in"
                  style={{
                    ...photo(230, 170),
                    float: side as "none" | "left" | "right",
                    margin: side === "right" ? "6px 0 14px 28px" : "6px 28px 14px 0",
                    display: step === 0 ? "block" : undefined,
                    marginBottom: step === 0 ? 18 : 14,
                  }}
                />
                {COPY}
              </div>
            </div>
          </Win>
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <CodeX code={code} size={42} hl={[2]} />
              <div className="mt-6 flex gap-3">
                {(["none", "left", "right"] as const).map((v) => (
                  <Chip key={v} kind={v === side ? "solid" : "soft"}>
                    {v}
                  </Chip>
                ))}
              </div>
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

const floatCollapse: SlideDef = {
  title: "The collapsed parent",
  steps: 2,
  render: (step, n) => {
    const fixed = step === 1;
    const box = (c: string, side: "left" | "right"): CSSProperties => ({
      float: side,
      width: 250,
      height: 130,
      background: c,
      borderRadius: 14,
      color: "#fff",
      fontWeight: 800,
      fontSize: 28,
      display: "grid",
      placeItems: "center",
    });
    return (
      <Slide tone="light" module={FLOAT} n={n}>
        <Title
          size="md"
          lead={
            fixed
              ? "An element with clear: both at the end makes the parent wrap its floats again: the clearfix."
              : "Floated children leave the normal flow, so the parent collapses to zero height."
          }
        >
          The collapsed parent
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_560px] items-start gap-12">
          <div className="relative rounded-[22px] bg-white p-8 shadow-sm" style={{ height: 500 }}>
            <div
              className="relative"
              style={{ border: "4px dashed #7c4dff", borderRadius: 12, padding: 0 }}
            >
              <div style={box("#e0393e", "left")}>float: left</div>
              <div style={box("#2f6bff", "right")}>float: right</div>
              {fixed && <div style={{ clear: "both" }} />}
              <span
                className="absolute -top-5 left-4 rounded-md bg-[#7c4dff] px-3 py-0.5 font-mono text-[20px] font-bold text-white"
                style={{ zIndex: 2 }}
              >
                .row
              </span>
            </div>
            <div
              className="mt-4 rounded-xl px-6 py-4 font-mono text-[24px] font-bold"
              style={{ background: "#ffe8cc", color: "#7a3d00" }}
            >
              next element
            </div>
            {!fixed && (
              <div
                className="fade-in font-mono text-[24px] font-bold text-primary"
                style={{ clear: "both", paddingTop: 24 }}
              >
                ✗ .row is 0px tall: the floats spill out
              </div>
            )}
            {fixed && (
              <div
                className="fade-in font-mono text-[24px] font-bold text-[#2f9e44]"
                style={{ clear: "both", paddingTop: 24 }}
              >
                ✓ .row now wraps both floats
              </div>
            )}
          </div>
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <CodeX
                size={34}
                code={
                  fixed
                    ? `.row::after {\n  content: "";\n  display: block;\n  clear: both;\n}`
                    : `.row {\n  border: 4px dashed;\n}\n\n.left  { float: left; }\n.right { float: right; }`
                }
                hl={fixed ? [1, 2, 3, 4] : [5, 6]}
              />
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

const floatClear: SlideDef = {
  title: "clear",
  steps: 2,
  render: (step, n) => {
    const cleared = step === 1;
    return (
      <Slide tone="light" module={FLOAT} n={n}>
        <Title
          size="md"
          lead={
            cleared
              ? "clear: both moves the paragraph below every float above it."
              : "Without clear, the next paragraph keeps wrapping beside the image."
          }
        >
          clear
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_560px] items-start gap-12">
          <Win url="article.html" style={{ height: 540 }}>
            <div className="p-9 text-[26px] leading-[1.45]" style={{ color: ink }}>
              <div style={photo(230, 170, { float: "left", margin: "4px 26px 10px 0" })} />
              <p>{COPY}</p>
              <p
                key={step}
                className={`mt-5 rounded-xl px-5 py-3 ${cleared ? "fade-in" : ""}`}
                style={{
                  clear: cleared ? "both" : "none",
                  background: "#fde8e8",
                }}
              >
                {COPY2}
              </p>
            </div>
          </Win>
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <CodeX
                size={38}
                code={`.evening {\n  clear: ${cleared ? "both" : "none"};\n}`}
                hl={[2]}
              />
              <div className="mt-6 flex gap-3">
                {["none", "left", "right", "both"].map((v) => (
                  <Chip key={v} kind={v === (cleared ? "both" : "none") ? "solid" : "soft"}>
                    {v}
                  </Chip>
                ))}
              </div>
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

const floatGuide: SlideDef = {
  title: "Float guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={FLOAT} n={n}>
      <Title
        size="md"
        lead="Float was made for wrapping text around media. Use Flexbox or Grid for page layout."
      >
        Float guidance
      </Title>
      <div className="rise mt-10 grid grid-cols-2 gap-14">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Chip kind="good">good use</Chip>
            <span className="font-mono text-[26px] font-bold">image in an article</span>
          </div>
          <div className="rounded-[22px] bg-white p-8 text-[25px] leading-[1.45] shadow-sm">
            <div
              style={photo(210, 210, {
                float: "left",
                margin: "4px 24px 8px 0",
                borderRadius: "50%",
              })}
            />
            <b className="font-display text-[34px]">Rooftop evenings</b>
            <div className="mt-2">{COPY2} The sky turns copper, then violet.</div>
            <div style={{ clear: "both" }} />
          </div>
        </div>
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Chip>use Flexbox / Grid</Chip>
            <span className="font-mono text-[26px] font-bold">rows of components</span>
          </div>
          <div className="rounded-[22px] bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between rounded-xl bg-[#1f2230] px-6 py-4 text-white">
              <b className="font-display text-[28px]">Oasis</b>
              <span className="flex gap-6 text-[22px] opacity-80">
                <span>Stays</span>
                <span>Trips</span>
                <span>Help</span>
              </span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={photo(0, 120, { width: "auto", backgroundPosition: `${i * 50}% 50%` })}
                />
              ))}
            </div>
            <p className="mono mt-6 text-[24px] font-bold text-muted-foreground">
              display: flex; · display: grid;
            </p>
          </div>
        </div>
      </div>
    </Slide>
  ),
};

/* ================================================================ BACKGROUND */

const bgOpener: SlideDef = {
  title: "Background images",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={BG}
      parent="CSS Background"
      title="Background images"
      selector="background"
      items={["image", "repeat", "position", "size"]}
      icon={<ImageIcon size={50} />}
    />
  ),
};

function Stage({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="relative">
      {label && (
        <div className="mb-3 font-mono text-[22px] font-bold text-muted-foreground">{label}</div>
      )}
      {children}
    </div>
  );
}

const bgImage: SlideDef = {
  title: "background-image",
  steps: 3,
  render: (step, n) => {
    const codes = [
      `.banner {\n  background-image: url("sunrise.svg");\n}`,
      `.banner {\n  background-color: #7d2630;\n  background-image: url("sunrise.svg");\n}`,
      `.banner {\n  background-image:\n    linear-gradient(#0000, #1f2230),\n    url("sunrise.svg");\n}`,
    ];
    const leads = [
      "background-image paints a picture behind an element's content.",
      "A background-color works as the fallback while the image loads, or shows through.",
      "A gradient is also an image. Stack it above a photo to make text readable.",
    ];
    const bgs = [LAND, LAND, `linear-gradient(transparent 20%, #1f2230), ${LAND}`];
    return (
      <Slide tone="light" module={BG} n={n}>
        <Title size="md" lead={leads[step]!}>
          background-image
        </Title>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)_700px] items-start gap-12">
          <Stage label=".banner">
            <div
              key={step}
              className="fade-in relative"
              style={{
                height: 470,
                borderRadius: 22,
                backgroundColor: step === 1 ? "#7d2630" : "#e9e5df",
                backgroundImage: bgs[step]!,
                backgroundSize: step === 1 ? "60% auto" : "cover",
                backgroundPosition: step === 1 ? "left center" : "center",
                backgroundRepeat: "no-repeat",
                boxShadow: "0 30px 60px -36px rgba(0,0,0,.45)",
              }}
            >
              {step >= 1 && (
                <div className="absolute bottom-8 left-9 font-display text-[52px] font-extrabold text-white">
                  Sunrise over the dunes
                </div>
              )}
            </div>
          </Stage>
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <CodeX
                size={27}
                code={codes[step]!}
                hl={step === 2 ? [2, 3, 4] : step === 1 ? [2, 3] : [2]}
              />
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

const repeatModes = ["repeat", "repeat-x", "repeat-y", "no-repeat"] as const;
const repeatNote: Record<(typeof repeatModes)[number], string> = {
  repeat: "The default: the image tiles in both directions.",
  "repeat-x": "Tiles horizontally only.",
  "repeat-y": "Tiles vertically only.",
  "no-repeat": "The image is drawn once.",
};

const bgRepeat: SlideDef = {
  title: "background-repeat",
  steps: 4,
  render: (step, n) => {
    const mode = repeatModes[step]!;
    const drift =
      mode === "repeat"
        ? "loop-drift-xy"
        : mode === "repeat-x"
          ? "loop-drift-x"
          : mode === "repeat-y"
            ? "loop-drift-y"
            : "";
    return (
      <Slide tone="light" module={BG} n={n}>
        <Title size="md" lead={repeatNote[mode]}>
          background-repeat
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_700px] items-start gap-12">
          <Stage label={`background-repeat: ${mode}`}>
            <div
              className={drift}
              style={{
                height: 470,
                borderRadius: 22,
                backgroundImage: TILE,
                backgroundRepeat: mode,
                backgroundSize: "64px 64px",
                backgroundColor: "#fff7ee",
                boxShadow: "inset 0 0 0 3px #f1d9c8",
              }}
            />
          </Stage>
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <CodeX
                size={28}
                code={`.pattern {\n  background-image: url("leaf.svg");\n  background-repeat: ${mode};\n}`}
                hl={[3]}
              />
              <div className="mt-6 flex flex-wrap gap-3">
                {repeatModes.map((m) => (
                  <Chip key={m} kind={m === mode ? "solid" : "soft"}>
                    {m}
                  </Chip>
                ))}
              </div>
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

const posValues = ["0% 0%", "50% 50%", "100% 100%", "40px 20px"] as const;
const posCode = ["left top", "center", "right bottom", "40px 20px"] as const;
const posNote = [
  "The default position is the top-left corner.",
  "center places the image in the middle of both axes.",
  "right bottom pushes it into the opposite corner.",
  "Two lengths give an exact offset from the top-left: x first, then y.",
];

const bgPosition: SlideDef = {
  title: "background-position",
  steps: 4,
  render: (step, n) => {
    const from = posValues[Math.max(0, step - 1)]!;
    const to = posValues[step]!;
    return (
      <Slide tone="light" module={BG} n={n}>
        <Title size="md" lead={posNote[step]!}>
          background-position
        </Title>
        <div className="mt-8 grid grid-cols-[1fr_700px] items-start gap-12">
          <Stage label={`background-position: ${posCode[step]}`}>
            <div
              key={step}
              className="anim-bgpos relative"
              style={
                {
                  "--from": from,
                  "--to": to,
                  height: 470,
                  borderRadius: 22,
                  backgroundColor: "#fff7ee",
                  backgroundImage: LAND,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "240px 180px",
                  backgroundPosition: to,
                  boxShadow: "inset 0 0 0 3px #f1d9c8",
                } as CSSProperties
              }
            />
          </Stage>
          <Panel title="style.css" className="dk">
            <div className="p-8">
              <CodeX
                size={27}
                code={`.photo {\n  background-image: url("sunrise.svg");\n  background-repeat: no-repeat;\n  background-position: ${posCode[step]};\n}`}
                hl={[4]}
              />
              <div className="mt-6 grid w-[260px] grid-cols-3 gap-2">
                {["lt", "ct", "rt", "lc", "cc", "rc", "lb", "cb", "rb"].map((k) => {
                  const on =
                    (step === 0 && k === "lt") ||
                    (step === 1 && k === "cc") ||
                    (step === 2 && k === "rb");
                  return (
                    <span
                      key={k}
                      className="grid h-[56px] place-items-center rounded-lg border-2 font-mono text-[18px] font-bold"
                      style={{
                        background: on ? "var(--primary)" : "transparent",
                        borderColor: on ? "var(--primary)" : "oklch(1 0 0 / 0.25)",
                        color: on ? "#fff" : "oklch(1 0 0 / 0.5)",
                      }}
                    >
                      {k}
                    </span>
                  );
                })}
              </div>
            </div>
          </Panel>
        </div>
      </Slide>
    );
  },
};

const sizeValues = ["auto", "cover", "contain", "60% auto"] as const;
const sizeNote = [
  "auto keeps the image's own size. A small picture leaves empty space.",
  "cover scales the image until it fills the box. Edges may be cropped.",
  "contain scales the image until all of it fits. Bars may appear.",
  "A percentage or length sets the width directly; auto keeps the proportions.",
];
const sizeFrom = ["400px 300px", "400px 300px", "auto 520px", "auto 400px"] as const;
const sizeTo = ["400px 300px", "auto 520px", "auto 400px", "60% auto"] as const;

const bgSize: SlideDef = {
  title: "background-size",
  steps: 4,
  render: (step, n) => (
    <Slide tone="light" module={BG} n={n}>
      <Title size="md" lead={sizeNote[step]!}>
        background-size
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_700px] items-start gap-12">
        <Stage label={`background-size: ${sizeValues[step]}`}>
          <div
            key={step}
            className="anim-bgsize"
            style={
              {
                "--from": sizeFrom[step],
                "--to": sizeTo[step],
                height: 470,
                borderRadius: 22,
                backgroundColor: "#2b2d42",
                backgroundImage: LAND,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundSize: sizeValues[step],
                boxShadow: "inset 0 0 0 3px #f1d9c8",
              } as CSSProperties
            }
          />
        </Stage>
        <Panel title="style.css" className="dk">
          <div className="p-8">
            <CodeX
              size={27}
              code={`.photo {\n  background-image: url("sunrise.svg");\n  background-repeat: no-repeat;\n  background-size: ${sizeValues[step]};\n}`}
              hl={[4]}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              {["auto", "cover", "contain", "60%"].map((m, i) => (
                <Chip key={m} kind={i === step ? "solid" : "soft"}>
                  {m}
                </Chip>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

const bgHero: SlideDef = {
  title: "Putting it together",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={BG} n={n}>
      <Title
        size="md"
        lead={
          step === 0
            ? "A hero section starts as a plain coloured block."
            : "The shorthand sets image, position, size and repeat in one declaration."
        }
      >
        Putting it together
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_700px] items-start gap-12">
        <Win url="oasis.example/stays" style={{ height: 540 }}>
          <div
            key={step}
            className="fade-in relative h-full"
            style={{
              background:
                step === 0
                  ? "#2b2d42"
                  : `linear-gradient(90deg, rgba(31,34,48,.75), transparent 70%), ${LAND} center / cover no-repeat`,
            }}
          >
            <div className="absolute left-12 top-1/2 -translate-y-1/2 text-white">
              <div className="font-mono text-[22px] font-bold tracking-widest opacity-80">
                OASIS STAYS
              </div>
              <div className="mt-3 font-display text-[64px] font-extrabold leading-[1.05]">
                Wake up
                <br />
                to the desert sun
              </div>
              <div className="mt-6 inline-block rounded-full bg-primary px-8 py-3 text-[24px] font-bold">
                Book a stay
              </div>
            </div>
          </div>
        </Win>
        <Panel title="style.css" className="dk">
          <div className="p-8">
            <CodeX
              size={27}
              code={
                step === 0
                  ? `.hero {\n  background-color: #2b2d42;\n}`
                  : `.hero {\n  background:\n    url("sunrise.svg")\n    center / cover\n    no-repeat;\n}`
              }
              hl={step === 0 ? [2] : [2, 3, 4, 5]}
            />
            {step === 1 && (
              <div className="fade-in mt-6 flex flex-wrap gap-3">
                <Chip>image</Chip>
                <Chip>position / size</Chip>
                <Chip>repeat</Chip>
              </div>
            )}
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

/* ================================================================== CLOSING */

const thanks: SlideDef = {
  title: "Thank you",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="thank-you" n={n} bare>
      <div className="absolute left-[150px] top-[210px] z-10">
        <div className="kick opacity-80">CSS Course · ITI Menoufia</div>
        <div className="slide-title-xl mt-6" style={{ fontSize: 210, lineHeight: 0.92 }}>
          Thank
          <br />
          you
        </div>
        <div className="mt-10">
          <Cascade />
        </div>
        <p className="mt-8 w-[760px] text-[38px] font-semibold leading-snug opacity-90">
          You now speak the language of the web’s visual layer. Keep building, keep experimenting.
        </p>
      </div>
      <div className="absolute right-[130px] top-[190px] z-10 w-[700px]">
        <Panel title="next-steps.css" className="dk">
          <div className="p-9">
            <CodeX
              size={34}
              code={`.you {\n  practice: daily;\n  questions: welcome;\n  next: layout;\n}`}
            />
          </div>
        </Panel>
        <div className="mt-10 flex flex-wrap gap-3">
          {[
            "Cascade",
            "Selectors",
            "Specificity",
            "Typography",
            "Colors",
            "Box model",
            "Display",
            "Float",
            "Backgrounds",
          ].map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      </div>
    </Slide>
  ),
};

export const LEC_FLOAT: SlideDef[] = [
  floatOpener,
  floatBasic,
  floatCollapse,
  floatClear,
  floatGuide,
];
export const LEC_BG: SlideDef[] = [bgOpener, bgImage, bgRepeat, bgPosition, bgSize, bgHero];
export const LEC_END: SlideDef[] = [thanks];

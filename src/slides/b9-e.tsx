import { Gauge } from "lucide-react";
import type { ReactNode } from "react";
import type { SlideDef } from "./kit";
import { Laptop, Monitor, Phone, Tablet } from "./b9-d";
import { Arrow, Browser, Btn, Dbl, FX, Lab } from "./kit5";
import { opener6, RESP, S6 as S, Skel } from "./kit6";

/* ---------- 68. Breakpoints opener ---------- */
const bpOpener = opener6(
  RESP,
  "Responsive design",
  "Breakpoints",
  "breakpoints",
  ["what-are-breakpoints", "selecting-breakpoints"],
  <Gauge size={50} />,
);

/* ---------- 69. What are breakpoints ---------- */
function Hero({ narrow }: { narrow: boolean }) {
  return (
    <div className="p-5" style={{ fontFamily: "inherit" }}>
      <div className="flex items-center justify-between">
        <span className="text-[18px] font-bold" style={{ color: "#4c6ef5" }}>
          Stackly
        </span>
        <Btn>Try free</Btn>
      </div>
      <div className={narrow ? "mt-6" : "mt-8 flex items-center gap-6"}>
        <div style={narrow ? {} : { width: "52%" }}>
          <div
            className="font-bold leading-tight"
            style={{
              fontSize: narrow ? 26 : 32,
              ...(narrow ? { outline: `4px solid ${FX.red}`, padding: 6 } : {}),
            }}
          >
            Automate your processes on top of spreadsheets
          </div>
          <Skel w="90%" h={8} style={{ marginTop: 12 }} />
          <Skel w="70%" h={8} style={{ marginTop: 6 }} />
          <div className="mt-4 flex gap-2">
            <Btn>Add-on</Btn>
            <Btn kind="outline">Watch demo</Btn>
          </div>
        </div>
        <div
          style={{
            background: "#dbe4ff",
            borderRadius: 10,
            ...(narrow ? { height: 130, marginTop: 16 } : { flex: 1, height: 190 }),
          }}
        />
      </div>
    </div>
  );
}
const whatBp: SlideDef = {
  title: "What are breakpoints?",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      z={1.1}
      module={RESP}
      title="What are breakpoints?"
      lead="A specific screen width where a webpage's layout changes."
    >
      <div className="relative flex justify-center gap-16" style={{ height: 520, paddingTop: 60 }}>
        <Lab x={760} y={-4} c={FX.red} size={22}>
          break point
        </Lab>
        <div className="relative">
          <Dbl x={0} y={-24} len={620} c={FX.purple} />
          <Lab x={270} y={-62} c={FX.purple} size={22}>
            981px
          </Lab>
          <Browser url="stackly.example" w={620} h={470}>
            <Hero narrow={false} />
          </Browser>
        </div>
        <div className="relative">
          <Dbl x={0} y={-24} len={620} c={FX.purple} />
          <Lab x={270} y={-62} c={FX.purple} size={22}>
            980px
          </Lab>
          <Browser url="stackly.example" w={620} h={470}>
            <Hero narrow />
          </Browser>
        </div>
      </div>
    </S>
  ),
};

/* ---------- 70. too many devices ---------- */
const tooMany: SlideDef = {
  title: "Selecting breakpoints (too many devices)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Selecting breakpoints"
      lead="Selecting breakpoints for specific devices is impractical as there are too many to cater for."
    >
      <div className="relative" style={{ height: 520 }}>
        <div className="absolute flex items-end gap-14" style={{ left: 260, top: 40 }}>
          {[
            ["mobile", <Phone key="p" w={60} h={110} />],
            ["tablet", <Tablet key="t" w={120} h={160} />],
            ["laptop", <Laptop key="l" w={260} h={150} />],
            ["desktop", <Monitor key="m" w={420} h={260} />],
          ].map(([t, el]) => (
            <div key={t as string} className="flex flex-col items-center gap-4">
              {el as ReactNode}
              <span className="mono text-[24px] font-bold" style={{ color: FX.purple }}>
                {(t as string).toUpperCase()}
              </span>
            </div>
          ))}
        </div>
        <Arrow x={200} y={440} len={1180} dir="r" c={FX.red} />
        <Arrow x={1380} y={440} len={1180} dir="l" c={FX.red} />
        <Lab x={480} y={470} c={FX.red} size={26}>
          hundreds of different screen widths
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 71. device ranges timeline ---------- */
const X = (px: number) => 70 + px * 0.5;
const DEV: [number, string, ReactNode, string?][] = [
  [375, "iPhone X", <Phone key="a" w={30} h={56} />],
  [667, "iPhone 8", <Phone key="b" w={56} h={30} style={{}} />],
  [834, "11-inch iPad Pro", <Tablet key="c" w={44} h={66} />],
  [1200, "Dell XPS 13", <Laptop key="d" w={84} h={52} />],
  [1512, "Macbook Pro 14-inch", <Laptop key="e" w={90} h={56} />],
  [2560, "iMac 27-inch", <Monitor key="f" w={100} h={62} />],
];
const BPS = [576, 768, 1024, 1280, 1536];
const CATS: [number, number, string, string][] = [
  [0, 576, "XS", "phone portrait"],
  [576, 768, "SM", "phone landscape"],
  [768, 1024, "MD", "tablets"],
  [1024, 1280, "LG", "small laptops"],
  [1280, 1536, "XL", "large laptops"],
  [1536, 2560, "2XL", "large screens"],
];
const ranges: SlideDef = {
  title: "Selecting breakpoints (ranges)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      z={1.1}
      module={RESP}
      title="Selecting breakpoints"
      lead="Knowing the ranges of common device screen sizes is helpful in thinking about breakpoints."
    >
      <div className="relative" style={{ height: 600, marginLeft: 60 }}>
        <Lab x={1060} y={-70} c={FX.red} size={22}>
          ← no universal standard
        </Lab>
        {DEV.map(([px, name, el]) => (
          <div
            key={px}
            className="absolute flex flex-col items-center"
            style={{
              left: X(px) - 90,
              width: 180,
              top: 40,
              height: 150,
              justifyContent: "flex-end",
            }}
          >
            <span
              className="mono mb-2 text-center text-[17px] font-bold leading-tight"
              style={{ color: FX.purple }}
            >
              {name}
            </span>
            {el}
          </div>
        ))}
        <i
          className="absolute"
          style={{ left: 40, top: 230, width: 800, borderTop: `3px solid ${FX.purple}` }}
        />
        <i
          className="absolute"
          style={{ left: 40, top: 230, width: 1400, borderTop: `3px solid ${FX.purple}` }}
        />
        {[...DEV.map((d) => d[0]), 1366].map((px) => (
          <i
            key={px}
            className="absolute"
            style={{
              left: X(px),
              top: 218,
              height: 26,
              borderLeft: `3px solid ${px === 1366 ? FX.green : FX.purple}`,
            }}
          />
        ))}
        {[...DEV.map((d) => d[0]), 1366].map((px) => (
          <Lab
            key={px}
            x={X(px) - 30}
            y={px === 1366 ? 258 : 252}
            c={px === 1366 ? FX.green : FX.purple}
            size={19}
          >
            {px}px
          </Lab>
        ))}
        <Lab x={X(1366) - 20} y={282} c={FX.green} size={15} w={90}>
          12.9-inch iPad Pro
        </Lab>
        {BPS.map((px) => (
          <div key={px}>
            <i
              className="absolute"
              style={{ left: X(px), top: 60, height: 310, borderLeft: `4px dashed ${FX.purple}` }}
            />
            <Lab x={X(px) - 26} y={330} c={FX.purple} size={19}>
              {px}px
            </Lab>
          </div>
        ))}
        {CATS.map(([a, b, k, t]) => (
          <div key={k}>
            <Dbl x={X(a) + 6} y={420} len={X(b) - X(a) - 12} c={FX.red} />
            <Lab x={X(a)} y={436} c={FX.orange} size={22} w={X(b) - X(a)} align="center">
              {k}
            </Lab>
            <Lab x={X(a)} y={466} c={FX.red} size={15} w={X(b) - X(a)} align="center">
              {t.toUpperCase()}
            </Lab>
          </div>
        ))}
      </div>
    </S>
  ),
};

/* ---------- 72 / 73. design-led breakpoints ---------- */
const BP5 = [600, 800, 1100, 1300, 1600];
const bx = (i: number) => 120 + i * 270;
const designLed: SlideDef = {
  title: "Selecting breakpoints (design-led)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Selecting breakpoints"
      lead="Ultimately, selecting breakpoints should be design-led & determined by observing where the layout naturally 'breaks'."
    >
      <div className="relative" style={{ height: 420 }}>
        <Arrow x={40} y={200} len={1380} c={FX.purple} />
        <Arrow x={1420} y={200} len={1380} dir="l" c={FX.purple} />
        {BP5.map((px, i) => (
          <div key={px}>
            <i
              className="absolute"
              style={{ left: bx(i), top: 80, height: 260, borderLeft: `4px dashed ${FX.purple}` }}
            />
            <Lab x={bx(i) - 30} y={360} c={FX.orange} size={26}>
              {px}px
            </Lab>
          </div>
        ))}
      </div>
    </S>
  ),
};
const maxWidth: SlideDef = {
  title: "Selecting breakpoints (max-width)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Selecting breakpoints"
      lead="When using max-width in media queries, there's no need to set a maximum range because styles will be applied automatically."
    >
      <div className="relative" style={{ height: 520 }}>
        {BP5.map((px, i) => (
          <div key={px}>
            <Lab x={0} y={40 + i * 50 - 12} c={FX.blue} size={20}>
              {`max-width: ${px}px;`}
            </Lab>
            <Arrow x={230} y={40 + i * 50} len={bx(i) - 230} c={FX.red} />
            <i
              className="absolute"
              style={{ left: bx(i), top: 10, height: 380, borderLeft: `4px dashed ${FX.purple}` }}
            />
            <Lab x={bx(i) - 30} y={400} c={FX.orange} size={24}>
              {px}px
            </Lab>
          </div>
        ))}
        <Arrow x={bx(4)} y={40 + 4 * 50} len={140} c={FX.green} />
        <Lab x={bx(3) + 40} y={40 + 4 * 50 + 40} c={FX.green} size={20} w={320}>
          styles not inside any media query applied automatically
        </Lab>
        <Arrow x={40} y={440} len={1300} c={FX.purple} />
      </div>
    </S>
  ),
};

/* ---------- 74-75. pixels ---------- */
const pxOpener = opener6(
  RESP,
  "Responsive design",
  "CSS & physical pixels",
  "css-physical-pixels",
  ["what-is-a-pixel", "physical-pixels", "css-pixels", "devtools-vs-devices"],
  <Gauge size={50} />,
);
const whatPixel: SlideDef = {
  title: "What is a pixel?",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="What is a pixel?"
      lead="A single point of light on a digital display."
    >
      <div className="relative flex justify-center" style={{ height: 500, paddingTop: 20 }}>
        <div
          className="relative"
          style={{ width: 640, height: 400, border: `4px solid ${FX.gray}`, background: "#2b2b30" }}
        >
          <i
            className="absolute"
            style={{ left: 110, top: 100, width: 22, height: 22, background: FX.red }}
          />
          <Lab x={80} y={60} c={FX.red} size={22}>
            pixel ↓
          </Lab>
        </div>
      </div>
    </S>
  ),
};

/* ---------- 76-79. physical vs CSS pixels ---------- */
type Mode = "phys" | "text10" | "css" | "css2";
function Screen({
  name,
  ppi,
  wpx,
  hpx,
  diag,
  inch,
  mode,
  dpx,
  phys,
}: {
  name: string;
  ppi: number;
  wpx: string;
  hpx: string;
  diag: string;
  inch: string;
  mode: Mode;
  dpx: number;
  phys?: string;
}) {
  const text = mode !== "phys";
  const fs = mode === "text10" ? (ppi > 200 ? 11 : 20) : 16;
  return (
    <div className="relative" style={{ width: 620, height: 420 }}>
      <div className="text-center text-[30px] font-bold" style={{ color: FX.purple }}>
        {name}
        {mode === "phys" ? ` · ${ppi} PPI` : ""}
      </div>
      <Dbl x={60} y={86} len={500} c={FX.green} />
      <Lab x={250} y={64} c={FX.green} size={18}>
        {wpx} pixels
      </Lab>
      <Dbl x={26} y={110} len={250} vertical c={FX.green} />
      <Lab x={-10} y={218} c={FX.green} size={18} w={60} align="center">
        {hpx} pixels
      </Lab>
      <div
        className="absolute"
        style={{
          left: 60,
          top: 110,
          width: 500,
          height: 250,
          border: `4px solid ${FX.gray}`,
          background: "#2b2b30",
        }}
      >
        {mode === "phys" && (
          <>
            <i
              className="absolute"
              style={{
                left: 20,
                bottom: 20,
                width: 500 - 40,
                height: 0,
                borderTop: `3px solid ${FX.purple}`,
                transform: "rotate(-26deg)",
                transformOrigin: "0 100%",
              }}
            />
            <Lab x={150} y={80} c={FX.purple} size={18}>
              {diag}
            </Lab>
            <i
              className="absolute"
              style={{ right: 60, bottom: 40, width: dpx, height: dpx, background: FX.red }}
            />
            <Lab x={330} y={200} c={FX.red} size={18}>
              {phys}
            </Lab>
          </>
        )}
        {text && (
          <>
            <span
              className="absolute"
              style={{ left: 24, top: 18, fontSize: fs, color: "#f1f3f5" }}
            >
              Welcome Aboard
            </span>
            {mode === "text10" && (
              <Lab x={24} y={70} c={FX.red} size={18}>
                {inch}
              </Lab>
            )}
            {mode === "css2" && (
              <>
                <Lab x={24} y={70} c={FX.red} size={18}>
                  0.104 inch
                </Lab>
                <Lab x={24} y={160} c={FX.gray} size={18}>
                  {phys}
                </Lab>
              </>
            )}
          </>
        )}
      </div>
      {mode === "text10" && (
        <Lab x={170} y={380} c={FX.green} size={18}>
          font-size: 10px;
        </Lab>
      )}
    </div>
  );
}
const physSlide = (mode: Mode, lead: string, title: string, extra?: ReactNode): SlideDef => ({
  title: `${title} (${mode})`,
  steps: 1,
  render: (_s, n) => (
    <S n={n} z={1.05} module={RESP} title={title} lead={lead}>
      <div className="relative flex justify-center gap-16" style={{ height: 520, paddingLeft: 60 }}>
        <Screen
          name="MacBook Pro 16 inch"
          ppi={254}
          wpx="3456"
          hpx="2234"
          diag="16.2 inch"
          inch="10px = 0.038 inch"
          mode={mode}
          dpx={8}
          phys={mode === "phys" ? "1px = 0.0038 inch" : mode === "css2" ? "27 physical pixels" : ""}
        />
        <Screen
          name="Dell Inspiron 15.6 inch"
          ppi={141}
          wpx="1920"
          hpx="1200"
          diag="15.5 inch"
          inch="10px = 0.071 inch"
          mode={mode}
          dpx={16}
          phys={mode === "phys" ? "1px = 0.0071 inch" : mode === "css2" ? "14 physical pixels" : ""}
        />
        {extra}
      </div>
    </S>
  ),
});
const physical1 = physSlide(
  "phys",
  "A pixel does not have a fixed length and varies between screens.",
  "Physical pixels",
  <>
    <Lab x={120} y={440} c={FX.red} size={22}>
      ↑ roughly half number of pixels
    </Lab>
    <Lab x={760} y={440} c={FX.red} size={22}>
      ↑ similar physical size
    </Lab>
  </>,
);
const physical2 = physSlide(
  "text10",
  "A pixel does not have a fixed length and varies between screens.",
  "Physical pixels",
  <Lab x={560} y={440} c={FX.red} size={24}>
    inconsistent sizing
  </Lab>,
);
const css1 = physSlide("css", "A CSS pixel has a length of 1/96 inch (0.0104 inch).", "CSS pixels");
const css2 = physSlide(
  "css2",
  "A CSS pixel has a length of 1/96 inch (0.0104 inch).",
  "CSS pixels",
  <Lab x={560} y={440} c={FX.green} size={22}>
    browsers will scale
  </Lab>,
);

/* ---------- 80-82. Dev tools vs devices ---------- */
function PhoneCol({
  label,
  sub,
  w,
  h,
  dot,
  dotSize,
  dim,
  size = [70, 150],
  note,
}: {
  label: string;
  sub?: string;
  w: string;
  h: string;
  dot: boolean;
  dotSize: number;
  dim?: ReactNode;
  size?: [number, number];
  note?: string;
}) {
  return (
    <div className="relative flex flex-col items-center">
      <div className="text-[30px] font-bold" style={{ color: FX.purple }}>
        {label}
      </div>
      {sub && (
        <div className="mono text-[20px] font-bold" style={{ color: FX.gray }}>
          {sub}
        </div>
      )}
      <div className="relative mt-3 flex items-center gap-4">
        <Phone w={size[0]} h={size[1]} dot={dot} dotSize={dotSize} />
        <span className="mono text-[20px] font-bold" style={{ color: FX.red }}>
          {h}
        </span>
      </div>
      <div className="mono mt-2 text-[20px] font-bold" style={{ color: FX.red }}>
        {w}
      </div>
      {note && (
        <div className="mono mt-1 text-center text-[18px] font-bold" style={{ color: FX.red }}>
          {note}
        </div>
      )}
      {dim}
    </div>
  );
}
const Mid = ({ children }: { children: ReactNode }) => (
  <div
    className="mono flex flex-col items-center justify-center gap-3 text-center font-bold"
    style={{ width: 300, color: FX.green }}
  >
    {children}
  </div>
);
const devVs1: SlideDef = {
  title: "Pixels in dev tools vs. devices (values)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Pixels in dev tools vs. devices"
      lead="Pixel values in dev tools are not the same as device pixel values."
    >
      <div className="relative flex items-center justify-center gap-10" style={{ height: 540 }}>
        <PhoneCol
          label="DEV TOOLS"
          sub="CSS PIXEL"
          w="412px"
          h="915px"
          dot
          dotSize={18}
          size={[90, 190]}
          note="always 1/96 (0.0104) inch"
        />
        <Mid>
          <span style={{ fontSize: 40 }}>pixel?</span>
        </Mid>
        <PhoneCol
          label="DEVICE"
          sub="PHYSICAL PIXEL"
          w="1080px"
          h="2400px"
          dot
          dotSize={4}
          size={[200, 380]}
          note="physical pixel is 0.0024 inch"
        />
      </div>
    </S>
  ),
};
const devVs2: SlideDef = {
  title: "Pixels in dev tools vs. devices (scaled)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Pixels in dev tools vs. devices"
      lead="CSS pixels are scaled depending on screen resolutions."
    >
      <div className="relative flex items-center justify-center gap-10" style={{ height: 540 }}>
        <PhoneCol
          label="DEV TOOLS"
          sub="CSS PIXEL"
          w="412px"
          h="915px"
          dot
          dotSize={18}
          size={[90, 190]}
        />
        <Mid>
          <span style={{ fontSize: 22 }}>scaled by device pixel ratio (DPR)</span>
          <span style={{ fontSize: 60 }}>× 3</span>
        </Mid>
        <PhoneCol
          label="DEVICE"
          sub="PHYSICAL PIXEL"
          w="1080px"
          h="2400px"
          dot
          dotSize={4}
          size={[200, 380]}
          note="416 pixels per inch (PPI)"
        />
      </div>
    </S>
  ),
};
const devVs3: SlideDef = {
  title: "Pixels in dev tools vs. devices (automatic)",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={RESP}
      title="Pixels in dev tools vs. devices"
      lead="Scaling across different devices happens automatically."
    >
      <div className="relative flex items-end justify-center gap-6" style={{ height: 540 }}>
        <PhoneCol
          label="GALAXY S20 ULTRA"
          sub="511 PPI"
          w="1440px"
          h="3200px"
          dot
          dotSize={3}
          size={[160, 340]}
          note="0.00196 inch"
        />
        <Mid>
          <span style={{ fontSize: 44 }}>× 3.5</span>
        </Mid>
        <PhoneCol
          label="DEV TOOLS"
          w="412px"
          h="915px"
          dot
          dotSize={16}
          size={[70, 150]}
          note="0.0104 inch"
        />
        <Mid>
          <span style={{ fontSize: 44 }}>× 3</span>
        </Mid>
        <PhoneCol
          label="PIXEL 7"
          sub="416 PPI"
          w="1080px"
          h="2400px"
          dot
          dotSize={3}
          size={[120, 260]}
          note="0.0024 inch"
        />
      </div>
    </S>
  ),
};

export const BATCH9_E: SlideDef[] = [
  bpOpener,
  whatBp,
  tooMany,
  ranges,
  designLed,
  maxWidth,
  pxOpener,
  whatPixel,
  physical1,
  physical2,
  css1,
  css2,
  devVs1,
  devVs2,
  devVs3,
];

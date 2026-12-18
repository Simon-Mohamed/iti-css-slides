import { MapPin } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { SlideDef } from "./kit";
import { Cap, FX, Lab } from "./kit5";
import { opener6, POS, S6 as S } from "./kit6";

const O = "#c8741a";
const G = "#3b8f5a";
const V = "#6741d9";

const posModule = opener6(
  POS,
  "Positioning",
  "Positioning",
  "positioning",
  [],
  <MapPin size={50} />,
);
const posSection = opener6(
  POS,
  "Positioning",
  "Positioning",
  "positioning",
  [
    "static-positioning",
    "relative-positioning",
    "absolute-positioning",
    "fixed-positioning",
    "sticky-positioning",
  ],
  <MapPin size={50} />,
);

/** A coloured box; `dash` draws the dashed slot outline. */
function B({
  c,
  w = 56,
  h = 56,
  dash,
  style,
  children,
}: {
  c: string;
  w?: number;
  h?: number;
  dash?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div
      style={{
        width: w,
        height: h,
        background: c,
        boxSizing: "border-box",
        ...(dash ? { border: `3px dashed ${dash}` } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
const Frame = ({
  w = 220,
  h = 300,
  children,
  style,
}: {
  w?: number;
  h?: number;
  children?: ReactNode;
  style?: CSSProperties;
}) => (
  <div
    className="relative"
    style={{
      width: w,
      height: h,
      border: `3px solid ${FX.blue}`,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

/* ---------- 85. normal flow ---------- */
const normalFlow: SlideDef = {
  title: "Normal flow",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={POS}
      title="Normal flow"
      lead="Elements occupy their own designated 'slot' on the page which allows them to be surrounded by other elements."
    >
      <div className="relative" style={{ height: 500, paddingLeft: 500, paddingTop: 40 }}>
        <Lab x={340} y={10} c={FX.blue} size={22}>
          container ↷
        </Lab>
        <Frame w={560} h={300} style={{ marginTop: 20 }}>
          <div className="p-4">
            <B c="#a33f3f" w={528} h={50} style={{ marginBottom: 8 }} />
            <B c="#a33f3f" w={528} h={50} />
            <div className="mt-3 flex gap-6">
              <B c={O} w={120} h={36} />
              <B c={O} w={120} h={36} />
              <B c={O} w={120} h={36} />
            </div>
          </div>
        </Frame>
        <Lab x={1090} y={100} c={FX.red} size={22}>
          ← block elements
        </Lab>
        <Lab x={560} y={380} c={FX.orange} size={22}>
          ↑ inline elements
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 86. position property ---------- */
const posProp: SlideDef = {
  title: "Position property",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={POS}
      title="Position property"
      lead="Determines how an element is positioned on the page."
    >
      <div className="relative" style={{ height: 460 }}>
        <div className="absolute" style={{ left: 600, top: 80 }}>
          <Cap prop="position" value="relative" size={50} />
        </div>
        <div className="absolute" style={{ left: 480, top: 230, width: 820 }}>
          <div
            className="mono text-center text-[28px] font-bold"
            style={{ border: `3px dashed ${FX.gray}`, padding: "30px 10px 18px", color: FX.green }}
          >
            <span style={{ textDecoration: "underline" }}>static</span>
            {"   relative   absolute   fixed   sticky"}
          </div>
          <span
            className="absolute left-1/2 -translate-x-1/2 bg-[#1b1b1f] px-3 text-[22px] font-bold"
            style={{ top: -16, color: FX.gray }}
          >
            VALUES
          </span>
        </div>
        <Lab x={420} y={240} c={FX.red} size={22}>
          default ↘
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 87. static ---------- */
const statics: SlideDef = {
  title: "Static positioning",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={POS}
      title="Static positioning"
      lead="The element follows the normal document flow."
    >
      <div className="relative" style={{ height: 520, paddingLeft: 620 }}>
        <div className="absolute" style={{ left: 640, top: -10 }}>
          <Cap prop="position" value="static" size={34} />
        </div>
        <Lab x={1010} y={-4} c={FX.red} size={22}>
          ← default
        </Lab>
        <div style={{ paddingTop: 50 }}>
          <Frame w={260} h={360}>
            <div className="p-0">
              <B c={O} w={56} h={56} style={{ border: `3px solid ${O}` }} />
              <B c={G} w={72} h={72} />
              <B c={V} w={100} h={100} />
            </div>
          </Frame>
        </div>
        <Lab x={330} y={180} c={FX.red} size={22} w={240} align="right">
          block elements stack
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 88-90. relative (3 steps) ---------- */
const relative: SlideDef = {
  title: "Relative positioning",
  steps: 3,
  render: (step, n) => (
    <S
      n={n}
      module={POS}
      title="Relative positioning"
      lead="The element follows the normal document flow but can be offset relative to itself."
    >
      <div className="relative" style={{ height: 540, paddingLeft: 520 }}>
        <div className="absolute" style={{ left: 660, top: -10 }}>
          <Cap prop="position" value="relative" size={34} />
        </div>
        <div className="flex items-start gap-24" style={{ paddingTop: 50 }}>
          <Frame w={260} h={380}>
            <B c={O} w={56} h={56} />
            {/* slot stays; element offset when step>0 */}
            <div
              style={{
                width: 72,
                height: 72,
                border: `3px dashed ${FX.green}`,
                boxSizing: "border-box",
                position: "relative",
              }}
            >
              <B
                c={G}
                w={72}
                h={72}
                style={{
                  position: "absolute",
                  left: step === 0 ? 0 : 140,
                  top: step === 0 ? 0 : 40,
                  border: "none",
                  ...(step === 0 ? { opacity: 0.9 } : {}),
                }}
              />
            </div>
            <B c={V} w={100} h={100} dash={FX.purple} style={{ background: V }} />
          </Frame>
          {step === 2 && (
            <Frame w={260} h={380}>
              <div style={{ position: "absolute", left: 90, top: 190 }}>
                <B c={G} w={72} h={72} />
              </div>
            </Frame>
          )}
        </div>
        {step === 0 && (
          <>
            <Lab x={330} y={130} c={FX.red} size={22}>
              slot remains →
            </Lab>
            <Lab x={800} y={200} c={FX.red} size={22} w={360}>
              ← element can move around relative to its original position
            </Lab>
          </>
        )}
        {step === 2 && (
          <>
            <Lab x={1150} y={60} c={FX.red} size={20} w={260}>
              other elements remain in position as the slot of the relatively positioned element
              remains present
            </Lab>
            <Lab x={1150} y={420} c={FX.red} size={20} w={260}>
              in its own 'layer' &amp; can move around
            </Lab>
          </>
        )}
      </div>
    </S>
  ),
};

/* ---------- 91. offset properties ---------- */
const offsets: SlideDef = {
  title: "Offset properties",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={POS}
      title="Offset properties"
      lead="Offset properties are used to shift the element from its reference point."
    >
      <div className="relative" style={{ height: 540, paddingLeft: 200 }}>
        <div className="absolute" style={{ left: 200, top: -10 }}>
          <Cap prop="position" value="relative" size={32} />
        </div>
        <Lab x={700} y={50} c={FX.red} size={22}>
          ← position has a value other than static
        </Lab>
        <div className="relative" style={{ paddingTop: 70, paddingLeft: 60, width: 300 }}>
          <Frame w={260} h={360}>
            <B c={O} w={56} h={56} dash={O} style={{ background: `${O}` }} />
            <div style={{ height: 60 }} />
            <B c={V} w={100} h={100} />
          </Frame>
          <i
            className="absolute"
            style={{ left: 60, top: 106, width: 150, borderTop: `4px solid ${FX.red}` }}
          />
          <i
            className="absolute"
            style={{ left: 60, top: 40, height: 150, borderLeft: `4px solid ${FX.red}` }}
          />
          <i
            className="absolute"
            style={{
              left: 52,
              top: 98,
              width: 16,
              height: 16,
              borderRadius: 16,
              background: FX.red,
            }}
          />
          <Lab x={-100} y={150} c={FX.red} size={22} w={140} align="right">
            reference point ↗
          </Lab>
        </div>
        <div
          className="absolute"
          style={{ left: 640, top: 150, width: 620, border: `3px solid ${FX.purple}`, padding: 24 }}
        >
          <div className="mono mb-4 text-center text-[30px] font-bold" style={{ color: FX.purple }}>
            OFFSET PROPERTIES
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-3">
            <Cap prop="top" value="20px" size={28} />
            <Cap prop="bottom" value="40px" size={28} />
            <Cap prop="left" value="10px" size={28} />
            <Cap prop="right" value="30px" size={28} />
          </div>
        </div>
        <Lab x={660} y={400} c={FX.red} size={26} w={600}>
          SHIFT _____ AWAY FROM THE _____ OF THE REFERENCE POINT
        </Lab>
      </div>
    </S>
  ),
};

/* ---------- 92. absolute ---------- */
const absolute: SlideDef = {
  title: "Absolute positioning",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      module={POS}
      title="Absolute positioning"
      lead="The element is removed from the normal document flow."
    >
      <div className="relative" style={{ height: 520, paddingLeft: 640 }}>
        <div className="absolute" style={{ left: 640, top: -10 }}>
          <Cap prop="position" value="absolute" size={34} />
        </div>
        <div style={{ paddingTop: 50 }}>
          <Frame w={260} h={360}>
            <B c={O} w={56} h={56} />
            <B c={V} w={100} h={100} />
          </Frame>
        </div>
        <Lab x={360} y={80} c={FX.red} size={22} w={240} align="right">
          slot removed ↘
        </Lab>
        <Lab x={290} y={230} c={FX.red} size={22} w={310} align="right">
          elements below move in as the 'slot' is no longer present
        </Lab>
      </div>
    </S>
  ),
};

export const BATCH9_F: SlideDef[] = [
  posModule,
  posSection,
  normalFlow,
  posProp,
  statics,
  relative,
  offsets,
  absolute,
];

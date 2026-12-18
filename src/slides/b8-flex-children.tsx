import { WrapText } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { SlideDef } from "./kit";
import { Arrow, Cap, cont, Dbl, FX, itm, Lab, S as BaseS } from "./kit5";

const S = (p: Parameters<typeof BaseS>[0]) => (
  <BaseS {...p}>
    <div style={{ zoom: 1.12 }}>{p.children}</div>
  </BaseS>
);
import { opener } from "./b7-flex-a";

const C = [FX.orange, FX.green, FX.blue, FX.yellow];

/** Row container with real flex layout; items carry their own flex props. */
function Row({
  w,
  h,
  items,
  align = "flex-start",
  axes = true,
  style,
}: {
  w: number;
  h: number;
  items: { w?: number; h?: number; style?: CSSProperties; text?: ReactNode }[];
  align?: string;
  axes?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div className="relative" style={{ width: w, height: h }}>
      <div
        className="absolute inset-0"
        style={{
          ...cont(),
          display: "flex",
          alignItems: align,
          padding: 4,
          boxSizing: "border-box",
          ...style,
        }}
      >
        {items.map((it, i) => (
          <div
            key={i}
            className="mono grid place-items-center text-[18px] font-bold"
            style={{
              ...itm(C[i % 4]),
              width: it.w,
              height: it.h === -1 ? "auto" : (it.h ?? 40),
              boxSizing: "border-box",
              color: "#111",
              ...it.style,
            }}
          >
            {it.text}
          </div>
        ))}
      </div>
      {axes && (
        <>
          <Arrow x={-18} y={h / 2} len={w + 44} c={FX.red} />
          <Arrow x={w * 0.55} y={-14} len={h + 34} dir="d" c={FX.orange} />
        </>
      )}
    </div>
  );
}

/* 450 */
const itemProps: SlideDef = {
  title: "Flex item properties",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      title="Flex item properties"
      lead="Flexbox also has properties that control the behavior and positioning of flex items."
    >
      <div className="relative" style={{ width: 1500, height: 540 }}>
        <div className="absolute" style={{ left: 480, top: 40 }}>
          <Row
            w={420}
            h={110}
            items={[
              { w: 36, h: 36 },
              { w: 36, h: 36 },
              { w: 36, h: 36 },
              { w: 36, h: 36 },
            ]}
            style={{ gap: 14, alignItems: "center", padding: "0 16px" }}
          />
        </div>
        <Lab x={290} y={50} c={FX.purple} size={22}>
          flex container
        </Lab>
        <Lab x={640} y={0} c={FX.green} size={22}>
          flex items
        </Lab>
        <Lab x={930} y={70} c={FX.red} size={22}>
          main axis
        </Lab>
        <Lab x={720} y={170} c={FX.orange} size={22}>
          cross axis
        </Lab>
        <div className="absolute" style={{ left: 120, top: 240 }}>
          <div className="text-[44px] font-bold" style={{ color: FX.purple }}>
            Flex container
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {[
              ["display", "flex"],
              ["flex-direction", "column"],
              ["justify-content", "space-between"],
              ["align-items", "center"],
              ["gap", "2rem"],
            ].map(([p, v]) => (
              <Cap key={p} prop={p!} value={v!} size={26} />
            ))}
          </div>
        </div>
        <div className="absolute" style={{ left: 820, top: 240 }}>
          <div className="text-[44px] font-bold" style={{ color: FX.green }}>
            Flex items
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {[
              ["flex-basis", "flex"],
              ["flex-grow", "0"],
              ["flex-shrink", "1"],
              ["align-self", "center"],
              ["order", "2"],
            ].map(([p, v]) => (
              <Cap key={p} prop={p!} value={v!} size={26} />
            ))}
          </div>
        </div>
      </div>
    </S>
  ),
};

/* 451-452: flex-grow default (2 steps) */
const growDefault: SlideDef = {
  title: "flex-grow",
  steps: 2,
  render: (step, n) => (
    <S
      n={n}
      title="Flex-grow"
      lead="Determines how flex items expand to fill extra space in a container based on a set of proportions."
    >
      <div className="relative" style={{ width: 1500, height: 520 }}>
        <div className="absolute" style={{ left: 560, top: 4 }}>
          <Cap prop="flex-grow" value="0" size={32} />
        </div>
        <Lab x={940} y={0} c={FX.red} size={22}>
          ← default value
        </Lab>
        <div className="absolute" style={{ left: 400, top: 170 }}>
          <Row w={700} h={170} items={[0, 1, 2, 3].map(() => ({ w: 36, h: 36 }))} />
        </div>
        <Dbl x={404} y={140} len={152} c={FX.orange} />
        <Lab x={420} y={96} c={FX.orange} size={22}>
          100px
        </Lab>
        <Dbl x={560} y={140} len={540} c={FX.red} />
        <Lab x={760} y={96} c={FX.red} size={22}>
          900px
        </Lab>
        <Dbl x={400} y={390} len={700} c={FX.purple} />
        <Lab x={700} y={410} c={FX.purple} size={22}>
          1000px
        </Lab>
        <Lab x={20} y={250} c={FX.red} size={22} w={340}>
          default behavior is flex-items do not expand
        </Lab>
        {step === 1 && (
          <Lab x={1130} y={250} c={FX.red} size={22} w={340}>
            calculates how flex-items can fill the extra space
          </Lab>
        )}
      </div>
    </S>
  ),
};

/* 453 */
function Card({ c, name, prop, text }: { c: string; name: string; prop: string; text: string }) {
  return (
    <div
      className="flex flex-col items-center gap-2 p-4 text-center"
      style={{ border: `4px solid ${c}`, width: 300, height: 170, justifyContent: "center" }}
    >
      <div className="text-[26px] font-bold" style={{ color: c }}>
        {name}
      </div>
      <div className="mono text-[18px]">
        <span style={{ color: FX.blue }}>{prop.split(":")[0]}: </span>
        <span style={{ color: FX.green }}>{prop.split(":")[1]}</span>
      </div>
      <div className="text-[22px] font-bold leading-tight" style={{ color: FX.red }}>
        {text}
      </div>
    </div>
  );
}

const growValues: SlideDef = {
  title: "flex-grow values",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      title="Flex-grow"
      lead="Items grow based on their flex-grow value relative to the total."
    >
      <div className="relative flex gap-14" style={{ width: 1500, height: 520 }}>
        <div className="relative" style={{ paddingTop: 70 }}>
          <div className="relative" style={{ width: 640, height: 40 }}>
            {[
              ["300px", 0, 192, FX.orange],
              ["500px", 192, 320, FX.green],
              ["100px", 512, 64, FX.blue],
              ["100px", 576, 64, FX.yellow],
            ].map(([t, x, w, c]) => (
              <div
                key={(t as string) + x}
                className="absolute"
                style={{ left: x as number, top: -52, width: w as number }}
              >
                <Dbl x={0} y={26} len={w as number} c={c as string} />
                <span
                  className="mono absolute font-bold"
                  style={{
                    left: 0,
                    width: w as number,
                    textAlign: "center",
                    color: c as string,
                    fontSize: 20,
                    top: -2,
                  }}
                >
                  {t as string}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Row
              w={640}
              h={190}
              axes={false}
              items={[
                { w: 192, h: 60, style: { flexGrow: 0 } },
                { w: 320, h: 60 },
                { w: 64, h: 60 },
                { w: 64, h: 60 },
              ]}
            />
          </div>
          <Lab x={290} y={330} c={FX.purple} size={22}>
            1000px
          </Lab>
        </div>
        <div className="grid grid-cols-2 gap-6" style={{ marginLeft: 20 }}>
          <Card
            c={FX.orange}
            name="Box 1"
            prop="flex-grow: 1;"
            text="Gets 1/3 of the remaining space"
          />
          <Card
            c={FX.green}
            name="Box 2"
            prop="flex-grow: 2;"
            text="Gets 2/3 of the remaining space"
          />
          <Card
            c={FX.blue}
            name="Box 3"
            prop="flex-grow: 0;"
            text="Gets 0/3 of the remaining space"
          />
          <Card
            c={FX.yellow}
            name="Box 4"
            prop="flex-grow: 0;"
            text="Gets 0/3 of the remaining space"
          />
          <div className="col-span-2 text-center text-[26px] font-bold" style={{ color: FX.red }}>
            Total flex-grow = 1 + 2 + 0 + 0 = 3
          </div>
        </div>
      </div>
    </S>
  ),
};

/* 455 */
const shrinkDefault: SlideDef = {
  title: "flex-shrink",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      title="Flex-shrink"
      lead="Determines how flex-items shrink relative to others in a container where there isn't enough space."
    >
      <div className="relative" style={{ width: 1500, height: 540 }}>
        <div className="absolute" style={{ left: 480, top: 0 }}>
          <Cap prop="flex-shrink" value="1" size={32} />
        </div>
        <Lab x={560} y={44} c={FX.red} size={22}>
          ↑ default value
        </Lab>
        <div className="absolute" style={{ left: 120, top: 130 }}>
          <div className="mono mb-14 text-[26px] font-bold" style={{ color: FX.purple }}>
            flex-shrink: 1
          </div>
          <div className="relative" style={{ width: 600 }}>
            <Dbl x={0} y={-14} len={150} c={FX.orange} />
            <Lab x={50} y={-52} c={FX.orange} size={20}>
              250px
            </Lab>
            <Row
              w={600}
              h={120}
              axes={false}
              items={[0, 1, 2, 3].map(() => ({ w: 150, h: 60, style: { flexShrink: 1 } }))}
            />
            <Dbl x={0} y={150} len={600} c={FX.purple} />
            <Lab x={250} y={166} c={FX.purple} size={20}>
              1000px
            </Lab>
            <Lab x={150} y={206} c={FX.red} size={20}>
              shrink at same proportion
            </Lab>
          </div>
        </div>
        <div className="absolute" style={{ left: 840, top: 130 }}>
          <div className="mono mb-14 text-[26px] font-bold" style={{ color: FX.purple }}>
            flex-shrink: 0
          </div>
          <div className="relative" style={{ width: 600 }}>
            <Dbl x={0} y={-14} len={180} c={FX.orange} />
            <Lab x={60} y={-52} c={FX.orange} size={20}>
              300px
            </Lab>
            <div style={{ width: 600 }}>
              <Row
                w={600}
                h={120}
                axes={false}
                style={{ overflow: "visible" }}
                items={[0, 1, 2, 3].map(() => ({ w: 180, h: 60, style: { flexShrink: 0 } }))}
              />
            </div>
            <Dbl x={0} y={150} len={600} c={FX.purple} />
            <Lab x={250} y={166} c={FX.purple} size={20}>
              1000px
            </Lab>
            <Lab x={600} y={-20} c={FX.red} size={20}>
              overflow
            </Lab>
            <Lab x={250} y={206} c={FX.red} size={20}>
              don't shrink
            </Lab>
          </div>
        </div>
      </div>
    </S>
  ),
};

/* 456 */
const shrinkValues: SlideDef = {
  title: "flex-shrink values",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      title="Flex-shrink"
      lead="Items shrink based on their flex-shrink value relative to the total."
    >
      <div className="relative flex gap-14" style={{ width: 1500, height: 540 }}>
        <div className="relative" style={{ paddingTop: 20 }}>
          <div className="mono text-[20px] font-bold" style={{ color: FX.orange }}>
            before: 4 × 300px = 1200px → overflow 200px
          </div>
          <div className="mt-4">
            <Row
              w={500}
              h={110}
              axes={false}
              style={{ overflow: "visible" }}
              items={[0, 1, 2, 3].map(() => ({ w: 150, h: 60, style: { flexShrink: 0 } }))}
            />
          </div>

          <div className="mono mt-8 text-[20px] font-bold" style={{ color: FX.orange }}>
            after: 260 / 180 / 280 / 280 = 1000px
          </div>
          <div className="mt-4">
            <Row
              w={500}
              h={110}
              axes={false}
              items={[
                { w: 130, h: 60, style: { flexShrink: 2, flexBasis: 130 } },
                { w: 90, h: 60, style: { flexShrink: 6, flexBasis: 90 } },
                { w: 140, h: 60, style: { flexShrink: 1, flexBasis: 140 } },
                { w: 140, h: 60, style: { flexShrink: 1, flexBasis: 140 } },
              ]}
            />
          </div>
          <Dbl x={0} y={370} len={500} c={FX.purple} />
          <Lab x={210} y={386} c={FX.purple} size={20}>
            1000px
          </Lab>
        </div>
        <div className="grid grid-cols-2 gap-6" style={{ marginLeft: 20 }}>
          <Card
            c={FX.orange}
            name="Box 1"
            prop="flex-shrink: 2;"
            text="Absorbs 0.2 of the overflow space"
          />
          <Card
            c={FX.green}
            name="Box 2"
            prop="flex-shrink: 6;"
            text="Absorbs 0.6 of the overflow space"
          />
          <Card
            c={FX.blue}
            name="Box 3"
            prop="flex-shrink: 1;"
            text="Absorbs 0.1 of the overflow space"
          />
          <Card
            c={FX.yellow}
            name="Box 4"
            prop="flex-shrink: 1;"
            text="Absorbs 0.1 of the overflow space"
          />
          <div className="col-span-2 text-center text-[26px] font-bold" style={{ color: FX.red }}>
            Total flex-shrink = 2 + 6 + 1 + 1 = 10
          </div>
        </div>
      </div>
    </S>
  ),
};

/* 457-458: align-self */
const alignSelf: SlideDef = {
  title: "align-self",
  steps: 2,
  render: (step, n) => (
    <S
      n={n}
      title="Align-self"
      lead="Sets individual flex items alignment by overriding the flex container's default align-items value."
    >
      <div className="relative" style={{ width: 1500, height: 520 }}>
        <div className="absolute" style={{ left: 560, top: 0 }}>
          <Cap prop="align-self" value="flex-end" size={32} />
        </div>
        <Lab x={20} y={170} c={FX.orange} size={22} w={200}>
          along cross axis
        </Lab>
        <Arrow x={140} y={250} len={120} dir="d" c={FX.orange} t={3} />
        <div className="absolute" style={{ left: 280, top: 110 }}>
          <Row
            w={1000}
            h={230}
            items={[
              { w: 130, h: 100 },
              { w: 130, h: 100, style: { alignSelf: step === 0 ? "auto" : "flex-end" } },
              { w: 130, h: 100 },
              { w: 130, h: 100 },
            ]}
          />
        </div>
        <Lab x={420} y={60} c={FX.green} size={22}>
          ↓ flex item
        </Lab>
        <Lab x={1300} y={200} c={FX.red} size={22}>
          main axis
        </Lab>
        <Lab x={1060} y={380} c={FX.purple} size={22}>
          ↖ flex container
        </Lab>
        <Lab x={560} y={400} c={FX.orange} size={22}>
          cross axis
        </Lab>
      </div>
    </S>
  ),
};

/* 459 */
const alignSelfValues: SlideDef = {
  title: "align-self values",
  steps: 1,
  render: (_s, n) => {
    const v: { t: string; self: string; items?: string; note?: string }[] = [
      { t: "align-self: auto;", self: "auto", note: "default value" },
      { t: "align-self: flex-end;", self: "flex-end" },
      { t: "align-self: stretch;", self: "stretch" },
      { t: "align-self: center;", self: "center" },
      { t: "align-self: flex-start;", self: "flex-start" },
      { t: "align-items: flex-end;\nalign-self: baseline;", self: "baseline", items: "flex-end" },
    ];
    return (
      <S n={n} title="Align-self" lead="">
        <div className="grid grid-cols-2 gap-x-16 gap-y-3" style={{ width: 1500, marginTop: -14 }}>
          {v.map((x) => (
            <div key={x.t} className="relative">
              <div
                className="mono mb-1 whitespace-pre-line text-[20px] font-bold"
                style={{ minHeight: 56 }}
              >
                {x.t.split("\n").map((l, i) => (
                  <div key={i}>
                    <span style={{ color: FX.blue }}>{l.split(":")[0]}: </span>
                    <span style={{ color: FX.green }}>{l.split(":")[1]}</span>
                    {x.note && i === 0 && (
                      <span style={{ color: FX.red, marginLeft: 16 }}>← {x.note}</span>
                    )}
                  </div>
                ))}
              </div>
              <Row
                w={620}
                h={x.self === "baseline" ? 120 : 110}
                items={[
                  { w: 40, h: 34 },
                  {
                    w: 40,
                    h: x.self === "stretch" ? -1 : 34,
                    style: { alignSelf: x.self },
                    ...(x.self === "baseline" ? { text: "B" } : {}),
                  },
                  { w: 40, h: 34, text: x.self === "baseline" ? "C" : undefined },
                  { w: 40, h: 34, text: x.self === "baseline" ? "D" : undefined },
                ]}
                align={x.items ?? "flex-start"}
              />
            </div>
          ))}
        </div>
      </S>
    );
  },
};

/* 460 */
const order: SlideDef = {
  title: "order",
  steps: 1,
  render: (_s, n) => (
    <S
      n={n}
      title="Order"
      lead="Changes the visual order of flex items independent of their order in the HTML markup."
    >
      <div className="relative" style={{ width: 1500, height: 500 }}>
        <div className="absolute" style={{ left: 640, top: 0 }}>
          <Cap prop="order" value="0" size={32} />
        </div>
        <Lab x={820} y={0} c={FX.red} size={22}>
          ← default value
        </Lab>
        <Lab x={180} y={110} c={FX.red} size={22}>
          default values
        </Lab>
        <div className="absolute" style={{ left: 140, top: 190 }}>
          <Row w={560} h={190} items={[0, 1, 2, 3].map(() => ({ w: 56, h: 56, text: "0" }))} />
        </div>
        <Lab x={810} y={110} c={FX.red} size={22}>
          lower value → higher value
        </Lab>
        <div className="absolute" style={{ left: 820, top: 190 }}>
          <Row
            w={560}
            h={190}
            items={[
              { w: 56, h: 56, text: "1", style: { order: 1 } },
              { w: 56, h: 56, text: "0", style: { order: 0 } },
              { w: 56, h: 56, text: "-1", style: { order: -1 } },
              { w: 56, h: 56, text: "0", style: { order: 0 } },
            ]}
          />
        </div>
        <Lab x={820} y={440} c={FX.gray} size={20}>
          HTML order stays the same; only the visual order changes
        </Lab>
      </div>
    </S>
  ),
};

const wrapOpener = opener(
  "flexbox",
  "Flex wrap & align content",
  "flex-wrap",
  ["shrinking-behavior", "flex-wrap-property", "align-content-property", "align-content-values"],
  <WrapText size={50} />,
);

export const BATCH8_FLEX_CHILDREN: SlideDef[] = [
  itemProps,
  growDefault,
  growValues,
  shrinkDefault,
  shrinkValues,
  alignSelf,
  alignSelfValues,
  order,
  wrapOpener,
];

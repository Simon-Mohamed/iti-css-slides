import { ArrowLeftRight, Layers, Rows3 } from "lucide-react";
import { Chip, Panel } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";
import { Browser, Cap, cont, def, FlexDiagram, FX, itm, Lab, MOD, S } from "./kit5";
import { Arrow } from "./kit5";
import { Hero, Nav } from "./b7-mocks";

const opener = (
  key: string,
  title: string,
  selector: string,
  items: string[],
  icon: React.ReactNode,
  tone: "ink" | "light" = "ink",
): SlideDef => ({
  title,
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone={tone}
      module={key}
      parent="Flexbox"
      title={title}
      selector={selector}
      items={items}
      icon={icon}
    />
  ),
});
export { opener };

/* 369 */
const varsCalc = def("Variables and calculations", (n) => (
  <S
    n={n}
    module="css-functions"
    title="Variables and calculations"
    lead="It is common to use variables and calculations in combination."
  >
    <div className="relative flex items-start gap-20" style={{ height: 380, marginTop: 70 }}>
      <Panel title="root.css" className="dk" style={{ width: 520 }}>
        <div className="p-8">
          <CodeX size={34} code={":root {\n  --text-h1: 50px;\n}"} />
        </div>
      </Panel>
      <Panel title="h1.css" className="dk" style={{ width: 900 }}>
        <div className="p-8">
          <CodeX size={30} code={"h1 {\n  font-size: calc(var(--text-h1) + 10vw);\n}"} />
        </div>
      </Panel>
      <Lab x={0} y={290} c={FX.red}>
        variable
      </Lab>
      <Lab x={700} y={215} c={FX.red}>
        calc
      </Lab>
      <Lab x={1000} y={215} c={FX.red}>
        variable
      </Lab>
    </div>
  </S>
));

const flexOpener = opener(
  "flexbox",
  "Flexbox",
  "flexbox",
  [
    "intro-to-flexbox",
    "normal-flow-vs-flex",
    "justify-content",
    "align-items",
    "gap",
    "nested-flexbox",
    "centering",
    "flex-children",
  ],
  <Layers size={50} />,
);

const introOpener = opener(
  "flexbox",
  "Introduction to Flexbox",
  "intro-to-flexbox",
  ["what-is-flexbox", "flex-container-items", "main-cross-axis", "flex-direction"],
  <Rows3 size={50} />,
  "light",
);

/* 372 */
const cssProps = def("CSS properties — layout", (n) => (
  <S n={n} title="CSS properties" lead="Layout properties decide where boxes go.">
    <div className="mt-6 grid grid-cols-3 gap-8" style={{ width: 1500 }}>
      {[
        {
          t: "Content",
          d: "inside the box",
          l: ["font-size", "font-weight", "background-color"],
          hi: false,
        },
        { t: "Box", d: "the box itself", l: ["width & height", "border", "margin"], hi: false },
        { t: "Layout", d: "where boxes go", l: ["flexbox", "grid", "position"], hi: true },
      ].map((c) => (
        <div
          key={c.t}
          className="panel dk flex flex-col items-center gap-3 !p-8"
          style={{ border: c.hi ? `4px solid ${FX.red}` : undefined, opacity: c.hi ? 1 : 0.55 }}
        >
          <span className="text-[48px] font-bold" style={{ color: FX.orange }}>
            {c.t}
          </span>
          <span className="text-[30px] font-bold" style={{ color: "#b197fc" }}>
            {c.d}
          </span>
          {c.l.map((x) => (
            <span key={x} className="mono text-[28px] opacity-75">
              {x}
            </span>
          ))}
        </div>
      ))}
    </div>
  </S>
));

/* 373 / 374 */
const whatIs: SlideDef = {
  title: "What is flexbox?",
  steps: 2,
  render: (step, n) => (
    <S
      n={n}
      title="What is flexbox?"
      lead="Flexbox is a one-dimensional layout model making it simple to arrange items in rows or columns and distribute space."
    >
      <div className="relative" style={{ width: 1500, height: 560 }}>
        <Browser url="planly.app" h={560}>
          <Nav box={step === 0} items={step === 0} />
          <Hero
            box={step === 1}
            items={step === 1}
            buttons={["Get started", "See what's new"]}
            mt={30}
          />
        </Browser>
        {step === 0 ? (
          <>
            <Lab x={1320} y={128} c={FX.red}>
              row
            </Lab>
            <Lab x={300} y={128} c={FX.green}>
              ← space →
            </Lab>
          </>
        ) : (
          <>
            <Lab x={1380} y={290} c={FX.red}>
              column
            </Lab>
            <Lab x={240} y={290} c={FX.green}>
              space
            </Lab>
          </>
        )}
      </div>
    </S>
  ),
};

/* 375 */
const containerItems = def("Flex container and flex items", (n) => (
  <S n={n} title="Flex container and flex items" lead="Flexbox has two main components.">
    <div className="relative mt-8" style={{ width: 1300, height: 420 }}>
      <div
        className="absolute left-0 top-0 flex items-center justify-around"
        style={{ ...cont(), width: 1200, height: 280 }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ ...itm(), width: 140, height: 140 }} />
        ))}
      </div>
      <Lab x={0} y={300} c={FX.purple} size={30}>
        flex container (parent)
      </Lab>
      <Lab x={600} y={300} c={FX.green} size={30}>
        flex items (children)
      </Lab>
    </div>
  </S>
));

/* 376 */
const displayFlex = def("display: flex", (n) => (
  <S
    n={n}
    title="Display flex"
    lead="The display property on a container element will activate flexbox's layout features on children elements."
  >
    <div className="relative mt-6" style={{ width: 1500, height: 400 }}>
      <Lab x={420} y={0} c={FX.red}>
        declared on flex container (parent)
      </Lab>
      <div className="absolute" style={{ left: 420, top: 70 }}>
        <Cap prop="display" value="flex" size={72} />
      </div>
      <div
        className="mono absolute flex items-center justify-center gap-10 text-[28px]"
        style={{
          left: 260,
          top: 250,
          width: 900,
          padding: 22,
          border: "3px dashed #868e96",
          color: "#ced4da",
        }}
      >
        <span className="opacity-70">values:</span>
        {["block", "inline", "inline-block", "flex", "grid"].map((v) => (
          <span
            key={v}
            style={{
              color: v === "flex" ? FX.green : undefined,
              fontWeight: v === "flex" ? 800 : 400,
            }}
          >
            {v}
          </span>
        ))}
      </div>
    </div>
  </S>
));

/* 377 */
const noVsFlex = def("No flexbox vs flexbox", (n) => (
  <S
    n={n}
    title="Display flex"
    lead="Declared on the container, flexbox changes how its children sit."
  >
    <div className="relative mt-4 flex" style={{ width: 1500, height: 500, gap: 340 }}>
      <div className="relative" style={{ width: 440 }}>
        <div className="mono mb-2 text-[30px] font-bold text-[#adb5bd]">no flexbox</div>
        <Cap prop="display" value="block" size={24} />
        <div
          className="mt-4 flex flex-col gap-3"
          style={{ ...cont(FX.blue), width: 440, height: 340, padding: 14 }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ ...itm(FX.orange), width: 70, height: 58 }} />
          ))}
        </div>
        <Lab x={470} y={150} c={FX.orange} size={24}>
          block elements
        </Lab>
        <Lab x={470} y={100} c={FX.blue} size={24}>
          container
        </Lab>
      </div>
      <div className="relative" style={{ width: 440 }}>
        <div className="mono mb-2 text-[30px] font-bold text-[#adb5bd]">flexbox</div>
        <Cap prop="display" value="flex" size={24} />
        <div
          className="mt-4 flex gap-3"
          style={{ ...cont(), width: 440, height: 340, padding: 14 }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ ...itm(), width: 80, height: 58, flexShrink: 0 }} />
          ))}
        </div>
        <Lab x={470} y={100} c={FX.purple} size={24}>
          flex container
        </Lab>
        <Lab x={20} y={440} c={FX.green} size={24}>
          flex items
        </Lab>
      </div>
    </div>
  </S>
));

/* 378 */
const axes = def("Main and cross axis", (n) => (
  <S
    n={n}
    title="Main and cross axis"
    lead="The main axis is the primary direction in which flex items are laid out; the cross axis determines distribution on the secondary axis."
  >
    <div className="relative" style={{ width: 1500, height: 440, marginTop: 10 }}>
      <FlexDiagram
        w={1200}
        h={200}
        justify="space-around"
        align="center"
        items={[1, 2, 3, 4, 5].map(() => ({ w: 130, h: 120 }))}
        mainLabel
        crossLabel
      />
      <Lab x={20} y={300} c={FX.purple}>
        flex container
      </Lab>
      <Lab x={700} y={300} c={FX.green}>
        flex items
      </Lab>
    </div>
  </S>
));

/* 379 */
const direction = def("Flex direction", (n) => (
  <S
    n={n}
    title="Flex direction"
    lead="Controls orientation of the main axis. Set on the flex container."
  >
    <div className="relative flex items-start gap-4" style={{ width: 1500 }}>
      <div className="flex flex-col">
        <FlexDiagram
          w={500}
          dir="row"
          numbered
          title="flex-direction: row"
          items={[
            { w: 56, h: 56 },
            { w: 56, h: 56 },
            { w: 56, h: 56 },
            { w: 56, h: 56 },
          ]}
          align="center"
          justify="space-evenly"
        />
        <FlexDiagram
          w={500}
          dir="row-reverse"
          numbered
          title="flex-direction: row-reverse"
          items={[
            { w: 56, h: 56 },
            { w: 56, h: 56 },
            { w: 56, h: 56 },
            { w: 56, h: 56 },
          ]}
          align="center"
          justify="space-evenly"
        />
      </div>
      <FlexDiagram
        w={300}
        h={340}
        dir="column"
        numbered
        title="flex-direction: column"
        align="center"
        justify="space-evenly"
        items={[1, 2, 3, 4].map(() => ({ w: 56, h: 56 }))}
      />
      <FlexDiagram
        w={300}
        h={340}
        dir="column-reverse"
        numbered
        title="flex-direction: column-reverse"
        align="center"
        justify="space-evenly"
        items={[1, 2, 3, 4].map(() => ({ w: 56, h: 56 }))}
      />
    </div>
  </S>
));

/* 380 / 381 */
const dirGuide: SlideDef = {
  title: "Flex direction guidance",
  steps: 2,
  render: (step, n) => (
    <S
      n={n}
      title="Flex direction guidance"
      lead="In most cases flex-direction is set to row or column."
    >
      <div className="mb-3 flex items-center gap-8">
        <Cap prop="flex-direction" value={step === 0 ? "row" : "column"} size={30} />
        {step === 0 && <Chip kind="soft">do not explicitly set as it is the default value</Chip>}
      </div>
      <div className="relative" style={{ width: 1500, height: 520 }}>
        <Browser url="planly.app" h={520}>
          <Nav box={step === 0} items={step === 0} />
          <Hero box={step === 1} items={step === 1} mt={30} />
        </Browser>
        {step === 0 ? (
          <>
            <Arrow x={40} y={104} len={1420} dir="r" c={FX.red} />
            <Arrow x={760} y={70} len={60} dir="d" c={FX.orange} />
            <Lab x={1330} y={126} c={FX.red}>
              main axis
            </Lab>
            <Lab x={780} y={128} c={FX.orange}>
              cross axis
            </Lab>
          </>
        ) : (
          <>
            <Arrow x={750} y={80} len={380} dir="d" c={FX.red} />
            <Arrow x={300} y={300} len={900} dir="r" c={FX.orange} />
            <Lab x={780} y={482} c={FX.red}>
              main axis
            </Lab>
            <Lab x={1210} y={310} c={FX.orange}>
              cross axis
            </Lab>
          </>
        )}
      </div>
    </S>
  ),
};

const nfOpener = opener(
  "flexbox",
  "Normal flow vs. Flexbox",
  "normal-flow-vs-flex",
  ["normal-flow", "flexbox", "normal-flow-vs-flex"],
  <ArrowLeftRight size={50} />,
);

/* normal-flow diagram */
function NF({
  flex = false,
  align = "left",
  w = 480,
  inline = true,
}: {
  flex?: boolean;
  align?: "left" | "center";
  w?: number;
  inline?: boolean;
}) {
  const blk = (t: string, big?: boolean) => (
    <div
      style={{
        ...itm(flex ? FX.green : FX.red, { padding: "6px 10px" }),
        fontSize: big ? 20 : 15,
        fontWeight: big ? 700 : 400,
        textAlign: align,
        color: "#fff",
      }}
    >
      {t}
    </div>
  );
  const inl = (t: string, c = FX.orange) => (
    <span
      style={{
        ...itm(flex ? FX.green : c, { padding: "4px 10px" }),
        display: "inline-block",
        fontSize: 15,
        color: "#fff",
        margin: "0 6px 0 0",
      }}
    >
      {t}
    </span>
  );
  return (
    <div
      style={{
        ...cont(flex ? FX.purple : FX.blue),
        width: w,
        padding: 14,
        display: flex ? "flex" : "block",
        flexDirection: "column",
        gap: flex ? 8 : 6,
        textAlign: align,
      }}
    >
      {inline &&
        (flex ? (
          <div style={{ ...itm(FX.green), height: 34 }} />
        ) : (
          <span style={{ ...itm(FX.orange), display: "inline-block", width: 90, height: 34 }} />
        ))}
      {blk("Mindful living for the digital world", true)}
      {blk("The ultimate bullet journal app")}
      {flex ? (
        <>
          {blk("Get started")}
          {blk("Learn more")}
        </>
      ) : (
        <div>
          {inl("Get started")}
          {inl("Learn more")}
        </div>
      )}
    </div>
  );
}

/* 383 */
const nfVsFlex = def("Normal flow vs flexbox", (n) => (
  <S
    n={n}
    title="Normal flow vs. Flexbox"
    lead="When flexbox is applied to a container it takes control of the alignment of children."
  >
    <div className="relative mt-4 grid grid-cols-2 gap-16" style={{ width: 1500 }}>
      <div>
        <div className="text-[40px] font-bold" style={{ color: "#da77f2" }}>
          Normal flow
        </div>
        <div className="mb-4 mt-2 text-[24px] opacity-70">
          Spacing and alignment are determined by inherited properties of block and inline elements
        </div>
        <div className="relative">
          <NF w={520} />
          <Lab x={550} y={70} c={FX.red}>
            block elements
          </Lab>
          <Lab x={550} y={230} c={FX.orange}>
            inline elements
          </Lab>
        </div>
      </div>
      <div>
        <div className="text-[40px] font-bold" style={{ color: "#da77f2" }}>
          Flexbox
        </div>
        <div className="mb-4 mt-2 text-[24px] opacity-70">
          Flexbox overrides default behavior of block and inline elements with spacing & alignment
          controlled by flexbox properties
        </div>
        <div className="relative">
          <NF flex w={520} />
          <Lab x={550} y={90} c={FX.green}>
            flex items
          </Lab>
          <Lab x={550} y={0} c={FX.purple}>
            flex container
          </Lab>
        </div>
      </div>
    </div>
  </S>
));

/* 384 */
const nfBlockInline = def("Normal flow", (n) => (
  <S n={n} title="Normal flow" lead="Block and inline elements behave differently in normal flow.">
    <div className="relative mt-4" style={{ width: 1500, height: 480 }}>
      <div className="absolute" style={{ left: 420, top: 0 }}>
        <NF w={620} />
      </div>
      <Lab x={20} y={60} c={FX.orange} w={380}>
        Inline elements have a width equal to their content and sit next to each other
      </Lab>
      <Lab x={1080} y={80} c={FX.red} w={380}>
        Block elements stretch full width of their container and stack vertically
      </Lab>
      <Lab x={1080} y={300} c={FX.blue} w={380}>
        Width of the parent container sets width of block elements
      </Lab>
    </div>
  </S>
));

/* 385 */
const nfAlign = def("Normal flow & alignment", (n) => (
  <S
    n={n}
    title="Normal flow & alignment"
    lead="Applying text-align to a block-level parent will impact both block and inline children through different mechanisms."
  >
    <div className="relative mt-2" style={{ width: 1500, height: 480 }}>
      <Cap
        prop="text-align"
        value="center"
        size={28}
        style={{ position: "absolute", left: 640, top: 0 }}
      />
      <div className="absolute" style={{ left: 420, top: 50 }}>
        <NF w={620} align="center" />
      </div>
      <Lab x={20} y={80} c={FX.orange} w={380}>
        Inline elements have a width equal to their content and sit next to each other
      </Lab>
      <Lab x={1080} y={110} c={FX.red} w={380}>
        Block elements stretch full width of their container and stack vertically
      </Lab>
      <Lab x={1080} y={330} c={FX.green} w={380}>
        inheritance: text centers inside each block
      </Lab>
    </div>
  </S>
));

/* 386 */
const flexOverrides = def("Flexbox overrides display", (n) => (
  <S n={n} title="Flexbox" lead="Flexbox overrides display behavior of block & inline elements.">
    <div className="relative mt-2" style={{ width: 1500, height: 480 }}>
      <div className="absolute" style={{ left: 420, top: 0 }}>
        <Cap prop="display" value="flex" size={26} />
        <br />
        <Cap prop="flex-direction" value="column" size={26} />
      </div>
      <div className="absolute" style={{ left: 420, top: 100 }}>
        <NF flex w={620} />
      </div>
      <Lab x={20} y={160} c={FX.green} w={380}>
        elements are now flex items, overriding block or inline
      </Lab>
      <Lab x={1080} y={160} c={FX.green} w={380}>
        all elements now start on their own line and by default stretch full width of the container
      </Lab>
      <Lab x={1080} y={40} c={FX.purple}>
        flex container
      </Lab>
    </div>
  </S>
));

/* 387 */
const nfCompareAlign = def("Normal flow vs flexbox — text-align", (n) => (
  <S
    n={n}
    title="Normal flow vs. Flexbox"
    lead="The same text-align: center, two different mechanisms."
  >
    <div className="relative mt-2 grid grid-cols-2 gap-16" style={{ width: 1500 }}>
      <div>
        <div className="text-[36px] font-bold" style={{ color: "#da77f2" }}>
          Normal flow
        </div>
        <Cap prop="text-align" value="center" size={22} />
        <div className="mb-3 mt-2 text-[22px] opacity-70">
          In normal flow text-align centers the image & links
        </div>
        <NF w={560} align="center" />
      </div>
      <div>
        <div className="text-[36px] font-bold" style={{ color: "#da77f2" }}>
          Flexbox
        </div>
        <Cap prop="text-align" value="center" size={22} />
        <div className="mb-3 mt-2 text-[22px] opacity-70">
          Even with space available, text-align no longer moves the image as it doesn't control
          alignment
        </div>
        <NF flex w={560} align="center" />
      </div>
    </div>
  </S>
));

export const BATCH7_A: SlideDef[] = [
  varsCalc,
  flexOpener,
  introOpener,
  cssProps,
  whatIs,
  containerItems,
  displayFlex,
  noVsFlex,
  axes,
  direction,
  dirGuide,
  nfOpener,
  nfVsFlex,
  nfBlockInline,
  nfAlign,
  flexOverrides,
  nfCompareAlign,
];

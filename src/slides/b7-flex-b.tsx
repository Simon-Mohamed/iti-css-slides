import { AlignHorizontalSpaceBetween, MoveVertical } from "lucide-react";
import type { ReactNode } from "react";
import type { SlideDef } from "./kit";
import { Browser, Btn, Cap, cont, def, Dbl, FlexDiagram, FX, itm, Lab, S, Arrow } from "./kit5";
import { Hero, Nav, QBottom, QHero, QNav } from "./b7-mocks";
import { opener } from "./b7-flex-a";

const JC = ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"];
const AI = ["stretch", "flex-start", "flex-end", "center", "baseline"];
const four = (h: number) => [
  { w: 56, h: h * 0.6 },
  { w: 56, h: h },
  { w: 56, h: h * 0.75 },
  { w: 56, h: h * 0.3 },
];

const jOpener = opener(
  "flexbox",
  "Justify content",
  "justify-content",
  ["flex-container-size", "justify-property", "justify-values", "justify-shifting-axis"],
  <AlignHorizontalSpaceBetween size={50} />,
  "light",
);

/* 389 */
const spacing = def("Aligning and spacing", (n) => (
  <S
    n={n}
    title="Aligning and spacing"
    lead="Flexbox offers a powerful way to space and align content."
  >
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="podclean.app" h={520}>
        <Nav box items brand="Podclean" links={[]} right={["Features", "Pricing", "Login"]} />
        <Hero
          head="Stop wasting hours editing your podcast"
          sub="Podclean is an AI that removes filler sounds, stuttering and mouth sounds from your audio."
          buttons={["Try it out"]}
          logos={false}
          mt={40}
        />
      </Browser>
      <Lab x={330} y={176} c={FX.red}>
        simple to align and create space
      </Lab>
    </div>
  </S>
));

/* 390 */
const containerSize = def("Flex container size", (n) => (
  <S
    n={n}
    title="Flex container size"
    lead="Understanding a flex container's dimensions is essential for visualising how flex items will be positioned."
  >
    <div className="relative mt-4 grid grid-cols-2 gap-12" style={{ width: 1500 }}>
      <div className="relative">
        <div className="text-[36px] font-bold" style={{ color: "#b197fc" }}>
          General block container
        </div>
        <div className="relative mt-6" style={{ height: 330 }}>
          <div
            style={{ width: 640, height: 250, border: `3px solid ${FX.gray}` }}
            className="absolute left-0 top-0"
          />
          <div className="absolute left-0 top-0" style={{ width: 640 }}>
            <FlexDiagram w={620} items={four(100)} axes={false} extraH={0} />
          </div>
          <Lab x={20} y={262} c={FX.red} size={22}>
            height determined by flex items
          </Lab>
          <Lab x={450} y={262} c={FX.orange} size={22}>
            no space
          </Lab>
          <Dbl x={30} y={150} len={560} c={FX.orange} />
          <Lab x={120} y={295} c={FX.red} size={22}>
            block element extends full width of container
          </Lab>
        </div>
      </div>
      <div className="relative">
        <div className="text-[36px] font-bold" style={{ color: "#b197fc" }}>
          Container with a set width or height
        </div>
        <div className="relative mt-6" style={{ height: 330 }}>
          <div
            style={{ width: 640, height: 250, border: `3px solid ${FX.gray}` }}
            className="absolute left-0 top-0"
          />
          <div className="absolute left-0 top-0">
            <FlexDiagram w={440} h={180} items={four(100)} axes={false} extraH={0} />
          </div>
          <Lab x={470} y={20} c={FX.red} size={22}>
            height set
          </Lab>
          <Lab x={150} y={265} c={FX.red} size={22}>
            width set
          </Lab>
          <Lab x={320} y={150} c={FX.orange} size={22}>
            space
          </Lab>
        </div>
      </div>
    </div>
  </S>
));

/* 391 */
const jcStart = def("justify-content", (n) => (
  <S n={n} title="Justify content" lead="Sets how flex items are positioned along the main axis.">
    <div className="relative" style={{ width: 1500, height: 480 }}>
      <Lab x={20} y={6} c={FX.red} size={22}>
        set on flex container
      </Lab>
      <div className="absolute" style={{ left: 360, top: 0 }}>
        <Cap prop="justify-content" value="flex-start" size={30} />
      </div>
      <div className="absolute" style={{ left: 0, top: 60 }}>
        <FlexDiagram
          w={1200}
          h={220}
          items={[
            { w: 120, h: 120 },
            { w: 120, h: 200 },
            { w: 120, h: 160 },
            { w: 120, h: 70 },
          ]}
          mainLabel
          extraH={110}
        />
      </div>
      <Lab x={560} y={370} c={FX.green}>
        flex items
      </Lab>
      <Lab x={880} y={30} c={FX.purple} size={22}>
        flex container
      </Lab>
    </div>
  </S>
));

/* 392 */
const jcValues = def("justify-content values", (n) => (
  <S n={n} title="Justify content values" lead="">
    <div className="relative grid grid-cols-2 gap-x-6" style={{ width: 1500, marginTop: -10 }}>
      {JC.map((v) => (
        <div key={v} className="relative">
          <FlexDiagram
            w={580}
            h={90}
            justify={v}
            align="center"
            items={[
              { w: 50, h: 56 },
              { w: 50, h: 80 },
              { w: 50, h: 64 },
              { w: 50, h: 36 },
            ]}
            title={`justify-content: ${v}`}
            extraH={100}
          />
          {v === "flex-start" && (
            <Lab x={420} y={6} c={FX.red} size={20}>
              default value
            </Lab>
          )}
        </div>
      ))}
    </div>
  </S>
));

/* 393 */
const jcShift = def("justify-content & shifting main axis", (n) => (
  <S
    n={n}
    title="Justify content & shifting the main axis"
    lead="Justify content always acts on the main axis, even when shifted."
  >
    <div className="relative mt-4 flex gap-24" style={{ width: 1500, height: 440 }}>
      <FlexDiagram
        w={560}
        h={110}
        justify="center"
        align="center"
        items={[
          { w: 50, h: 50 },
          { w: 50, h: 80 },
          { w: 50, h: 64 },
          { w: 50, h: 30 },
        ]}
        title="flex-direction: row"
        extraH={100}
      />
      <div className="relative">
        <FlexDiagram
          w={420}
          h={280}
          dir="column"
          justify="center"
          align="flex-start"
          items={[
            { w: 40, h: 50 },
            { w: 80, h: 50 },
            { w: 60, h: 50 },
            { w: 30, h: 50 },
          ]}
          title="flex-direction: column"
          extraH={100}
        />
      </div>
    </div>
  </S>
));

/* 394 */
const jcShift2 = def("Spacing on the shifted main axis", (n) => (
  <S n={n} title="Spacing on the shifted main axis" lead="">
    <div className="relative grid grid-cols-2 gap-12" style={{ width: 1500, marginTop: -20 }}>
      <div className="relative">
        <div className="text-[30px] font-bold" style={{ color: "#b197fc" }}>
          General block container
        </div>
        <FlexDiagram
          w={440}
          dir="column"
          justify="center"
          align="flex-start"
          items={[
            { w: 40, h: 50 },
            { w: 80, h: 50 },
            { w: 60, h: 50 },
            { w: 30, h: 50 },
          ]}
          title="flex-direction: column"
          extraH={100}
        />
        <Lab x={20} y={360} c={FX.green} size={22}>
          justify-content: center;
        </Lab>
        <Lab x={20} y={395} c={FX.red} size={20} w={560}>
          different values have no effect on placement as there is no space
        </Lab>
      </div>
      <div className="relative">
        <div className="text-[30px] font-bold" style={{ color: "#b197fc" }}>
          Container with a set height
        </div>
        <FlexDiagram
          w={440}
          h={300}
          dir="column"
          justify="center"
          align="flex-start"
          items={[
            { w: 40, h: 50 },
            { w: 80, h: 50 },
            { w: 60, h: 50 },
            { w: 30, h: 50 },
          ]}
          title="flex-direction: column"
          extraH={100}
        />
        <Lab x={20} y={440} c={FX.green} size={22}>
          justify-content: center;
        </Lab>
        <Lab x={20} y={475} c={FX.red} size={20} w={560}>
          different values have an effect as there is space
        </Lab>
      </div>
    </div>
  </S>
));

/* guidance mocks */
const darkWrap = (children: ReactNode) => (
  <div style={{ background: "#0b1020", height: "100%", color: "#f1f3f5" }}>{children}</div>
);

const jcNav = def("justify-content guidance — nav", (n) => (
  <S n={n} title="Justify content guidance" lead="Often used to align and space navigation bars.">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="homeflow.app" h={520}>
        {darkWrap(
          <>
            <Nav
              dark
              box
              items
              brand="Homeflow"
              links={["Platform", "Solutions", "Pricing", "Docs"]}
              right={["Login", "Start today"]}
            />
            <div className="mt-24 text-center text-[56px] font-extrabold leading-tight">
              Automation for
              <br />
              business and home
            </div>
          </>,
        )}
      </Browser>
      <Lab x={560} y={150} c={FX.green}>
        flex items
      </Lab>
      <Lab x={40} y={150} c={FX.purple}>
        flex container
      </Lab>
      <Arrow x={20} y={92} len={1460} c={FX.red} />
      <Lab x={1360} y={150} c={FX.red}>
        main axis
      </Lab>
    </div>
  </S>
));

const jcSections = def("justify-content guidance — sections", (n) => (
  <S n={n} title="Justify content guidance" lead="Can be used to align entire sections.">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="roadmapr.app" h={520}>
        <Nav brand="Roadmapr" right={["Sign in", "Start free trial"]} />
        <div
          style={{
            ...cont(),
            margin: "20px 60px 0",
            padding: 14,
            display: "flex",
            gap: 18,
            height: 320,
            justifyContent: "space-between",
          }}
        >
          <div style={{ ...itm(), flex: 1, padding: 24, color: "#212529" }}>
            <div className="text-[40px] font-extrabold leading-tight">
              Supercharge product teams with AI
            </div>
            <div className="mt-3 text-[18px]">
              Collect feedback at scale, rank ideas, and ship what customers need.
            </div>
          </div>
          <div style={{ ...itm(), flex: 1, background: "#74c0fc55", borderColor: FX.green }} />
        </div>
      </Browser>
      <Lab x={60} y={470} c={FX.purple}>
        flex container
      </Lab>
      <Lab x={620} y={476} c={FX.green}>
        flex items
      </Lab>
      <Arrow x={40} y={290} len={1420} c={FX.red} />
      <Lab x={1330} y={310} c={FX.red}>
        main axis
      </Lab>
    </div>
  </S>
));

const jcSections2 = def("justify-content guidance — stacked sections", (n) => (
  <S n={n} title="Justify content guidance" lead="Can be used to align entire sections.">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="retainly.app" h={520}>
        <div className="px-10 pt-4 text-center text-[16px] text-[#868e96]">
          Don't reinvent the wheel. Adopt proven retention strategies.
        </div>
        <div
          style={{
            ...cont(),
            margin: "16px auto 0",
            width: 720,
            padding: 12,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            height: 380,
          }}
        >
          {["Reduce churn", "Gain customer health score"].map((t) => (
            <div key={t} style={{ ...itm(), flex: 1, padding: 20, color: "#212529" }}>
              <div className="text-[28px] font-extrabold">{t}</div>
              <div className="mt-2 text-[16px]">
                Find at-risk accounts early and act before they leave.
              </div>
            </div>
          ))}
        </div>
      </Browser>
      <Lab x={60} y={130} c={FX.purple}>
        flex container
      </Lab>
      <Lab x={60} y={300} c={FX.green}>
        flex items
      </Lab>
      <Arrow x={1160} y={100} len={290} dir="d" c={FX.red} />
      <Lab x={1130} y={400} c={FX.red}>
        main axis
      </Lab>
    </div>
  </S>
));

const jcSimple = def("justify-content guidance — simple components", (n) => (
  <S
    n={n}
    title="Justify content guidance"
    lead="Often used for spacing and alignment of simple one-dimensional components."
  >
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="taskdesk.app" h={520}>
        <div className="mt-20 flex justify-center">
          <div style={{ ...cont(), display: "flex", gap: 14, padding: 12, alignItems: "center" }}>
            <div
              style={{ ...itm(), width: 90, height: 90, borderRadius: 18, background: "#7950f2aa" }}
            />
            <div style={{ ...itm(), fontSize: 72, fontWeight: 800, padding: "0 24px" }}>
              Projects
            </div>
          </div>
        </div>
        <div className="mt-6 text-center text-[44px] font-extrabold">AI does the work</div>
      </Browser>
      <Lab x={120} y={150} c={FX.purple}>
        flex container
      </Lab>
      <Lab x={120} y={250} c={FX.green}>
        flex items
      </Lab>
      <Arrow x={480} y={208} len={720} c={FX.red} />
      <Lab x={1210} y={196} c={FX.red}>
        main axis
      </Lab>
    </div>
  </S>
));

const jcLogos = def("justify-content guidance — logos", (n) => (
  <S
    n={n}
    title="Justify content guidance"
    lead="Often used for spacing and alignment of simple one-dimensional components."
  >
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="formly.app" h={520}>
        <Nav brand="Formly" right={["Log in", "Book a demo", "Get started"]} />
        <div className="mt-16 text-center text-[22px]">
          Over <b>1 million+</b> forms served
        </div>
        <div
          style={{
            ...cont(),
            margin: "14px 140px 0",
            padding: 10,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {["Northwind", "SECURE", "SHIFT", "Brightloop", "SoFi+", "Taylor", "SHARP"].map((x) => (
            <span
              key={x}
              style={{ ...itm(), padding: "8px 16px", fontWeight: 800, color: "#868e96" }}
            >
              {x}
            </span>
          ))}
        </div>
        <div className="mt-14 text-center text-[36px] font-extrabold">Built for your use case</div>
      </Browser>
      <Lab x={150} y={330} c={FX.purple}>
        flex container
      </Lab>
      <Lab x={620} y={330} c={FX.green}>
        flex items
      </Lab>
      <Arrow x={100} y={290} len={1300} c={FX.red} />
      <Lab x={1410} y={278} c={FX.red}>
        main axis
      </Lab>
    </div>
  </S>
));

const qNavSB = def("Fernly homepage — space-between", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QNav box items />
        <QHero mt={90} />
      </Browser>
      <Lab x={500} y={150} c={FX.orange}>
        ← space-between →
      </Lab>
      <Lab x={80} y={150} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1120} y={150} c={FX.green} size={22}>
        flex items
      </Lab>
      <Arrow x={60} y={94} len={1380} c={FX.red} />
      <Lab x={1360} y={150} c={FX.red} size={22}>
        main axis
      </Lab>
    </div>
  </S>
));

const qFooterNo = def("Fernly homepage — footer", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QBottom footer footerRows mt={30} footerGap={2} />
      </Browser>
      <Lab x={330} y={410} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1120} y={380} c={FX.green} size={22}>
        flex items
      </Lab>
      <Arrow x={760} y={330} len={170} dir="d" c={FX.red} />
      <Lab x={780} y={450} c={FX.red} size={22}>
        main axis (column)
      </Lab>
      <Lab x={1120} y={440} c={FX.orange} size={22}>
        no space
      </Lab>
    </div>
  </S>
));

/* ---------------- ALIGN ITEMS ---------------- */
const aOpener = opener(
  "flexbox",
  "Align items",
  "align-items",
  ["align-items-property", "align-items-values", "align-shifting-axis"],
  <MoveVertical size={50} />,
);

const aStretch = def("align-items", (n) => (
  <S n={n} title="Align items" lead="Sets how flex items are positioned along the cross axis.">
    <div className="relative" style={{ width: 1500, height: 480 }}>
      <Lab x={20} y={6} c={FX.red} size={22}>
        set on flex container
      </Lab>
      <div className="absolute" style={{ left: 380, top: 0 }}>
        <Cap prop="align-items" value="stretch" size={30} />
      </div>
      <Lab x={900} y={6} c={FX.red} size={22}>
        default value
      </Lab>
      <div className="absolute" style={{ left: 0, top: 60 }}>
        <FlexDiagram
          w={1200}
          h={240}
          items={[
            { w: 120, h: 120 },
            { w: 120, h: 220 },
            { w: 120, h: 160 },
            { w: 120, h: 70 },
          ]}
          mainLabel
          crossLabel
          extraH={110}
        />
      </div>
      <Lab x={30} y={400} c={FX.green} size={22}>
        flex items (children)
      </Lab>
      <Lab x={900} y={30} c={FX.purple} size={22}>
        flex container (parent)
      </Lab>
    </div>
  </S>
));

const aValuesNo = def("align-items values — no height", (n) => (
  <S
    n={n}
    title="Align items values"
    lead="When no height is set on the container its height is set by the height of the tallest flex item."
  >
    <div className="relative grid grid-cols-2 gap-x-8" style={{ width: 1500, marginTop: -10 }}>
      {AI.map((v) => (
        <div key={v} className="relative">
          <FlexDiagram
            w={560}
            align={v}
            justify="flex-start"
            items={[
              { w: 50, h: 56 },
              { w: 50, h: 96 },
              { w: 50, h: 70 },
              { w: 50, h: 34 },
            ]}
            title={`align-items: ${v}`}
            extraH={90}
          />
        </div>
      ))}
    </div>
  </S>
));

const aValuesH = def("align-items values — height set", (n) => (
  <S
    n={n}
    title="Align items values"
    lead="When height is set on the container there is additional space for items to move."
  >
    <div className="relative grid grid-cols-2 gap-x-8" style={{ width: 1500, marginTop: -10 }}>
      {AI.map((v) => (
        <div key={v} className="relative">
          <FlexDiagram
            w={560}
            h={140}
            align={v}
            justify="flex-start"
            items={[
              { w: 50, h: 56 },
              { w: 50, h: 96 },
              { w: 50, h: 70 },
              { w: 50, h: 34 },
            ]}
            title={`align-items: ${v}`}
            extraH={90}
          />
        </div>
      ))}
    </div>
  </S>
));

const colItems = [
  { w: 60, h: 36 },
  { w: 60, h: 36 },
  { w: 60, h: 36 },
  { w: 60, h: 36 },
];
const aShiftNo = def("align-items & shifting — no height", (n) => (
  <S
    n={n}
    title="Align items & shifting the main axis"
    lead="With flex-direction: column and no height, the container's height is the sum of the items' heights and justify-content has no impact."
  >
    <div className="relative grid grid-cols-4 gap-4" style={{ width: 1500, marginTop: -10 }}>
      {["stretch", "flex-end", "flex-start", "center"].map((v) => (
        <FlexDiagram
          key={v}
          w={300}
          dir="column"
          align={v}
          items={colItems}
          title={`align-items: ${v}`}
          extraH={90}
          axes
        />
      ))}
    </div>
  </S>
));

const aShiftH = def("align-items & shifting — height set", (n) => (
  <S
    n={n}
    title="Align items & shifting the main axis"
    lead="When height is set on the container there can be additional space, so justify-content will have an impact."
  >
    <div className="relative grid grid-cols-4 gap-4" style={{ width: 1500, marginTop: -10 }}>
      {["stretch", "flex-end", "flex-start", "center"].map((v) => (
        <FlexDiagram
          key={v}
          w={300}
          h={260}
          dir="column"
          align={v}
          items={colItems}
          title={`align-items: ${v}`}
          extraH={90}
          axes
        />
      ))}
    </div>
  </S>
));

const aNav = def("align-items guidance — nav", (n) => (
  <S n={n} title="Align items guidance" lead="Commonly used on navigation menus and footers.">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="cuffly.app" h={520}>
        <Nav
          box
          items
          brand="Cuffly"
          links={["Blog", "Company", "Pricing", "Support"]}
          right={["Sign in", "Sign up"]}
          pad="26px 40px"
        />
        <div className="mt-20 px-24 text-[48px] font-extrabold leading-tight">
          Forecasting for
          <br />
          freelancers
        </div>
      </Browser>
      <Arrow x={20} y={110} len={1460} c={FX.red} />
      <Arrow x={760} y={64} len={70} dir="d" c={FX.orange} />
      <Lab x={780} y={176} c={FX.orange}>
        cross axis
      </Lab>
      <Lab x={1360} y={176} c={FX.red}>
        main axis
      </Lab>
      <Lab x={60} y={176} c={FX.orange}>
        center
      </Lab>
    </div>
  </S>
));

const aEnd = def("align-items guidance — flex-end", (n) => (
  <S n={n} title="Align items guidance" lead="Positioning items inside a component in a flex row.">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="assemblr.app" h={520}>
        <div className="mx-24 mt-20 text-[16px] font-bold text-[#0ca678]">HOW TO GET STARTED</div>
        <div
          style={{
            ...cont(),
            margin: "8px 96px 0",
            padding: 10,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            width: 800,
          }}
        >
          <div
            style={{
              ...itm(),
              padding: 10,
              fontSize: 36,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#212529",
            }}
          >
            Zero assembly or engineering projects required.
          </div>
          <Btn style={{ ...itm(FX.green), background: "#0ca678", color: "#fff" }}>Get started</Btn>
        </div>
      </Browser>
      <Lab x={900} y={130} c={FX.orange}>
        cross axis
      </Lab>
      <Lab x={1030} y={250} c={FX.red}>
        flex-end
      </Lab>
      <Arrow x={96} y={250} len={900} c={FX.red} />
    </div>
  </S>
));

const aCenter = def("align-items guidance — center", (n) => (
  <S n={n} title="Align items guidance" lead="Positioning items inside a component in a flex row.">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="filterly.app" h={520}>
        <div className="mx-32 mt-16">
          <div
            style={{
              ...cont(),
              width: 640,
              padding: 12,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{ ...itm(), width: 140, height: 140, borderRadius: "50%", background: "#111" }}
            />
            <div style={{ ...itm(), fontSize: 80, fontWeight: 800, padding: "0 20px" }}>filter</div>
          </div>
        </div>
      </Browser>
      <Lab x={780} y={140} c={FX.orange}>
        center
      </Lab>
      <Lab x={780} y={260} c={FX.red}>
        cross axis · center
      </Lab>
    </div>
  </S>
));

const qNavCenter = def("Fernly homepage — nav center", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QNav box items />
        <QHero mt={90} />
      </Browser>
      <Lab x={80} y={150} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1200} y={150} c={FX.green} size={22}>
        flex items
      </Lab>
      <Lab x={500} y={150} c={FX.orange} size={22}>
        center
      </Lab>
      <Arrow x={760} y={64} len={80} dir="d" c={FX.orange} />
      <Arrow x={60} y={90} len={1380} c={FX.red} />
    </div>
  </S>
));

const qFooterCenter = def("Fernly homepage — footer center", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QBottom footer footerRows mt={30} footerGap={2} />
      </Browser>
      <Lab x={330} y={400} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1120} y={380} c={FX.green} size={22}>
        flex items
      </Lab>
      <Lab x={1120} y={440} c={FX.orange} size={22}>
        align-items: center
      </Lab>
      <Arrow x={300} y={350} len={900} c={FX.orange} />
    </div>
  </S>
));

export const BATCH7_B: SlideDef[] = [
  jOpener,
  spacing,
  containerSize,
  jcStart,
  jcValues,
  jcShift,
  jcShift2,
  jcNav,
  jcSections,
  jcSections2,
  jcSimple,
  jcLogos,
  qNavSB,
  qFooterNo,
  aOpener,
  aStretch,
  aValuesNo,
  aValuesH,
  aShiftNo,
  aShiftH,
  aNav,
  aEnd,
  aCenter,
  qNavCenter,
  qFooterCenter,
];

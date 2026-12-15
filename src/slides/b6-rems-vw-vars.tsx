import type { ReactNode } from "react";
import { Calculator, Type, Variable, MonitorSmartphone } from "lucide-react";
import { Chip, Panel, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";
import { Note, SiteMock } from "./kit4";

const MOD = "css-box-model";
const RED = "#ff6b6b";
const GREEN = "#51cf66";
const BLUE = "#74c0fc";
const PURPLE = "#cc5de8";

/** Code in a dark panel with a relative frame for annotations. */
function CodeBox({
  code,
  w,
  h,
  size = 34,
  title,
  children,
}: {
  code: string;
  w: number;
  h: number;
  size?: number;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative" style={{ width: w, height: h + 44 }}>
      <Panel title={title} className="dk" style={{ width: w, height: h + 44 }}>
        <div className="p-8">
          <CodeX code={code} size={size} />
        </div>
      </Panel>
      <div className="absolute inset-0" style={{ transform: "translateY(44px)" }}>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------ REMS ------------------------------ */
const remWhat: SlideDef = {
  title: "Rems",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Relative to the root element's font-size and are the key ingredient for creating responsive webpages."
      >
        Rems
      </Title>
      <div className="mt-10 flex items-start gap-16">
        <CodeBox title="index.html" code={'<!DOCTYPE html>\n<html lang="en">'} w={620} h={230}>
          <Note x={20} y={250} color={RED}>
            root element = 16px
          </Note>
        </CodeBox>
        <CodeBox
          title="rems.css"
          size={32}
          code={"a {\n  font-size: 2rem;\n  padding: 0.5rem;\n  margin-bottom: 3rem;\n}"}
          w={700}
          h={330}
        >
          <Note x={20} y={350} color={RED}>
            2 × 16px = 32px · 0.5 × 16px = 8px · 3 × 16px = 48px
          </Note>
        </CodeBox>
      </div>
    </Slide>
  ),
};

const remBase: SlideDef = {
  title: "Rems — base 10px",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Working with a base 10px for rem units makes it simpler when thinking about sizing elements."
      >
        Rems
      </Title>
      <div className="mt-10">
        <CodeBox title="base.css" code={"html {\n  font-size: 10px;\n}"} w={640} h={250}>
          <Note x={20} y={270} color={RED}>
            fixed at 10px · 1rem = 10px
          </Note>
        </CodeBox>
      </div>
    </Slide>
  ),
};

const remScale: SlideDef = {
  title: "Rems — 62.5%",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Working with a base 10px for rem units makes it simpler when thinking about sizing elements."
      >
        Rems
      </Title>
      <div className="mt-10 flex items-start gap-16">
        <div style={{ opacity: step === 0 ? 1 : 0.4 }}>
          <CodeBox title="fixed.css" code={"html {\n  font-size: 10px;\n}"} w={560} h={250}>
            <Note x={20} y={270} color={RED}>
              fixed at 10px · 1rem = 10px
            </Note>
          </CodeBox>
        </div>
        <div style={{ opacity: step === 1 ? 1 : 0.4 }}>
          <CodeBox title="scalable.css" code={"html {\n  font-size: 62.5%;\n}"} w={560} h={250}>
            <Note x={20} y={270} color={RED} w={540}>
              this will scale if the user updates their browser font-size
            </Note>
          </CodeBox>
        </div>
      </div>
      <div
        className="mono mt-40 flex gap-24 text-[30px] font-bold"
        style={{ opacity: step === 1 ? 1 : 0.3, color: PURPLE }}
      >
        <span>medium: 62.5% × 16px = 10px</span>
        <span>very large: 62.5% × 24px = 15px</span>
      </div>
    </Slide>
  ),
};

const remGuide: SlideDef = {
  title: "Rems guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Rems are commonly used on font-size, margins and paddings to create fully responsive webpages."
      >
        Rems guidance
      </Title>
      <div className="mt-6 flex items-start gap-12">
        <Win url="heytaco.app" style={{ width: 880, height: 470 }}>
          <div className="relative h-full overflow-hidden bg-white">
            <SiteMock
              w={880}
              col={760}
              brand="Heytaco"
              accent="#e8590c"
              nav={[]}
              cta="Try it free"
              center
              head={
                <span style={{ fontSize: 40 }}>Build stronger, connected, more engaged teams</span>
              }
              sub="Brings people together and helps teams recognize each other."
              buttons={["Get started"]}
            />
          </div>
        </Win>
        <Win url="heytaco.app" style={{ width: 400, height: 470 }}>
          <div className="relative h-full overflow-hidden bg-white">
            <SiteMock
              w={400}
              col={380}
              brand="Heytaco"
              accent="#e8590c"
              nav={[]}
              cta="Try"
              center
              head={<span style={{ fontSize: 30 }}>Build stronger, connected teams</span>}
              buttons={["Get started"]}
            />
          </div>
        </Win>
        <div className="flex flex-col gap-4 pt-10">
          <Chip kind="solid">padding reduces</Chip>
          <Chip kind="solid">font-size reduces</Chip>
        </div>
      </div>
    </Slide>
  ),
};

/* ------------------------------ EMS ------------------------------ */
const emWhat: SlideDef = {
  title: "Ems",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <div className="flex items-center gap-6">
        <Chip kind="soft">not as frequently used as rems</Chip>
      </div>
      <Title size="md" lead="A relative unit that is more context specific compared to rems.">
        Ems
      </Title>
      <div className="mt-14 grid grid-cols-2 gap-16">
        {[
          {
            t: "Typography",
            d: "relative to the font-size of the parent",
            l: ["font-size", "line-height", "letter-spacing"],
          },
          {
            t: "Other properties",
            d: "relative to the font-size of the element itself",
            l: ["width", "height", "margin", "padding"],
          },
        ].map((c) => (
          <div key={c.t} className="panel dk flex flex-col items-center gap-4 !p-10">
            <span className="text-[44px] font-bold" style={{ color: PURPLE }}>
              {c.t}
            </span>
            <span className="text-[30px] opacity-70">{c.d}</span>
            {c.l.map((x) => (
              <span key={x} className="mono text-[32px]" style={{ color: BLUE }}>
                {x}
              </span>
            ))}
          </div>
        ))}
      </div>
    </Slide>
  ),
};

const emGuide: SlideDef = {
  title: "Ems guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <div className="flex items-center gap-6">
        <Chip kind="soft">using rems will make little difference</Chip>
      </div>
      <Title
        size="md"
        lead="Ems provide a higher level of precision for styling smaller components as sizing is based on font-size of the element itself."
      >
        Ems guidance
      </Title>
      <div className="relative mt-4" style={{ width: 1500, height: 480 }}>
        <Win url="tallyly.app" style={{ width: 1500, height: 480 }}>
          <div className="relative overflow-hidden" style={{ width: 1500, height: 430 }}>
            <SiteMock
              brand="Tallyly"
              accent="#e8590c"
              art="dash"
              head={<span style={{ fontSize: 56 }}>Never be closing.</span>}
              sub="Companies rely on Tallyly to streamline the month-end close."
              buttons={["Start for free"]}
              outlineButtons
              buttonNote="button padding based on font-size"
            />
          </div>
        </Win>
      </div>
    </Slide>
  ),
};

/* ------------------------------ SUMMARY CARDS ------------------------------ */
function Group({ t, items, c }: { t: string; items: string[]; c?: string }) {
  return (
    <div
      className="panel dk flex flex-col items-center gap-1 !px-6 !py-3"
      style={{ minWidth: 250 }}
    >
      <span className="text-[32px] font-bold" style={{ color: PURPLE }}>
        {t}
      </span>
      {items.map((x) => (
        <span key={x} className="text-[24px] leading-tight opacity-80" style={{ color: c }}>
          {x}
        </span>
      ))}
    </div>
  );
}

function Summary({ n, full }: { n: number; full: boolean }) {
  return (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Summary card">
        CSS units
      </Title>
      <div className="mt-6 flex items-start gap-10">
        <div className="flex flex-col gap-3">
          <Chip kind="good">more commonly used</Chip>
          <div
            className="flex items-start gap-4 p-4"
            style={{ border: `4px solid ${GREEN}`, borderRadius: 12 }}
          >
            <Group
              t="Pixels"
              items={[
                "Border radius",
                "Border",
                "Letter spacing",
                "Logo and icons",
                "Max-width",
                "Shadows",
              ]}
            />
            <div className="flex flex-col gap-4">
              <Group t="Percentages" items={["Main containers", "Images", "Border radius"]} />
              <Group t="Rems" items={["Text", "Margin", "Padding"]} />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Chip kind="solid">used for specific cases</Chip>
          <div
            className="flex flex-col gap-3 p-4"
            style={{ border: `4px solid ${RED}`, borderRadius: 12 }}
          >
            <Group t="Ems" items={["Margin", "Padding"]} />
            {full && (
              <>
                <Group t="vh" items={["Section height"]} />
                <Group t="vw" items={["Text"]} />
              </>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-24">
          <Chip kind="soft">rems are fine for ems cases</Chip>
          {full && (
            <>
              <Chip kind="soft">vh: design dependent</Chip>
              <Chip kind="soft">vw: not common</Chip>
            </>
          )}
        </div>
      </div>
    </Slide>
  );
}

const sumA: SlideDef = {
  title: "CSS units summary (ems)",
  steps: 1,
  render: (_s, n) => <Summary n={n} full={false} />,
};
const sumB: SlideDef = {
  title: "CSS units summary (complete)",
  steps: 1,
  render: (_s, n) => <Summary n={n} full />,
};

/* ------------------------------ QUILL ------------------------------ */
const quillRem: SlideDef = {
  title: "Quill homepage — rems",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="quill-homepage" n={n}>
      <Title size="md" lead="Convert the Quill homepage to relative units.">
        Quill homepage
      </Title>
      <div className="relative mt-6" style={{ width: 1500, height: 572 }}>
        <Win url="quill.app" style={{ width: 1500, height: 572 }}>
          <div className="relative" style={{ width: 1500, height: 520 }}>
            <SiteMock
              brand="Quill"
              accent="#4c6ef5"
              nav={[]}
              cta="Register"
              center
              head={<span style={{ fontSize: 64 }}>Mindful living for the digital world</span>}
              sub="The ultimate bullet journal app to document, reflect, and embrace your personal journey"
              buttons={["Get Started", "Learn More"]}
              art="none"
            />
          </div>
        </Win>
        <Note x={40} y={380} color={RED}>
          all margin changed to rem
        </Note>
        <Note x={1020} y={150} color={RED}>
          all font-size changed to rem
        </Note>
        <Note x={1060} y={420} color={RED}>
          all padding changed to rem
        </Note>
      </div>
    </Slide>
  ),
};

/* ------------------------------ VW & VH ------------------------------ */
const vOpener: SlideDef = {
  title: "vw & vh",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="vw & vh"
      selector="vw-vh"
      items={["what-are-vw-vh", "vw-vh-guidance"]}
      icon={<MonitorSmartphone size={50} />}
    />
  ),
};

function Viewport({ bw, bh, vhV, vwV }: { bw: number; bh: number; vhV: number; vwV: number }) {
  const k = 720 / bw;
  const W = bw * k;
  const H = bh * k;
  const ew = W * 0.5;
  const eh = H * 0.8;
  const lbl = "mono absolute text-[26px] font-bold";
  return (
    <div className="relative" style={{ width: 1500, height: 480 }}>
      <span className={lbl} style={{ left: 0, top: 0, color: "#adb5bd" }}>
        browser
      </span>
      <div
        className="absolute"
        style={{ left: 120, top: 40, width: W, height: H, border: "4px solid #868e96" }}
      >
        <div
          className="absolute left-0 top-0"
          style={{ width: ew, height: eh, background: "#c92a2a99", border: `4px solid ${RED}` }}
        />
      </div>
      <span className={lbl} style={{ left: 120 + W / 2 - 50, top: 40 + H + 8, color: "#adb5bd" }}>
        {bw}px
      </span>
      <span className={lbl} style={{ left: 120 + W + 16, top: 40 + H - 30, color: "#adb5bd" }}>
        {bh}px
      </span>
      <span className={lbl} style={{ left: 120 + W + 16, top: 40 + eh / 2 - 40, color: RED }}>
        80vh = {bh} × 80% = {vhV}px
      </span>
      <span className={lbl} style={{ left: 120, top: 40 + H + 48, color: RED }}>
        50vw = {bw} × 50% = {vwV}px
      </span>
    </div>
  );
}

const vDiagram: SlideDef = {
  title: "vh and vw",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="View height (vh) & view width (vw) are units that are a percentage of the browser's visible window."
      >
        vh and vw
      </Title>
      <div className="mt-8">
        {step === 0 ? (
          <Viewport bw={3000} bh={1800} vhV={1440} vwV={1500} />
        ) : (
          <Viewport bw={2200} bh={1000} vhV={800} vwV={1100} />
        )}
      </div>
    </Slide>
  ),
};

const vhGuide: SlideDef = {
  title: "vh and vw guidance — vh",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="vh can be used on hero sections in conjunction with min-height so content is always above the fold."
      >
        vh and vw guidance
      </Title>
      <div className="relative mt-6" style={{ width: 1500, height: 560 }}>
        <Win url="wordwise.app" style={{ width: 1500, height: 560 }}>
          <div className="relative overflow-hidden" style={{ width: 1500, height: 508 }}>
            <SiteMock
              brand="Wordwise"
              accent="#2f9e44"
              art="people"
              nav={[]}
              cta="I already have an account"
              head={
                <span style={{ fontSize: 52 }}>
                  The free, fun, effective way to learn a language
                </span>
              }
              buttons={["Get started"]}
            />
            <div
              className="absolute left-3 top-2 bottom-2"
              style={{ width: 8, background: RED, borderRadius: 4 }}
            />
          </div>
        </Win>
        <Note x={720} y={120} color={RED} w={420}>
          one of the few instances we set height on a main section
        </Note>
        <Note x={20} y={420} color={RED}>
          100vh
        </Note>
      </div>
    </Slide>
  ),
};

const vwGuide: SlideDef = {
  title: "vh and vw guidance — vw",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="vw can be useful for creating responsive text when it is a main standalone element and not confined within a container."
      >
        vh and vw guidance
      </Title>
      <div className="relative mt-6" style={{ width: 1500, height: 560 }}>
        <Win url="masonstudio.app" style={{ width: 1500, height: 560 }}>
          <div
            className="relative overflow-hidden bg-white"
            style={{ width: 1500, height: 508, color: "#111" }}
          >
            <div
              className="absolute font-extrabold leading-[0.9]"
              style={{ left: 40, top: 40, fontSize: 190, letterSpacing: -6 }}
            >
              TYPE
              <br />
              SPECIMEN
            </div>
            <div
              className="absolute right-10 bottom-10 grid place-items-center rounded-full bg-[#ff4d1c] text-[18px] font-bold text-white"
              style={{ width: 130, height: 130 }}
            >
              MAILING LIST
            </div>
          </div>
        </Win>
        <Note x={900} y={120} color={RED}>
          text fully responsive
        </Note>
      </div>
    </Slide>
  ),
};

/* ------------------------------ FUNCTIONS / VARIABLES ------------------------------ */
const fnOpener: SlideDef = {
  title: "CSS functions",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="CSS functions"
      selector="css-functions"
      items={["css-variables", "css-calculations"]}
      icon={<Calculator size={50} />}
    />
  ),
};

const varOpener: SlideDef = {
  title: "CSS variables",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module="css-functions"
      parent="CSS Functions"
      title="CSS variables"
      selector="css-variables"
      items={["set-css-variables", "root-pseudo-class"]}
      icon={<Variable size={50} />}
    />
  ),
};

const varWhat: SlideDef = {
  title: "CSS variables — defining and using",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="css-functions" n={n}>
      <div className="flex items-center gap-4">
        <Chip kind="soft">also known as custom properties</Chip>
      </div>
      <Title
        size="md"
        lead="Allows us to store values to make it easier to maintain consistency and more easily make global style changes."
      >
        CSS variables
      </Title>
      <div className="mt-10 grid grid-cols-2 gap-12">
        <div
          className="panel dk flex flex-col gap-6 !p-8"
          style={{ opacity: step === 0 ? 1 : 0.4 }}
        >
          <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
            Defining a variable
          </span>
          <CodeX size={38} code={"--primary: #339af0;"} />
          <Chip kind="solid">double dashes set the variable</Chip>
          <Chip kind="soft">--primary = name · #339af0 = stored value</Chip>
        </div>
        <div
          className="panel dk flex flex-col gap-6 !p-8"
          style={{ opacity: step === 1 ? 1 : 0.4 }}
        >
          <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
            Using a variable
          </span>
          <CodeX size={31} code={"background-color: var(--primary);"} />
          <Chip kind="solid">var() function</Chip>
          <Chip kind="soft">--primary = variable name</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const varRoot: SlideDef = {
  title: "CSS variables on :root",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="css-functions" n={n}>
      <div className="flex items-center gap-4">
        <Chip kind="soft">also known as custom properties</Chip>
      </div>
      <Title size="md" lead="CSS variables are set on the root pseudo-class.">
        CSS variables
      </Title>
      <div className="mt-10 flex items-start gap-14">
        <CodeBox title="root.css" code={":root {\n  --primary: #339af0;\n}"} w={600} h={260}>
          <Note x={20} y={280} color={RED}>
            :root pseudo-class · variable defined once
          </Note>
        </CodeBox>
        <CodeBox
          title="buttons.css"
          size={26}
          code={
            ".btn-primary:link,\n.btn-primary:visited {\n  background-color: var(--primary);\n  color: white;\n  border: 2px solid var(--primary);\n}\n.highlight-primary {\n  background-color: var(--primary);\n}"
          }
          w={760}
          h={470}
        >
          <Note x={20} y={490} color={RED}>
            variable used in multiple locations
          </Note>
        </CodeBox>
      </div>
    </Slide>
  ),
};

const rootWhat: SlideDef = {
  title: "What is the :root pseudo-class?",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="css-functions" n={n}>
      <Title
        size="md"
        lead="A special pseudo-class selector that matches the root element in a document's hierarchy."
      >
        What is the :root pseudo-class?
      </Title>
      <div className="mt-10 flex items-start gap-14">
        <CodeBox title="root.css" code={":root {\n  --primary: #339af0;\n}"} w={600} h={260}>
          <Note x={20} y={280} color={RED}>
            best practice
          </Note>
        </CodeBox>
        <CodeBox title="html.css" code={"html {\n  --primary: #339af0;\n}"} w={600} h={260}>
          <Note x={20} y={280} color={RED}>
            basically the same thing
          </Note>
        </CodeBox>
      </div>
      <div className="mt-28">
        <Chip kind="soft">
          a slight technical difference makes :root more versatile, but it won't make any practical
          difference in our project
        </Chip>
      </div>
    </Slide>
  ),
};

/* ------------------------------ CALC ------------------------------ */
const calcOpener: SlideDef = {
  title: "CSS calculations",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module="css-functions"
      parent="CSS Functions"
      title="CSS calculations"
      selector="css-calculations"
      items={["perform-calculations", "calculations-variables"]}
      icon={<Type size={50} />}
    />
  ),
};

const calc: SlideDef = {
  title: "CSS calculations",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="css-functions" n={n}>
      <Title size="md" lead="Perform dynamic calculations when setting values.">
        CSS calculations
      </Title>
      <div className="relative mt-24" style={{ width: 1200, height: 300 }}>
        <div className="mono absolute left-[120px] top-[120px] text-[72px] font-bold">
          <span style={{ color: BLUE }}>calc(</span>
          <span style={{ color: GREEN }}>(100% / 3) - 50px</span>
          <span style={{ color: BLUE }}>)</span>
        </div>
        <Note x={110} y={40} color={RED}>
          calc function
        </Note>
        <Note x={560} y={40} color={RED}>
          mixed units
        </Note>
      </div>
    </Slide>
  ),
};

export const BATCH6_REMS_VW_VARS: SlideDef[] = [
  remWhat,
  remBase,
  remScale,
  remGuide,
  emWhat,
  emGuide,
  sumA,
  quillRem,
  vOpener,
  vDiagram,
  vhGuide,
  vwGuide,
  sumB,
  fnOpener,
  varOpener,
  varWhat,
  varRoot,
  rootWhat,
  calcOpener,
  calc,
];

import { Package, RotateCcw } from "lucide-react";
import { Chip, Decl, Panel, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";
import { CodeX, SectionOpener2 } from "./kit2";
import { Note, SiteMock, SiteWin } from "./kit4";
import { FernlyCta, FernlyFeature, FernlyHero } from "./mocks";

const MOD = "css-box-model";
const PURPLE = "#9775fa";
const RED = "#ff6b6b";
const GREEN = "#51cf66";
const QWIN = { fernly: "fernly.app" } as const;

/* =============== Display guidance (source 277–282) =============== */
const dispGuideA: SlideDef = {
  title: "Display guidance — anchors",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="It is common to apply inline-block to inline elements, so they flow inline but all box properties can be applied."
      >
        Display guidance
      </Title>
      <SiteWin url="plumline.app">
        <SiteMock
          brand="Plumline"
          accent="#e8590c"
          head="Secure access to shared resources"
          sub="Plumline connects your team's devices and development environments for easy access to remote resources."
          buttons={["Get started for free", "Contact sales →"]}
          art="phone"
          outlineButtons
          buttonNote={
            <>
              <Chip kind="solid">anchor tags</Chip>
              <Chip kind="soft">next to each other</Chip>
              <Chip kind="soft">padding, border &amp; margin</Chip>
            </>
          }
        ></SiteMock>
      </SiteWin>
    </Slide>
  ),
};

const dispGuideB: SlideDef = {
  title: "Display guidance — spans",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="It is common to apply inline-block to inline elements, so they flow inline but all box properties can be applied."
      >
        Display guidance
      </Title>
      <SiteWin url="kudulytics.app">
        <SiteMock
          brand="Kudulytics"
          center
          head={
            <>
              Revenue{" "}
              <span
                className="inline-block rounded-md px-3"
                style={{ background: "#ffe066", border: `4px solid ${RED}` }}
              >
                Focus
              </span>
              ,<br />
              Not Revenue Fire Drills
            </>
          }
          sub="Deliver revenue efficiently and reliably by prioritizing the right revenue-generating actions."
          buttons={["Get a Demo"]}
        >
          <Note x={440} y={104}>
            span when applying padding and margin is needed
          </Note>
        </SiteMock>
      </SiteWin>
    </Slide>
  ),
};

const replaced: SlideDef = {
  title: "Replaced inline elements",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Inline elements where the content is sourced externally and is not part of the HTML markup."
      >
        Replaced inline elements
      </Title>
      <div className="mt-8 grid grid-cols-[1fr_80px_1fr] gap-4">
        {[
          {
            t: "Regular inline elements",
            wh: "Width & height can not be set",
            pbm: "Padding, borders & margin do not apply as expected",
            tags: "<a> <span> <sub> <sup>",
          },
          {
            t: "Replaced inline elements",
            wh: "Width & height can be set",
            pbm: "Padding, borders & margin apply as expected",
            tags: "<img> <input> <select> <textarea>",
          },
        ].map((c, i) => (
          <div key={c.t} style={{ gridColumn: i === 0 ? 1 : 3, gridRow: 1 }}>
            <div className="panel dk flex flex-col gap-5 !p-7">
              <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
                {c.t}
              </span>
              <span className="text-[28px] opacity-85">Does not start on a new line</span>
              <span className="text-[28px] font-bold" style={{ color: "#74c0fc" }}>
                Only occupies width of their content
              </span>
              <span className="text-[28px] font-bold" style={{ color: "#ffa94d" }}>
                {c.wh}
              </span>
              <span className="text-[28px] font-bold" style={{ color: "#8ce99a" }}>
                {c.pbm}
              </span>
              <span className="mono text-[26px] opacity-80">{c.tags}</span>
            </div>
          </div>
        ))}
        <div
          className="flex items-center justify-center text-[56px] font-black"
          style={{ gridColumn: 2, gridRow: 1, color: RED }}
        >
          =
        </div>
      </div>
    </Slide>
  ),
};

const fernlyDisp: SlideDef = {
  title: "Fernly homepage — inline-block",
  steps: 3,
  render: (step, n) => (
    <Slide tone="light" module="fernly-homepage" n={n}>
      <Title
        size="md"
        lead={
          [
            "The logo is a replaced inline element, while the highlight and the buttons are inline-block.",
            "The highlighted phrase is inline-block; the illustration is a replaced inline element.",
            "The call-to-action button is inline-block.",
          ][step]
        }
      >
        Fernly homepage
      </Title>
      <SiteWin url={QWIN.fernly}>
        {step === 0 && (
          <>
            <FernlyHero
              m={{
                mark: ["logo", "navbtns", "ctas"],
                notes: { logo: "replaced inline", navbtns: "inline-block", ctas: "inline-block" },
                below: ["navbtns"],
              }}
            />
            <Note x={1250} y={208} color="#7048e8">
              span → inline-block
            </Note>
          </>
        )}
        {step === 1 && (
          <>
            <FernlyFeature
              m={{ mark: ["head"], notes: { head: "inline-block" }, below: ["head"] }}
            />
            <Note x={760} y={170} color="#7048e8">
              replaced inline element
            </Note>
          </>
        )}
        {step === 2 && (
          <FernlyCta m={{ mark: ["ctab"], notes: { ctab: "inline-block" }, below: ["ctab"] }} />
        )}
      </SiteWin>
    </Slide>
  ),
};

/* =============== CSS reset (283–286) =============== */
const resetOpener: SlideDef = {
  title: "CSS reset",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="CSS reset"
      selector="css-reset"
      items={["browser-defaults", "global-reset", "normalize-css"]}
      icon={<RotateCcw size={50} />}
    />
  ),
};

const defaults: SlideDef = {
  title: "Browser default properties",
  steps: 2,
  render: (step, n) => {
    const cols = [
      { t: "<body>", l: ["8px margin"] },
      { t: "<h1>", l: ["21px margin top & bottom", "32px font-size", "700 font-weight"] },
      { t: "<p>", l: ["16px margin top & bottom", "16px font-size", "400 font-weight"] },
      { t: "<ol> <ul>", l: ["16px margin top & bottom", "40px left padding"] },
    ];
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title size="md" lead="Browsers have built-in CSS default rules that style HTML elements.">
          Browser default properties
        </Title>
        <div className="mt-8 grid grid-cols-4 gap-6">
          {cols.map((c, i) => (
            <div
              key={c.t}
              className="card flex flex-col gap-4 !p-6 transition-all duration-500"
              style={{ opacity: step === 0 || i < 2 ? 1 : 0.35 }}
            >
              <span className="mono text-[34px] font-bold">{c.t}</span>
              {c.l.map((x) => (
                <span key={x} className="mono text-[26px] font-bold" style={{ color: "#e03131" }}>
                  {x}
                </span>
              ))}
            </div>
          ))}
        </div>
        {step === 1 && (
          <div className="mt-6">
            <Chip kind="soft">every browser ships these built-in rules</Chip>
          </div>
        )}
      </Slide>
    );
  },
};

const resetRules: SlideDef = {
  title: "CSS reset rules",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="It is very common to strip away the main default browser styles to give us a blank canvas to work from."
      >
        CSS reset
      </Title>
      <div className="mt-8 grid grid-cols-2 gap-10">
        <div
          className="flex flex-col gap-4 transition-all duration-500"
          style={{ opacity: step === 0 ? 1 : 0.35 }}
        >
          <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
            Global resets
          </span>
          <Panel title="reset.css" className="dk">
            <div className="p-6">
              <CodeX
                size={30}
                lh={1.45}
                code={`* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}`}
              />
            </div>
          </Panel>
          <Chip kind="solid">removes all default margin &amp; padding</Chip>
        </div>
        <div
          className="flex flex-col gap-4 transition-all duration-500"
          style={{ opacity: step === 1 ? 1 : 0.35 }}
        >
          <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
            Element resets
          </span>
          <Panel title="reset.css" className="dk">
            <div className="p-6">
              <CodeX
                size={28}
                lh={1.45}
                code={`a {\n  text-decoration: none;\n  display: inline-block;\n}\n\nul, ol {\n  list-style: none;\n}`}
              />
            </div>
          </Panel>
        </div>
      </div>
    </Slide>
  ),
};

const normalize: SlideDef = {
  title: "Normalize CSS",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Creates uniform default styles for HTML elements without removing all styles like a reset does."
      >
        Normalize CSS
      </Title>
      <div className="mt-6 grid grid-cols-[1fr_820px] gap-10">
        <div className="flex flex-col items-start gap-6 pt-10">
          <Chip kind="solid">a large CSS file added to your project</Chip>
          <Chip kind="soft">keeps useful defaults, fixes browser differences</Chip>
        </div>
        <Panel title="normalize.css" className="dk">
          <div className="p-6">
            <CodeX
              size={21}
              lh={1.25}
              code={`/* Forms */\n/**\n * 1. Change the font styles in all browsers.\n * 2. Remove the margin in Firefox and Safari.\n */\nbutton,\ninput,\noptgroup,\nselect,\ntextarea {\n  font-family: inherit; /* 1 */\n  font-size: 100%; /* 1 */\n  line-height: 1.15; /* 1 */\n  margin: 0; /* 2 */\n}`}
            />
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

/* =============== Main container (287–294) =============== */
const ctOpener: SlideDef = {
  title: "Main container",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Box Model"
      title="Main container"
      selector="main-container"
      items={["wrapper-container", "auto-value"]}
      icon={<Package size={50} />}
    />
  ),
};

const ctWide: SlideDef = {
  title: "Container — wide",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="It is very common for a webpage to have a wrapper which adds margin left & right as well as centers all the content."
      >
        Container
      </Title>
      <SiteWin url="claymark.app">
        <SiteMock
          brand="Claymark"
          accent="#2f9e44"
          col={1300}
          container
          head="Scale your most creative outbound ideas"
          sub="Combine 50+ data providers and AI to send 1-to-1 personalized campaigns that book more meetings."
          buttons={["Start 14 day Pro trial"]}
          art="doc"
        >
          <Note x={20} y={230}>
            wide
          </Note>
        </SiteMock>
      </SiteWin>
    </Slide>
  ),
};

const ctNarrow: SlideDef = {
  title: "Container — narrow",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="It is very common for a webpage to have a wrapper which adds margin left & right as well as centers all the content."
      >
        Container
      </Title>
      <SiteWin url="fathomly.app">
        <SiteMock
          brand="Fathomly"
          dark
          accent="#fcc419"
          col={760}
          container
          nav={["Features", "Pricing", "Blog"]}
          head="The analytics alternative without compromise"
          sub="Privacy-first website analytics."
          buttons={["View a live demo"]}
          art="none"
          center
        >
          <Note x={300} y={230}>
            narrow
          </Note>
        </SiteMock>
      </SiteWin>
    </Slide>
  ),
};

/** Green page box with a red container box inside (diagram). */
function PageDiag({
  page = 1600,
  box = 1200,
  k = 0.4,
  margins = false,
}: {
  page?: number;
  box?: number;
  k?: number;
  margins?: boolean;
}) {
  const m = (page - box) / 2;
  return (
    <div className="relative" style={{ width: page * k, height: 330 }}>
      <div
        className="absolute left-0 top-0"
        style={{ width: page * k, height: 300, border: `4px solid ${GREEN}` }}
      />
      <div
        className="absolute top-[8px]"
        style={{ left: m * k, width: box * k, height: 284, border: `4px solid ${RED}` }}
      />
      <span
        className="absolute text-[26px] font-bold"
        style={{ left: m * k + 10, top: 236, color: RED, width: box * k - 20, textAlign: "center" }}
      >
        ← {box}px →
      </span>
      {margins && (
        <>
          <span
            className="mono absolute text-[24px] font-bold"
            style={{ left: 4, top: 120, color: PURPLE }}
          >
            {m}px
          </span>
          <span
            className="mono absolute text-[24px] font-bold"
            style={{ right: 4, top: 120, color: PURPLE }}
          >
            {m}px
          </span>
        </>
      )}
      <span
        className="absolute text-[26px] font-bold"
        style={{ left: 0, top: 304, width: page * k, textAlign: "center", color: GREEN }}
      >
        ← {page}px →
      </span>
    </div>
  );
}

const ctWidth: SlideDef = {
  title: "Container width",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="To create a container, a suitable width is chosen to prevent content from excessively stretching on larger screen sizes."
      >
        Container
      </Title>
      <div className="mt-10 grid grid-cols-[700px_1fr] gap-14">
        <div className="flex flex-col gap-4">
          <PageDiag />
          <Chip kind="soft">content remains inside</Chip>
        </div>
        <Panel title="app.css" className="dk">
          <div className="p-8">
            <CodeX size={34} lh={1.5} code={`.container {\n  width: 1200px;\n}`} />
          </div>
        </Panel>
      </div>
    </Slide>
  ),
};

const ctCenter: SlideDef = {
  title: "Centering the container",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="To center the container, calculate the remaining width and distribute the space to margin left and right equally."
      >
        Centering the container
      </Title>
      <div className="mt-10 grid grid-cols-[700px_1fr] gap-14">
        <PageDiag margins />
        <div className="flex flex-col gap-6">
          <div className="card !p-6">
            <span className="mono text-[30px] font-bold">
              (1600px − 1200px) ÷ 2 = <span style={{ color: PURPLE }}>200px</span>
            </span>
          </div>
          {step === 1 && (
            <Panel title="app.css" className="dk">
              <div className="p-6">
                <CodeX
                  size={30}
                  lh={1.45}
                  code={`.container {\n  width: 1200px;\n  margin-left: 200px;\n  margin-right: 200px;\n}`}
                />
              </div>
            </Panel>
          )}
        </div>
      </div>
    </Slide>
  ),
};

const autoDef: SlideDef = {
  title: "The auto value",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="A value that enables the browser to automatically determine a property's size."
      >
        Auto
      </Title>
      <div className="mt-6 flex flex-col gap-8">
        <Decl prop="height" value="auto" size={64} className="!mx-0" tips={false} />
        <div className="grid grid-cols-2 gap-10">
          <div className="panel dk flex flex-col gap-4 !p-7">
            <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
              Images
            </span>
            <span className="text-[26px] opacity-85">
              Automatically applies to the other dimension when setting width or height to preserve
              aspect ratio
            </span>
            <CodeX size={27} code={`.img {\n  width: 400px;\n  height: auto;\n}`} />
            <Chip kind="soft">applied behind the scenes</Chip>
          </div>
          <div className="panel dk flex flex-col gap-4 !p-7">
            <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
              Margin
            </span>
            <span className="text-[26px] opacity-85">
              Automatically calculates the remaining space inside a parent and used to center a
              child container
            </span>
            <CodeX
              size={27}
              code={`.container {\n  width: 1200px;\n  margin-left: auto;\n  margin-right: auto;\n}`}
            />
            <Chip kind="solid">centers container</Chip>
          </div>
        </div>
      </div>
    </Slide>
  ),
};

const autoShort: SlideDef = {
  title: "Auto margins",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Using the shorthand margin property is concise and more common.">
        Auto
      </Title>
      <div className="mt-10 grid grid-cols-[700px_1fr] gap-14">
        <PageDiag />
        <div className="flex flex-col gap-6">
          <Panel title="app.css" className="dk">
            <div className="p-6">
              <CodeX
                size={30}
                lh={1.45}
                code={`.container {\n  width: 1200px;\n  margin-left: auto;\n  margin-right: auto;\n}`}
                hl={[3, 4]}
              />
            </div>
          </Panel>
          <Chip kind="solid">same as applying auto to margin left and right</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const fernlyContainer: SlideDef = {
  title: "Fernly homepage — container",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="fernly-homepage" n={n}>
      <Title size="md" lead="The whole page content sits inside a centered main container.">
        Fernly homepage
      </Title>
      <SiteWin url={QWIN.fernly}>
        <FernlyHero m={{}} />
        <div
          className="absolute"
          style={{
            left: 150,
            width: 1200,
            top: 0,
            bottom: 0,
            border: `5px solid ${RED}`,
            background: "rgba(255,107,107,.18)",
          }}
        />
      </SiteWin>
    </Slide>
  ),
};

export const BATCH5_CONTAINER: SlideDef[] = [
  dispGuideA,
  dispGuideB,
  replaced,
  fernlyDisp,
  resetOpener,
  defaults,
  resetRules,
  normalize,
  ctOpener,
  ctWide,
  ctNarrow,
  ctWidth,
  ctCenter,
  autoDef,
  autoShort,
  fernlyContainer,
];

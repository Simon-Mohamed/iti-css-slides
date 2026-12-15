import { Percent, Ruler, MoveVertical, Scaling, Type } from "lucide-react";
import { Chip, Decl, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { SectionOpener2 } from "./kit2";
import { Note, SiteMock, SiteWin, SpecTable, Stamp, ThreeProps, BrowserBox } from "./kit4";

const MOD = "css-box-model";
const PURPLE = "#cc5de8";
const RED = "#ff6b6b";
const GREEN = "#51cf66";
const BLUE = "#74c0fc";

const stamp = (n: number) => (
  <Slide tone="ink" module={MOD} n={n}>
    <div className="grid h-[640px] place-items-center">
      <Stamp />
    </div>
  </Slide>
);

/* ------------------------------ HEIGHT ------------------------------ */
const hOpener: SlideDef = {
  title: "Max & min height",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="Max & min height"
      selector="max-min-height"
      items={["max-min-height-property", "design-guidance"]}
      icon={<MoveVertical size={50} />}
    />
  ),
};
const hStamp: SlideDef = {
  title: "More difficult (height)",
  steps: 1,
  render: (_s, n) => stamp(n),
};

const hThree: SlideDef = {
  title: "Maximum and minimum height",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md">Maximum and minimum height</Title>
      <div className="mt-6 rounded-3xl bg-[#1b1d22] p-6 text-white">
        <ThreeProps dim="height" />
      </div>
    </Slide>
  ),
};

const hFreq: SlideDef = {
  title: "Maximum and minimum properties",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="max & min width are more commonly used compared to max & min height due to their role in creating responsive layouts."
      >
        Maximum and minimum properties
      </Title>
      <div className="mt-12 flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <span className="text-[28px] font-bold" style={{ color: RED }}>
            least frequent
          </span>
          <span className="text-[28px] font-bold" style={{ color: RED }}>
            most frequent
          </span>
        </div>
        <div
          className="h-[6px] rounded"
          style={{ background: `linear-gradient(90deg, ${RED}55, ${RED})` }}
        />
        <div className="grid grid-cols-4 gap-6">
          {["max-height", "min-height", "min-width", "max-width"].map((p) => (
            <span
              key={p}
              className="mono rounded-xl border-2 border-white/25 py-4 text-center text-[36px] font-bold"
              style={{ color: BLUE }}
            >
              {p}
            </span>
          ))}
        </div>
        <Chip kind="soft">
          all are more commonly applied to block elements, especially for min and max height
        </Chip>
      </div>
    </Slide>
  ),
};

const hVs: SlideDef = {
  title: "max-width vs max-height",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="max-width and max-height behave in fundamentally different ways.">
        max-width vs. max-height
      </Title>
      <div className="mt-10 grid grid-cols-2 gap-10">
        {[
          {
            t: "max-width",
            d: "Based on its container, so it applies even without content",
            c: "#7048e8",
          },
          { t: "max-height", d: "Only applies when content exceeds the limit", c: "#7048e8" },
        ].map((x) => (
          <div key={x.t} className="card flex flex-col gap-5 !p-10">
            <span className="mono text-[56px] font-black" style={{ color: x.c }}>
              {x.t}
            </span>
            <span className="text-[34px] leading-snug">{x.d}</span>
          </div>
        ))}
      </div>
    </Slide>
  ),
};

/** Container (gray) and content (green) heights, vertically scaled. */
function HeightDiag({
  container,
  content,
  k = 0.4,
  label,
}: {
  container: number;
  content: number;
  k?: number;
  label?: string;
}) {
  const H = Math.max(container, content) * k;
  return (
    <div className="flex flex-col gap-3">
      {label && (
        <span className="mono text-[28px] font-bold" style={{ color: BLUE }}>
          {label}
        </span>
      )}
      <div className="flex items-start gap-4">
        <div
          className="flex flex-col items-center text-[24px] font-bold"
          style={{ color: "#adb5bd", height: container * k }}
        >
          <span className="mono">{container}px</span>
          <span className="flex-1 border-l-4 border-[#868e96]" />
        </div>
        <div className="relative" style={{ width: 240, height: H }}>
          <div
            className="absolute left-0 top-0"
            style={{ width: 240, height: container * k, border: "5px solid #868e96" }}
          />
          <div
            className="absolute left-[5px] top-[5px]"
            style={{
              width: 230,
              height: content * k - 10,
              border: `4px solid ${GREEN}`,
              background: `${GREEN}44`,
            }}
          />
        </div>
        <div
          className="flex flex-col items-center text-[24px] font-bold"
          style={{ color: GREEN, height: content * k }}
        >
          <span className="mono">{content}px</span>
          <span className="flex-1 border-l-4" style={{ borderColor: GREEN }} />
        </div>
      </div>
    </div>
  );
}

const hMax: SlideDef = {
  title: "max-height",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md">max-height</Title>
      <div className="mt-6 grid grid-cols-2 gap-16">
        <div className="flex flex-col gap-4">
          <HeightDiag container={500} content={500} />
          <Chip kind="soft">container height is set by the content height</Chip>
        </div>
        <div className="flex flex-col gap-4">
          <HeightDiag container={300} content={500} label="max-height: 300px;" />
          <Chip kind="solid">content overflows the container</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const overflow: SlideDef = {
  title: "overflow",
  steps: 2,
  render: (step, n) => {
    const vals = [
      { v: "visible", d: "default", n: "content is not clipped" },
      { v: "hidden", d: "", n: "clips content" },
      { v: "scroll", d: "", n: "scrollbar always present" },
      { v: "auto", d: "", n: "scrollbar only when necessary" },
    ];
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title size="md" lead="Controls what happens to content that overflows an element's box.">
          overflow
        </Title>
        <div className="mt-14 flex flex-col gap-8">
          <Decl prop="overflow" value="hidden" size={80} className="!mx-0" tips={false} />
          <div className="grid grid-cols-4 gap-5">
            {vals.map((x) => (
              <div key={x.v} className="card flex flex-col gap-3 !p-6">
                <span className="mono text-[40px] font-bold" style={{ color: "#2f9e44" }}>
                  {x.v}
                </span>
                {step === 1 && (
                  <span className="text-[26px] font-bold" style={{ color: "#e03131" }}>
                    {x.d ? `${x.d} · ` : ""}
                    {x.n}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </Slide>
    );
  },
};

const hMaxGuide: SlideDef = {
  title: "max-height guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Used when you want to ensure elements do not exceed a certain height.">
        max-height guidance
      </Title>
      <SiteWin url="coffeeco.app">
        <div
          className="relative h-full w-full"
          style={{ background: "#2b2118", width: 1500, height: 520 }}
        >
          <div
            className="absolute overflow-hidden rounded-xl bg-white p-6 text-[#212529]"
            style={{ left: 480, top: 30, width: 540, height: 420, border: `5px solid ${RED}` }}
          >
            <div className="text-center text-[26px] font-bold">Let customers speak for us</div>
            <div className="text-center text-[20px] text-[#e67700]">
              ★★★★★ based on 1,793 reviews
            </div>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="mt-4 border-t border-[#dee2e6] pt-3 text-[20px]">
                <b>Another excellent coffee</b>
                <div className="opacity-70">Great beans, fast delivery and fair prices.</div>
              </div>
            ))}
          </div>
          <Note x={60} y={200} w={380}>
            modal window has a max-height and you can use CSS to get a scroll
          </Note>
        </div>
      </SiteWin>
    </Slide>
  ),
};

const hMin: SlideDef = {
  title: "min-height",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md">min-height</Title>
      <div className="mt-4 grid grid-cols-2 gap-16">
        <div className="flex flex-col gap-4">
          <HeightDiag container={500} content={500} k={0.34} />
          <Chip kind="soft">container height is set by the content height</Chip>
        </div>
        <div className="flex flex-col gap-4">
          <HeightDiag container={800} content={500} k={0.34} label="min-height: 800px;" />
          <Chip kind="solid">container is larger than the content</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const hMinGuide: SlideDef = {
  title: "min-height guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Used when you want to ensure elements maintain a minimum height regardless of the amount of content."
      >
        min-height guidance
      </Title>
      <SiteWin url="scribbly.app">
        <SiteMock
          brand="Scribbly"
          accent="#fcc419"
          dark
          col={1300}
          head="Regain your schedule with Scribbly"
          sub="An AI meeting assistant that records audio, writes notes and generates summaries."
          buttons={["Start for free"]}
          art="doc"
        >
          <div
            className="absolute"
            style={{
              left: 120,
              top: 90,
              width: 600,
              height: 380,
              border: `5px solid ${RED}`,
              background: "rgba(255,107,107,.14)",
            }}
          />
          <Note x={20} y={470} w={760}>
            will maintain a minimum height even if a lot less content
          </Note>
        </SiteMock>
      </SiteWin>
    </Slide>
  ),
};

const hSummary: SlideDef = {
  title: "Height summary",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md">Height summary</Title>
      <div className="mt-4">
        <SpecTable
          head={["Property", "Description", "Display", "Browser size behavior", "Example"]}
          rows={[
            [
              <b style={{ color: GREEN }}>height</b>,
              "Sets a fixed height",
              "Block",
              "Remains fixed when screen size reduces or increases in height",
              "Navbar",
            ],
            ["", "", "Inline", "", "Small images & icons"],
            [
              <b style={{ color: BLUE }}>max-height</b>,
              "Sets an element's height that it won't exceed",
              "Block",
              "Limits content height & overflow occurs if content exceeds value",
              "Modal",
            ],
            [
              <b style={{ color: PURPLE }}>min-height</b>,
              "Sets an element's height that it won't go below",
              "Block",
              "Container can expand if content is less than the min height value",
              "Section containers",
            ],
          ]}
        />
      </div>
      <div className="mt-4">
        <Chip kind="solid">max-height and min-height: what we will use in our project</Chip>
      </div>
    </Slide>
  ),
};

/* ------------------------------ UNITS ------------------------------ */
const uOpener: SlideDef = {
  title: "CSS units",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Units"
      title="CSS units"
      selector="css-units"
      items={["absolute-units", "relative-units"]}
      icon={<Ruler size={50} />}
    />
  ),
};

const uArOpener: SlideDef = {
  title: "Absolute & relative units",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Units"
      title="Absolute & relative units"
      selector="absolute-relative-units"
      items={["absolute-vs-relative", "relative-guidance"]}
      icon={<Scaling size={50} />}
    />
  ),
};

const uAR: SlideDef = {
  title: "Absolute and relative units",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Relative units are essential for responsive webpages so elements can dynamically adjust for different screen sizes."
      >
        Absolute and relative units
      </Title>
      <div className="mt-8 grid grid-cols-2 gap-10">
        <div className="panel dk flex flex-col gap-5 !p-8">
          <span className="text-[44px] font-bold" style={{ color: PURPLE }}>
            Absolute units
          </span>
          <span className="text-[28px] opacity-90">
            Size is fixed and does not change in relation to parent elements
          </span>
          <span className="mono text-[40px] font-bold" style={{ color: "#8ce99a" }}>
            px pt in cm mm
          </span>
          <div className="flex gap-3">
            <Chip kind="soft">uncommon</Chip>
            <Chip kind="soft">still used for specific cases</Chip>
          </div>
        </div>
        <div className="panel dk flex flex-col gap-5 !p-8">
          <span className="text-[44px] font-bold" style={{ color: PURPLE }}>
            Relative units
          </span>
          <span className="text-[28px] opacity-90">
            Size is based on the size of a parent element and adjusts proportionally to changes in
            the parent element
          </span>
          <span className="mono text-[40px] font-bold" style={{ color: "#8ce99a" }}>
            % em rem vh vw
          </span>
          <Chip kind="good">commonly used</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const uBalloon: SlideDef = {
  title: "Parent and child sizes",
  steps: 2,
  render: (step, n) => {
    const Pair = ({ parent, child, label }: { parent: number; child: number; label: string }) => (
      <div className="flex flex-col items-center gap-4">
        <div
          className="grid place-items-center rounded-full"
          style={{
            width: parent,
            height: parent,
            background: "#d0bfff",
            border: "10px solid #7048e8",
          }}
        >
          <div
            className="rounded-lg"
            style={{ width: child, height: child, background: "#ff8787", border: "5px solid #fff" }}
          />
        </div>
        <span className="text-[28px] font-bold" style={{ color: RED }}>
          {label}
        </span>
      </div>
    );
    return (
      <Slide tone="light" module={MOD} n={n}>
        <Title
          size="md"
          lead={
            step === 0
              ? "With an absolute size, the child does not change when the parent increases."
              : "With a relative size, the child increases together with its parent."
          }
        >
          Parent and child
        </Title>
        <div className="mt-6 flex items-end justify-center gap-40">
          <Pair parent={230} child={step === 0 ? 70 : 70} label="parent" />
          <Pair
            parent={400}
            child={step === 0 ? 70 : 120}
            label={
              step === 0
                ? "parent increases · no change in child"
                : "parent increases · child increases"
            }
          />
        </div>
      </Slide>
    );
  },
};

const uGuide: SlideDef = {
  title: "Relative units guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Relative units are essential for responsive webpages so elements can dynamically adjust for different screen sizes."
      >
        Absolute and relative units
      </Title>
      <div className="mt-6 flex items-start gap-12">
        <Win url="heytaco.app" style={{ width: 880, height: 470 }}>
          <div className="relative h-full overflow-hidden bg-white">
            <SiteMock
              w={880}
              col={640}
              brand="Heytaco"
              accent="#e8590c"
              nav={[]}
              cta="Try it free"
              center
              container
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
              container
              head={<span style={{ fontSize: 30 }}>Build stronger, connected teams</span>}
              buttons={["Get started"]}
            />
          </div>
        </Win>
        <div className="flex flex-col gap-4 pt-10">
          <Chip kind="solid">padding reduces</Chip>
          <Chip kind="solid">font-size reduces</Chip>
          <Chip kind="soft">main container widens</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const uSummary: SlideDef = {
  title: "CSS units summary",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Summary card">
        CSS units
      </Title>
      <div className="mt-6">
        <div className="card flex w-[560px] flex-col gap-4 !p-8">
          <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
            Pixels
          </span>
          {[
            "Border radius",
            "Border",
            "Letter spacing",
            "Logo and icons",
            "Max-width",
            "Shadows",
          ].map((x) => (
            <span key={x} className="text-[32px]">
              {x}
            </span>
          ))}
        </div>
      </div>
    </Slide>
  ),
};

/* ------------------------------ PERCENTAGES ------------------------------ */
const pOpener: SlideDef = {
  title: "Percentages",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      module={MOD}
      parent="CSS Box Model"
      title="Percentages"
      selector="percentages"
      items={["what-are-percentages", "percentage-guidance", "common-use-cases"]}
      icon={<Percent size={50} />}
    />
  ),
};

const pWhat: SlideDef = {
  title: "What are percentages",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="A unit that is always relative to some other value.">
        Percentages
      </Title>
      <div className="mt-6 grid grid-cols-2 gap-10">
        <div className="flex flex-col gap-4" style={{ opacity: step === 0 ? 1 : 0.35 }}>
          <div className="flex gap-3">
            <Chip kind="solid">relative to a parent</Chip>
            <Chip kind="good">very common</Chip>
          </div>
          <span className="mono text-[28px]" style={{ color: BLUE }}>
            width height margin padding
          </span>
          <div className="relative" style={{ width: 560, height: 400 }}>
            <div
              className="absolute left-0 top-0"
              style={{ width: 500, height: 300, border: `4px solid ${GREEN}` }}
            />
            <div
              className="absolute left-0 top-0"
              style={{
                width: 200,
                height: 150,
                background: "#c92a2a99",
                border: `4px solid ${RED}`,
              }}
            />
            <span
              className="mono absolute text-[26px] font-bold"
              style={{ left: 210, top: 60, color: RED }}
            >
              50% = 300px
            </span>
            <span
              className="mono absolute text-[26px] font-bold"
              style={{ left: 20, top: 316, color: RED }}
            >
              40% = 400px
            </span>
            <span
              className="mono absolute text-[26px] font-bold"
              style={{ left: 120, top: 350, color: GREEN }}
            >
              1000px
            </span>
            <span
              className="mono absolute text-[26px] font-bold"
              style={{ left: 510, top: 130, color: GREEN }}
            >
              600px
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-4" style={{ opacity: step === 1 ? 1 : 0.35 }}>
          <div className="flex gap-3">
            <Chip kind="solid">relative to the element itself</Chip>
            <Chip kind="soft">very few elements</Chip>
          </div>
          <span className="mono text-[28px]" style={{ color: BLUE }}>
            line-height
          </span>
          <div className="relative" style={{ width: 560, height: 300 }}>
            <div
              className="absolute left-0 top-0"
              style={{ width: 460, height: 160, border: `4px solid ${GREEN}` }}
            />
            <div
              className="absolute left-[10px] top-[10px] px-3 text-[28px]"
              style={{
                border: `4px solid ${RED}`,
                color: "#f8f9fa",
                height: 80,
                lineHeight: "72px",
              }}
            >
              SOME TEXT
            </div>
            <span
              className="mono absolute text-[26px] font-bold"
              style={{ left: 250, top: 28, color: RED }}
            >
              20px
            </span>
            <span
              className="mono absolute text-[26px] font-bold"
              style={{ left: 250, top: 100, color: GREEN }}
            >
              200% = 40px
            </span>
          </div>
        </div>
      </div>
    </Slide>
  ),
};

const pGuideMain =
  (step: number): SlideDef["render"] =>
  (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Percentages are used in conjunction with max-width on main containers so that the webpage is fully responsive."
      >
        Percentages guidance
      </Title>
      <SiteWin url="claymark.app">
        <SiteMock
          brand="Claymark"
          accent="#2f9e44"
          col={step === 0 ? 1100 : 1100}
          container
          body={step === 1}
          head="Scale your most creative outbound ideas"
          sub="Combine 50+ data providers and AI to send personalized campaigns."
          buttons={["Start 14 day Pro trial"]}
          art="doc"
        >
          {step === 0 ? (
            <Note x={20} y={230}>
              max-width
            </Note>
          ) : (
            <>
              <Note x={10} y={16} color="#2f9e44">
                body
              </Note>
              <Note x={1040} y={170} w={420}>
                percentage of body smaller to prevent content going right up to the edges
              </Note>
            </>
          )}
        </SiteMock>
      </SiteWin>
    </Slide>
  );
const pGuideA: SlideDef = {
  title: "Percentages guidance — main container",
  steps: 1,
  render: pGuideMain(0),
};
const pGuideB: SlideDef = { title: "Percentages guidance — body", steps: 1, render: pGuideMain(1) };

const pImg: SlideDef = {
  title: "Percentages guidance — images",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Percentages are used in conjunction with max-width on standalone images so that the webpage is fully responsive."
      >
        Percentages guidance
      </Title>
      <SiteWin url="notionly.app">
        <SiteMock
          brand="Notionly"
          accent="#212529"
          center
          head={<>Your wiki, docs, &amp; projects. Together.</>}
          sub="The connected workspace where better, faster work happens."
          buttons={["Get Notionly free"]}
        >
          <div
            className="absolute"
            style={{
              left: 380,
              top: 400,
              width: 740,
              height: 110,
              border: `5px solid ${RED}`,
              background: "linear-gradient(150deg,#e5dbff,#bac8ff)",
            }}
          />
          <Note x={1140} y={410} w={300}>
            max-width on larger screens
          </Note>
        </SiteMock>
      </SiteWin>
    </Slide>
  ),
};

const pImgInline: SlideDef = {
  title: "Percentages guidance — inline reminder",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Percentages are used in conjunction with max-width on standalone images so that the webpage is fully responsive."
      >
        Percentages guidance
      </Title>
      <div className="mt-6 grid grid-cols-[1fr_520px] gap-14">
        <div
          className="rounded-2xl border-[4px] border-dashed p-6"
          style={{ borderColor: "#7048e8" }}
        >
          <div className="mb-3 text-[30px] font-bold" style={{ color: "#7048e8" }}>
            Inline element reminder
          </div>
          <div className="mb-4 text-[26px] opacity-85">
            Inline elements will extend beyond the browser when it is narrow
          </div>
          <div className="mono mb-3 text-[26px] font-bold" style={{ color: "#1c7ed6" }}>
            max-width: 1200px;
          </div>
          <BrowserBox browser={800} el={1200} tone="light" />
        </div>
        <div className="flex flex-col gap-4">
          <div className="card !p-5" style={{ background: "#fff" }}>
            <div className="text-[30px] font-bold">Your wiki, docs, &amp; projects. Together.</div>
            <div
              className="mt-4 h-[110px] w-full"
              style={{
                border: `5px solid ${RED}`,
                background: "linear-gradient(150deg,#e5dbff,#bac8ff)",
              }}
            />
          </div>
          <Chip kind="solid">
            width set to 100% on smaller screens so the image scales to the full width of its
            container
          </Chip>
        </div>
      </div>
    </Slide>
  ),
};

const pGrid: SlideDef = {
  title: "Percentages guidance — grid image",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="It is common to set images inside a grid or flex container to 100% so it fills the cell and adapts responsively."
      >
        Percentages guidance
      </Title>
      <SiteWin url="sendly.app">
        <div className="relative bg-white" style={{ width: 1500, height: 520 }}>
          <div
            className="absolute left-[120px] top-[60px] w-[560px] rounded-xl border-4 p-8 text-[#212529]"
            style={{ borderColor: GREEN, height: 380 }}
          >
            <div className="text-[34px] font-bold">
              Sendly customers collect twice as many testimonials
            </div>
            <div className="mt-4 text-[22px] opacity-75">
              Create high-converting testimonial collection forms in 30 seconds.
            </div>
          </div>
          <div
            className="absolute right-[120px] top-[60px] rounded-xl border-4 p-4"
            style={{ borderColor: GREEN, width: 640, height: 380 }}
          >
            <div
              className="h-full w-full rounded-lg"
              style={{
                border: `5px solid ${RED}`,
                background: "linear-gradient(150deg,#e5dbff,#9775fa)",
              }}
            />
          </div>
          <Note x={700} y={20} color="#2b8a3e">
            container
          </Note>
          <Note x={1180} y={450}>
            image fills full container
          </Note>
          <Note x={120} y={450} color="#7048e8">
            still need to learn grid &amp; flex
          </Note>
        </div>
      </SiteWin>
    </Slide>
  ),
};

const pButton: SlideDef = {
  title: "Percentages guidance — button",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="There are cases when you want to set a button width to 100% so it fills its container and adapts responsively."
      >
        Percentages guidance
      </Title>
      <div className="mt-6 flex items-start gap-16">
        <div
          className="card w-[560px] !p-8"
          style={{ background: "#fff", border: `4px solid ${GREEN}` }}
        >
          <div className="text-center text-[36px] font-bold">Log into Homerun</div>
          {["Continue with Google", "Continue with Email"].map((t) => (
            <div
              key={t}
              className="mt-5 w-full rounded-lg py-3 text-center text-[24px] font-semibold"
              style={{ border: `4px solid ${RED}` }}
            >
              {t}
            </div>
          ))}
          <div className="mt-5 text-[22px] opacity-60">Work email</div>
          <div className="mt-1 h-10 w-full rounded border-2 border-[#ced4da]" />
          <div
            className="mt-5 w-full rounded-lg py-3 text-center text-[24px] font-bold text-white"
            style={{ background: "#1c7ed6", outline: `4px solid ${RED}` }}
          >
            Log in with email
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-10">
          <Chip kind="soft">container</Chip>
          <Chip kind="solid">button stretches to the width of its container</Chip>
          <Decl prop="width" value="100%" size={52} className="!mx-0" tips={false} />
        </div>
      </div>
    </Slide>
  ),
};

const pRound: SlideDef = {
  title: "Percentages guidance — rounded corners",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Percentage values are used for fully rounded corners as pixels require manual calculation."
      >
        Percentages guidance
      </Title>
      <div className="mt-6 grid grid-cols-2 gap-10">
        {[
          { w: 440, h: 220, r: "60px" },
          { w: 440, h: 220, r: "50%" },
          { w: 300, h: 120, r: "20px" },
          { w: 300, h: 120, r: "50%" },
        ].map((x, i) => (
          <div key={i} className="flex flex-col items-start gap-3">
            <span className="mono text-[28px] font-bold" style={{ color: BLUE }}>
              border-radius: {x.r};
            </span>
            <div style={{ width: x.w, height: x.h, background: "#4dabf7", borderRadius: x.r }} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-4">
        <Chip kind="solid">pixels: radius must be calculated by hand (half the height)</Chip>
        <Chip kind="soft">percentage: calculated automatically from the container</Chip>
      </div>
    </Slide>
  ),
};

const pCases: SlideDef = {
  title: "Common percentage use cases",
  steps: 1,
  render: (_s, n) => {
    const ck = <span style={{ color: GREEN, fontWeight: 800 }}>✓</span>;
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title size="md">Common percentage use cases</Title>
        <div className="mt-6">
          <SpecTable
            head={["", "max-width", "< 100%", "100%", "50%"]}
            rows={[
              ["Main container", ck, ck, "", ""],
              ["Standalone image", ck, "", ck, ""],
              ["Image in grid", "", "", ck, ""],
              ["Full width button", "", "", ck, ""],
              ["Rounded corners", "", "", "", ck],
            ]}
          />
        </div>
      </Slide>
    );
  },
};

const pSummary: SlideDef = {
  title: "CSS units summary (percentages)",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Summary card">
        CSS units
      </Title>
      <div className="mt-6 flex items-start gap-12">
        <div className="card flex w-[480px] flex-col gap-4 !p-8">
          <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
            Pixels
          </span>
          {[
            "Border radius",
            "Border",
            "Letter spacing",
            "Logo and icons",
            "Max-width",
            "Shadows",
          ].map((x) => (
            <span key={x} className="text-[30px]">
              {x}
            </span>
          ))}
          <Chip kind="soft">border radius: not fully rounded</Chip>
        </div>
        <div className="card flex w-[480px] flex-col gap-4 !p-8">
          <span className="text-[40px] font-bold" style={{ color: PURPLE }}>
            Percentages
          </span>
          {["Main containers", "Images", "Border radius"].map((x) => (
            <span key={x} className="text-[30px]">
              {x}
            </span>
          ))}
          <Chip kind="solid">border radius: fully rounded</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const NarrowWin = ({ children }: { children: React.ReactNode }) => (
  <Win url="quill.app" style={{ width: 640, height: 500 }}>
    <div className="relative overflow-hidden" style={{ width: 640, height: 450 }}>
      {children}
    </div>
  </Win>
);

const quillSmall: SlideDef = {
  title: "Quill homepage — main container on smaller screens",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module="quill-homepage" n={n}>
      <Title size="md" lead="On smaller screens the main container is a percentage of the body.">
        Quill homepage
      </Title>
      <div className="mt-6 flex items-start gap-12">
        <NarrowWin>
          <SiteMock
            w={640}
            col={520}
            brand="Quill"
            accent="#4c6ef5"
            nav={[]}
            cta="Register"
            center
            container
            body
            head={<span style={{ fontSize: 38 }}>Mindful living for the digital world</span>}
            sub="The ultimate bullet journal app."
            buttons={["Get Started", "Learn More"]}
          />
        </NarrowWin>
        <div className="flex flex-col gap-4 pt-10">
          <Chip kind="solid">main container for smaller screens</Chip>
          <Chip kind="soft">body (green) → container (red)</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const quillSmallImg: SlideDef = {
  title: "Quill homepage — image on smaller screens",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="quill-homepage" n={n}>
      <Title
        size="md"
        lead="The image is reduced to a percentage so it stays inside the container."
      >
        Quill homepage
      </Title>
      <div className="mt-6 flex items-start gap-12">
        <NarrowWin>
          <div className="absolute inset-0 bg-white p-8 text-[#212529]">
            <div className="text-[38px] font-black leading-tight">
              Write all your journals in a few clicks
            </div>
            <div className="mt-3 text-[20px] opacity-75">
              Unlock the simplicity of online journaling.
            </div>
            <div
              className="mt-5 w-full"
              style={{
                height: 210,
                border: `5px solid ${RED}`,
                background: "linear-gradient(150deg,#d0bfff,#9775fa)",
              }}
            />
          </div>
        </NarrowWin>
        <div className="flex flex-col gap-4 pt-10">
          <Chip kind="solid">reduce the image so it is less than max-width</Chip>
          <Chip kind="soft">stretches to the container edges on smaller screens</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const remsOpener: SlideDef = {
  title: "Rems & ems",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener2
      n={n}
      tone="light"
      module={MOD}
      parent="CSS Box Model"
      title="Rems & ems"
      selector="rems-and-ems"
      items={["what-are-rems-ems", "rem-em-guidance"]}
      icon={<Type size={50} />}
    />
  ),
};

export const BATCH5_HEIGHT_UNITS: SlideDef[] = [
  hOpener,
  hStamp,
  hThree,
  hFreq,
  hVs,
  hMax,
  overflow,
  hMaxGuide,
  hMin,
  hMinGuide,
  hSummary,
  uOpener,
  uArOpener,
  uAR,
  uBalloon,
  uGuide,
  uSummary,
  pOpener,
  pWhat,
  pGuideA,
  pGuideB,
  pImg,
  pImgInline,
  pGrid,
  pButton,
  pRound,
  pCases,
  pSummary,
  quillSmall,
  quillSmallImg,
  remsOpener,
];

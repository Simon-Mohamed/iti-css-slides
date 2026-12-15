import { MoveHorizontal } from "lucide-react";
import { Chip, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";
import { SectionOpener2 } from "./kit2";
import { BrowserBox, Note, SiteMock, SiteWin, SpecTable, Stamp, ThreeProps } from "./kit4";

const MOD = "css-box-model";
const PURPLE = "#cc5de8";
const RED = "#ff6b6b";
const GREEN = "#51cf66";
const BLUE = "#74c0fc";

const opener = (
  n: number,
  title: string,
  selector: string,
  items: string[],
  tone: "ink" | "light",
) => (
  <SectionOpener2
    n={n}
    tone={tone}
    module={MOD}
    parent="CSS Box Model"
    title={title}
    selector={selector}
    items={items}
    icon={<MoveHorizontal size={50} />}
  />
);

const stamp = (n: number, tone: "ink" | "light" = "ink") => (
  <Slide tone={tone} module={MOD} n={n}>
    <div className="grid h-[640px] place-items-center">
      <Stamp />
    </div>
  </Slide>
);

/** Three display columns: block / regular inline / replaced inline. */
function DisplayCols({ both }: { both?: boolean }) {
  const cols = [
    {
      t: "Block elements",
      tags: "<h1> <div>",
      occ: "Occupies full width of parent",
      wh: "Width & height can be set",
      c: GREEN,
    },
    {
      t: "Regular inline elements",
      tags: "<a> <span>",
      occ: "Only occupies width of their content",
      wh: "Width & height can not be set",
      c: RED,
    },
    {
      t: "Replaced inline elements",
      tags: "<img> <input>",
      occ: "Only occupies width of their content",
      wh: "Width & height can be set",
      c: GREEN,
    },
  ];
  return (
    <div className="mt-6 flex flex-col gap-5">
      <div className="grid grid-cols-3 gap-6">
        {cols.map((c) => (
          <div key={c.t} className="panel dk flex flex-col gap-4 !p-6">
            <span className="text-[36px] font-bold" style={{ color: PURPLE }}>
              {c.t}
            </span>
            <span className="mono text-[26px] opacity-80">{c.tags}</span>
            <span className="text-[26px] font-bold" style={{ color: BLUE }}>
              {c.occ}
            </span>
            <span
              className="text-[26px] font-bold"
              style={{ color: c.c === GREEN ? "#8ce99a" : "#ff8787" }}
            >
              {c.wh}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        {both && <Chip kind="good">more common on block elements</Chip>}
        <Chip kind="soft">very different: block vs regular inline</Chip>
        <Chip kind="solid">need to change to inline-block so min/max width can apply</Chip>
      </div>
    </div>
  );
}

/* ------------------------------ MAX WIDTH ------------------------------ */
const mwOpener: SlideDef = {
  title: "Max width",
  steps: 1,
  render: (_s, n) =>
    opener(
      n,
      "Max width",
      "max-width",
      ["max-width-property", "block-and-inline", "design-guidance"],
      "ink",
    ),
};
const mwStamp: SlideDef = { title: "More difficult", steps: 1, render: (_s, n) => stamp(n) };

const mwDef: SlideDef = {
  title: "Maximum width",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Ensures elements are responsive for different screen sizes.">
        Maximum width
      </Title>
      <div className="mt-8 rounded-3xl bg-[#1b1d22] p-8 text-white">
        <ThreeProps dim="width" show={[0, 1]} />
      </div>
    </Slide>
  ),
};

const mwDisplay: SlideDef = {
  title: "Max-width and display",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="max-width behaves differently depending on the display property of the HTML element."
      >
        Block and inline elements
      </Title>
      <DisplayCols />
    </Slide>
  ),
};

const mwBlock: SlideDef = {
  title: "Max-width on block elements",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Sets the maximum width an element can be while it can still go narrower."
      >
        max-width on block elements
      </Title>
      <div className="mt-6 grid grid-cols-2 gap-14">
        <div className="flex flex-col gap-5">
          <span className="mono text-[30px] font-bold" style={{ color: GREEN }}>
            width: 1200px;
          </span>
          <BrowserBox browser={1800} el={1200} label="browser" />
          <BrowserBox browser={800} el={1200} />
          <Chip kind="soft">
            block element stays at 1200px · extends beyond the browser when narrower
          </Chip>
        </div>
        <div
          className="flex flex-col gap-5 transition-all duration-500"
          style={{ opacity: step === 1 ? 1 : 0.12 }}
        >
          <span className="mono text-[30px] font-bold" style={{ color: GREEN }}>
            max-width: 1200px;
          </span>
          <BrowserBox browser={1800} el={1200} />
          <BrowserBox browser={800} el={800} />
          <Chip kind="solid">block element reduces when the browser is narrower</Chip>
        </div>
      </div>
    </Slide>
  ),
};

const mwBlockGuide: SlideDef = {
  title: "Max-width block guidance",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Using max-width on a main container ensures content does not go too wide on larger screens."
      >
        max-width block element guidance
      </Title>
      <SiteWin url="fairpoint.app">
        <SiteMock
          brand="Fairpoint"
          accent="#9c36b5"
          col={step === 0 ? 1200 : 900}
          container
          center
          head={
            <>
              Give your community
              <br />
              <span style={{ color: "#9c36b5" }}>skin in the game</span>
            </>
          }
          sub="Fairpoint helps you grant equity to anyone that adds value to your company."
          buttons={["Get started"]}
        >
          <Note x={420} y={452}>
            {step === 0
              ? "container width stays at 1200px when the browser is wider"
              : "container scales down with the browser as it is not a fixed width"}
          </Note>
        </SiteMock>
      </SiteWin>
    </Slide>
  ),
};

const mwInline: SlideDef = {
  title: "Max-width on inline elements",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Sets the maximum width an element can be while it won't go narrower.">
        max-width on inline elements
      </Title>
      <div className="mt-6 grid grid-cols-2 gap-14">
        <div className="flex flex-col gap-5">
          <span className="mono text-[30px] font-bold" style={{ color: GREEN }}>
            width: 1200px;
          </span>
          <BrowserBox browser={1800} el={1200} />
          <BrowserBox browser={800} el={1200} />
        </div>
        <div className="flex flex-col gap-5">
          <span className="mono text-[30px] font-bold" style={{ color: GREEN }}>
            max-width: 1200px;
          </span>
          <BrowserBox browser={1800} el={1200} />
          <BrowserBox browser={800} el={1200} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-4">
        <Chip kind="solid">same behavior</Chip>
        <Chip kind="soft">inline element extends beyond the browser when it is narrower</Chip>
        <Chip kind="soft">we will fix this later with %</Chip>
      </div>
    </Slide>
  ),
};

function ImgPage({ w, page, note }: { w: number; page: number; note: string }) {
  return (
    <div className="flex flex-col gap-5">
      <div
        className="relative overflow-hidden rounded-xl border-[3px] border-white/30 bg-white"
        style={{ width: page, height: 400 }}
      >
        <div className="mx-auto mt-8 text-center text-[28px] font-bold text-[#212529]">
          Fairpoint
        </div>
        <div
          className="absolute top-[110px] overflow-hidden"
          style={{
            left: 20,
            width: w,
            height: 250,
            border: `5px solid ${RED}`,
            background: "linear-gradient(150deg,#e5dbff,#9775fa)",
          }}
        >
          <div className="mx-auto mt-10 h-24 w-3/4 rounded-xl bg-white/80" />
        </div>
      </div>
      <Chip kind="solid">{note}</Chip>
    </div>
  );
}

const mwImgA: SlideDef = {
  title: "Max-width inline guidance — wide",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Using max-width on images creates a responsive layout.">
        max-width inline element guidance
      </Title>
      <div className="mt-8">
        <ImgPage
          w={1000}
          page={1400}
          note="image width stays at 1000px when the browser is wider"
        />
      </div>
    </Slide>
  ),
};

const mwImgB: SlideDef = {
  title: "Max-width inline guidance — narrow",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Using max-width on images creates a responsive layout.">
        max-width inline element guidance
      </Title>
      <div className="mt-8 flex items-start gap-10">
        <ImgPage
          w={560}
          page={620}
          note="image scales down with the browser as it is not a fixed width"
        />
        <Chip kind="good">we will get this working later with %</Chip>
      </div>
    </Slide>
  ),
};

const widthTable = (rowsMin: boolean, n: number) => {
  const rows: React.ReactNode[][] = [
    [
      <b style={{ color: GREEN }}>width</b>,
      "Sets a fixed width",
      "Block",
      "Remains fixed when screen size narrows or expands",
      "Sidebar",
    ],
    ["", "", "Inline", "", "Small images & icons"],
    [
      <b style={{ color: BLUE }}>max-width</b>,
      "Sets an element's width that it won't exceed",
      "Block",
      "Will shrink when screen size narrows",
      <span>
        Container <b style={{ color: RED }}>· very common</b>
      </span>,
    ],
    [
      "",
      "",
      "Inline",
      "Won't shrink when screen size narrows",
      <span>
        Images <b style={{ color: RED }}>· needs more work to achieve</b>
      </span>,
    ],
  ];
  if (rowsMin) {
    rows.push(
      [
        <b style={{ color: PURPLE }}>min-width</b>,
        "Sets an element's width that it won't shrink below",
        "Block",
        "Will expand when screen size widens",
        <span>
          Grid section <b style={{ color: RED }}>· haven't covered</b>
        </span>,
      ],
      [
        "",
        "",
        "Inline",
        "Content won't wrap onto another line",
        <span>
          Tags <b style={{ color: RED }}>· less common</b>
        </span>,
      ],
    );
  }
  return (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md">Width summary</Title>
      <div className="mt-4">
        <SpecTable
          head={["Property", "Description", "Display", "Browser size behavior", "Example"]}
          rows={rows}
        />
      </div>
      <div className="mt-4">
        <Chip kind="solid">
          {rowsMin
            ? "max-width is what we will use in our project"
            : "what we will use in our project: max-width"}
        </Chip>
      </div>
    </Slide>
  );
};

const mwSummary: SlideDef = {
  title: "Width summary",
  steps: 1,
  render: (_s, n) => widthTable(false, n),
};

/* ------------------------------ MIN WIDTH ------------------------------ */
const nwOpener: SlideDef = {
  title: "Min width",
  steps: 1,
  render: (_s, n) =>
    opener(
      n,
      "Min width",
      "min-width",
      ["min-width-property", "block-and-inline", "design-guidance"],
      "light",
    ),
};
const nwStamp: SlideDef = {
  title: "More difficult (min)",
  steps: 1,
  render: (_s, n) => stamp(n, "ink"),
};

const nwThree: SlideDef = {
  title: "Maximum and minimum width",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title size="md" lead="Ensures elements are responsive for different screen sizes.">
        Maximum and minimum width
      </Title>
      <div className="mt-8 rounded-3xl bg-[#1b1d22] p-8 text-white">
        <ThreeProps dim="width" />
      </div>
    </Slide>
  ),
};

const nwDisplay: SlideDef = {
  title: "Max/min-width and display",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="max-width & min-width behave differently depending on the display property of the HTML element."
      >
        Block and inline elements
      </Title>
      <DisplayCols both />
    </Slide>
  ),
};

const nwBlock: SlideDef = {
  title: "Min-width on block elements",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title size="md" lead="Sets the minimum width an element can be while it can still go wider.">
        min-width on block elements
      </Title>
      <div className="mt-6 grid grid-cols-2 gap-14">
        <div className="flex flex-col gap-5">
          <span className="mono text-[30px] font-bold" style={{ color: GREEN }}>
            width: 1200px;
          </span>
          <BrowserBox browser={1800} el={1200} />
          <BrowserBox browser={800} el={1200} />
        </div>
        <div
          className="flex flex-col gap-5 transition-all duration-500"
          style={{ opacity: step === 1 ? 1 : 0.12 }}
        >
          <span className="mono text-[30px] font-bold" style={{ color: GREEN }}>
            min-width: 1200px;
          </span>
          <BrowserBox browser={1800} el={1800} elLabel="1800px · goes wider" />
          <BrowserBox browser={800} el={1200} elLabel="1200px · extends beyond browser" />
        </div>
      </div>
    </Slide>
  ),
};

/** Three-column app layout (sidebar / middle / right) for the min-width guidance. */
function GridMock({ narrow }: { narrow: boolean }) {
  return (
    <div className="relative bg-white" style={{ width: 1500, height: 520 }}>
      <div className="absolute left-0 top-0 h-full w-[220px] border-r-2 border-[#dee2e6] p-6 text-[24px] font-bold text-[#37b24d]">
        Lingolo
        {["Learn", "Leaders", "Quests", "Shop", "Profile"].map((x) => (
          <div key={x} className="mt-5 text-[20px] font-semibold text-[#495057]">
            ▪ {x}
          </div>
        ))}
      </div>
      <div
        className="absolute top-0 h-full"
        style={{
          left: 260,
          width: narrow ? 520 : 640,
          border: `5px solid ${RED}`,
          background: "rgba(255,107,107,.22)",
        }}
      >
        <div className="m-6 rounded-xl bg-[#94d82d] p-4 text-[22px] font-bold text-[#2b8a3e]">
          Unit 1 · Form basic sentences
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="mx-auto mt-6 h-[60px] w-[60px] rounded-full bg-[#b2f2bb]"
            style={{ marginLeft: 150 + (i % 2) * 90 }}
          />
        ))}
      </div>
      <div
        className="absolute right-6 top-6 rounded-xl border-2 border-[#dee2e6] p-5 text-[20px] text-[#495057]"
        style={{ width: narrow ? 520 : 400 }}
      >
        <b>Try Super for free</b>
        <div className="mt-3 h-12 rounded-lg bg-[#4c6ef5]" />
        <div className="mt-4 h-24 rounded-lg bg-[#f1f3f5]" />
      </div>
    </div>
  );
}

const nwGuideA: SlideDef = {
  title: "Min-width block guidance — grid",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Useful for maintaining a section width in a grid layout so it does not become too narrow."
      >
        min-width block element guidance
      </Title>
      <SiteWin url="lingolo.app">
        <GridMock narrow={false} />
        <Note x={800} y={430} color="#7048e8">
          grid layout · we haven't covered it yet
        </Note>
        <Note x={330} y={440}>
          middle section has min-width
        </Note>
      </SiteWin>
    </Slide>
  ),
};

const nwGuideB: SlideDef = {
  title: "Min-width block guidance — user friendly",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="ink" module={MOD} n={n}>
      <Title
        size="md"
        lead="Useful for maintaining a section width in a grid layout so it does not become too narrow."
      >
        min-width block element guidance
      </Title>
      <SiteWin url="lingolo.app">
        <GridMock narrow />
        <Note x={300} y={440}>
          won't go below a certain width to remain user friendly
        </Note>
      </SiteWin>
    </Slide>
  ),
};

const nwInline: SlideDef = {
  title: "Min-width on inline elements",
  steps: 1,
  render: (_s, n) => {
    const col = (label: string, style: React.CSSProperties, note: string) => (
      <div className="flex flex-col gap-4">
        <span className="mono text-[28px] font-bold" style={{ color: BLUE }}>
          {label}
        </span>
        <div
          className="relative flex flex-col items-start gap-5"
          style={{ width: 420, height: 230 }}
        >
          {["Short Text", "Some Longer Text"].map((t) => (
            <span
              key={t}
              className="text-[28px]"
              style={{
                display: "inline-block",
                border: `4px solid ${GREEN}`,
                background: "rgba(81,207,102,.18)",
                padding: "6px 12px",
                color: "#d3f9d8",
                ...style,
              }}
            >
              {t}
            </span>
          ))}
          {label.startsWith("min") && (
            <div
              className="absolute"
              style={{ left: 300, top: -10, height: 250, borderLeft: `4px dashed ${RED}` }}
            />
          )}
        </div>
        <span className="text-[26px] font-bold" style={{ color: RED }}>
          {note}
        </span>
      </div>
    );
    return (
      <Slide tone="ink" module={MOD} n={n}>
        <Title
          size="md"
          lead="Sets the minimum width an element can be while it can still go wider."
        >
          min-width on inline elements
        </Title>
        <div className="mt-8 grid grid-cols-3 gap-8">
          {col("no width", {}, "width determined by content")}
          {col("width: 300px;", { width: 300 }, "text wraps")}
          {col("min-width: 300px;", { minWidth: 300 }, "sets a minimum width")}
        </div>
      </Slide>
    );
  },
};

const nwInlineGuide: SlideDef = {
  title: "Min-width inline guidance",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module={MOD} n={n}>
      <Title
        size="md"
        lead="Sometimes useful for spans as it ensures text does not become too narrow & improves visual consistency."
      >
        min-width inline element guidance
      </Title>
      <div className="card mt-8 !p-8" style={{ background: "#fff" }}>
        <div className="text-[26px] font-bold text-[#495057]">Explore related searches</div>
        <div className="mt-5 flex flex-wrap gap-3">
          {[
            "Baby gifts",
            "Gifts for Dad",
            "Gifts for Mum",
            "Gifts",
            "Gifts for Kids",
            "Gifts for Her",
            "Gifts for Him",
            "Birthday gifts",
          ].map((t) => (
            <span
              key={t}
              className="rounded-full bg-[#f1f3f5] px-5 py-2 text-[24px] text-[#212529]"
              style={{
                minWidth: 130,
                textAlign: "center",
                outline: t === "Gifts" ? `4px solid ${RED}` : undefined,
                outlineOffset: 3,
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 flex gap-4">
        <Chip kind="solid">could be used on tags</Chip>
        <Chip kind="soft">short tags keep a consistent minimum width</Chip>
      </div>
    </Slide>
  ),
};

const nwSummary: SlideDef = {
  title: "Width summary (with min-width)",
  steps: 1,
  render: (_s, n) => widthTable(true, n),
};

export const BATCH5_WIDTH: SlideDef[] = [
  mwOpener,
  mwStamp,
  mwDef,
  mwDisplay,
  mwBlock,
  mwBlockGuide,
  mwInline,
  mwImgA,
  mwImgB,
  mwSummary,
  nwOpener,
  nwStamp,
  nwThree,
  nwDisplay,
  nwBlock,
  nwGuideA,
  nwGuideB,
  nwInline,
  nwInlineGuide,
  nwSummary,
];

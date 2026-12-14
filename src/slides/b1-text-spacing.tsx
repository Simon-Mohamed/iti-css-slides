import { MoveVertical } from "lucide-react";
import { Chip, Decl, SectionOpener, Slide, Title, Win } from "./kit";
import type { SlideDef } from "./kit";
import { Hero, QuillFeature, QuillHero } from "./mocks";

const LOREM =
  "Unlock the simplicity of online journaling and say goodbye to the hassle of pen and paper.";

const sec: SlideDef = {
  title: "Text spacing",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener
      n={n}
      module="css-text"
      parent="CSS Text"
      title="Text spacing"
      selector="text-spacing"
      items={["text-align", "line-height", "letter-spacing"]}
      icon={<MoveVertical size={50} />}
      track={1}
    />
  ),
};

const align: SlideDef = {
  title: "text-align",
  steps: 2,
  render: (step, n) => (
    <Slide tone="ink" module="text-spacing" n={n}>
      <Title size="md" lead="Specifies the horizontal alignment of text within an element.">
        text-align
      </Title>
      {step === 0 ? (
        <>
          <div className="mt-24 flex justify-center">
            <Decl prop="text-align" value="center" size={92} />
          </div>
          <div className="mt-20 grid grid-cols-4 gap-6">
            {[
              ["left", "default · easiest to read for paragraphs"],
              ["center", "often used for headings"],
              ["right", ""],
              ["justify", "every line takes the full width"],
            ].map(([v, d]) => (
              <div key={v} className={`card !p-6 ${v === "left" ? "is-on" : ""}`}>
                <p className="text-[24px] leading-snug" style={{ textAlign: v as "left" }}>
                  {LOREM}
                </p>
                <div className="mono mt-4 text-[26px] font-bold text-primary">{v}</div>
                <div className="mono text-[18px] opacity-70">{d || " "}</div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-14 grid grid-cols-2 gap-12">
          <div>
            <div className="font-display text-[54px] font-extrabold text-primary">
              Block elements
            </div>
            <div
              className="mt-6 rounded-[24px] border-[3px] border-white/30 p-8"
              style={{ height: 330 }}
            >
              <div className="mono rounded-[10px] border-[3px] border-primary bg-primary/15 py-5 text-center text-[36px] font-bold">
                Playing with CSS
              </div>
              <div className="mono mt-2 text-[22px] text-primary">{"<h1>"}</div>
              <Chip className="mt-8">text can move: the box is the full width</Chip>
            </div>
          </div>
          <div>
            <div
              className="font-display text-[54px] font-extrabold"
              style={{ color: "oklch(0.78 0.16 150)" }}
            >
              Inline elements
            </div>
            <div
              className="mt-6 rounded-[24px] border-[3px] border-white/30 p-8"
              style={{ height: 330 }}
            >
              <span
                className="mono inline-block rounded-[10px] border-[3px] bg-white/10 px-4 py-2 text-[36px] font-bold underline"
                style={{ borderColor: "oklch(0.7 0.17 150)" }}
              >
                Link
              </span>
              <div className="mono mt-2 text-[22px]" style={{ color: "oklch(0.78 0.16 150)" }}>
                {"<a>"}
              </div>
              <Chip kind="good" className="mt-8">
                no spare space for the text to move
              </Chip>
            </div>
          </div>
        </div>
      )}
    </Slide>
  ),
};

const alignGuide: SlideDef = {
  title: "text-align guidance",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module="text-spacing" n={n}>
      <Title
        size="sm"
        lead="Don’t justify text. Long blocks of text should be left-aligned, and never center large blocks of text."
      >
        text-align guidance
      </Title>
      <Win
        url={step === 0 ? "wavy.video" : "zerofold.app"}
        className="absolute bottom-0 left-0"
        style={{ width: 1400, height: 590 }}
      >
        {step === 0 ? (
          <Hero
            brand="Wavy"
            head={<>Easiest platform to make and record videos</>}
            sub="Live streaming studio, video editor, thumbnail maker, video hosting and stock library combined in one platform."
            btns={["Create video"]}
            st={{ hFs: 60, hW: 700, accent: "#f2b800" }}
            w={1400}
            h={538}
            m={{ mark: ["h", "p"], notes: { h: "center", p: "center" } }}
          />
        ) : (
          <Hero
            brand="Zerofold"
            align="left"
            head={<>Helping build design systems that everybody loves</>}
            sub="Zerofold creates a central hub for designers, engineers, product and marketing teams. Connect everyone with your design system and make your whole org happier."
            btns={["Sign up free", "Request a demo"]}
            st={{ hFs: 56, hW: 700, accent: "#ec3f7f", hTa: "left", pTa: "left" }}
            w={1400}
            h={538}
            m={{ mark: ["h", "p"], notes: { h: "left", p: "left" } }}
          />
        )}
      </Win>
    </Slide>
  ),
};

const lineHeight: SlideDef = {
  title: "line-height",
  steps: 3,
  render: (step, n) => (
    <Slide tone={step === 2 ? "light" : "ink"} module="text-spacing" n={n}>
      <Title
        size="md"
        lead={
          step === 2
            ? "Headings below 1.5, regular text 1.5–2, to improve readability."
            : "Sets the height of a line of text, commonly used for the distance between lines."
        }
      >
        {step === 2 ? "line-height guidance" : "line-height"}
      </Title>
      {step === 0 && (
        <>
          <div className="mt-24 flex justify-center">
            <Decl prop="line-height" value="1.5" size={96} />
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8">
            <div className="card is-on !p-8">
              <div className="mono text-[34px] font-bold text-primary">unitless</div>
              <p className="mt-2 text-[28px]">
                just a number that multiplies the font size · <b>commonly used</b>
              </p>
            </div>
            <div className="card !p-8">
              <div className="mono text-[34px] font-bold text-primary">
                pixels · percentage · ems
              </div>
              <p className="mt-2 text-[28px]">other units</p>
            </div>
          </div>
        </>
      )}
      {step === 1 && (
        <div className="mt-12 grid grid-cols-3 gap-8">
          {[1, 1.5, 2].map((v) => (
            <div key={v} className={`card !p-8 ${v === 1.5 ? "is-on" : ""}`}>
              <p className="text-[30px]" style={{ lineHeight: v }}>
                {LOREM} Reflect on what matters and keep it in one place.
              </p>
              <div className="mono mt-5 text-[34px] font-bold text-primary">line-height: {v}</div>
            </div>
          ))}
        </div>
      )}
      {step === 2 && (
        <Win
          url="recover.app"
          className="absolute bottom-0 left-0"
          style={{ width: 1400, height: 560 }}
        >
          <Hero
            brand="Recover"
            align="left"
            head={<>Recover up to 30% of abandoned carts with live agents</>}
            sub="Use personalized SMS outreach from real humans to win back customers, all without changing your existing tech stack."
            btns={["Get started"]}
            st={{ hFs: 54, hLh: 1.2, pLh: 1.6, hTa: "left", pTa: "left", accent: "#1c7be6" }}
            w={1400}
            h={508}
            m={{ mark: ["h", "p"], notes: { h: "1.2", p: "1.6" } }}
          />
        </Win>
      )}
    </Slide>
  ),
};

const letter: SlideDef = {
  title: "letter-spacing",
  steps: 3,
  render: (step, n) => (
    <Slide tone={step === 2 ? "light" : "ink"} module="text-spacing" n={n}>
      <Title
        size="md"
        lead={
          step === 2
            ? "A small negative px value on headings improves readability."
            : "Sets the horizontal space between characters."
        }
      >
        {step === 2 ? "letter-spacing guidance" : "letter-spacing"}
      </Title>
      {step === 0 && (
        <>
          <div className="mt-24 flex justify-center">
            <Decl prop="letter-spacing" value="8px" size={96} />
          </div>
          <div className="mt-16 flex gap-8">
            <div className="card is-on flex-1 !p-8">
              <div className="mono text-[34px] font-bold text-primary">
                pixels · percentage · ems
              </div>
              <p className="mt-2 text-[28px]">
                pixels are <b>commonly used</b>
              </p>
            </div>
            <div className="card flex-1 !p-8">
              <div className="mono text-[34px] font-bold text-primary">no unitless value</div>
              <p className="mt-2 text-[28px]">a bare number is not valid here</p>
            </div>
          </div>
        </>
      )}
      {step === 1 && (
        <div className="mt-12 grid grid-cols-2 gap-8">
          {[0, 4, 8, -2].map((v) => (
            <div key={v} className={`card !p-8 ${v === 0 ? "is-on" : ""}`}>
              <div
                className="font-display text-[84px] font-extrabold leading-none"
                style={{ letterSpacing: v }}
              >
                Mindful
              </div>
              <div className="mono mt-4 text-[30px] font-bold text-primary">
                letter-spacing: {v}px{v === 0 ? " (default)" : ""}
              </div>
            </div>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="mt-12 grid grid-cols-2 gap-10">
          <div className="card !p-10">
            <div className="font-display text-[96px] font-extrabold leading-[1.05]">
              Customer relationship magic.
            </div>
            <Chip className="mt-6">letter-spacing: 0</Chip>
          </div>
          <div className="card is-on !p-10">
            <div
              className="font-display text-[96px] font-extrabold leading-[1.05]"
              style={{ letterSpacing: -3.6 }}
            >
              Customer relationship magic.
            </div>
            <Chip kind="good" className="mt-6">
              letter-spacing: -3.6px
            </Chip>
          </div>
        </div>
      )}
    </Slide>
  ),
};

const quill: SlideDef = {
  title: "Quill homepage: spacing",
  steps: 5,
  render: (step, n) => {
    const lead = [
      "text-align: center on the hero",
      "text-align: center for the heading, left for the text",
      "line-height: 1.2 for headings, 1.5 for text",
      "line-height again in the feature block",
      "letter-spacing: -2px on the heading",
    ][step]!;
    return (
      <Slide tone="light" module="quill-homepage" n={n}>
        <Title size="sm" lead={lead}>
          Quill homepage
        </Title>
        <Win
          url="quill.app"
          className="absolute bottom-0 left-0"
          style={{ width: 1500, height: 572 }}
        >
          {step === 0 && (
            <QuillHero m={{ mark: ["h1", "p"], notes: { h1: "center", p: "center" } }} />
          )}
          {step === 1 && (
            <QuillFeature
              m={{
                mark: ["head", "sub", "para"],
                notes: { head: "center", sub: "left", para: "left" },
              }}
            />
          )}
          {step === 2 && <QuillHero m={{ mark: ["h1", "p"], notes: { h1: "1.2", p: "1.5" } }} />}
          {step === 3 && (
            <QuillFeature
              m={{ mark: ["head", "sub", "para"], notes: { head: "1.2", sub: "1.2", para: "1.5" } }}
            />
          )}
          {step === 4 && (
            <QuillFeature m={{ mark: ["head"], notes: { head: "-2px" } }} t={{ headLs: -2 }} />
          )}
        </Win>
      </Slide>
    );
  },
};

export const BATCH1_TEXT_SPACING: SlideDef[] = [sec, align, alignGuide, lineHeight, letter, quill];

import { Palette } from "lucide-react";
import { Chip, Code, Decl, SectionOpener, Slide, Title } from "./kit";
import type { SlideDef } from "./kit";

const sec: SlideDef = {
  title: "Color",
  steps: 1,
  render: (_s, n) => (
    <SectionOpener
      n={n}
      module="css-color"
      parent="CSS Color"
      title="Color"
      selector="color"
      items={["named-colors", "color-systems", "color-property", "color-palettes"]}
      icon={<Palette size={50} />}
    />
  ),
};

const NAMED = [
  ["red", "#ff0000"],
  ["yellow", "#ffff00"],
  ["blue", "#0000ff"],
  ["green", "#008000"],
  ["salmon", "#fa8072"],
  ["khaki", "#f0e68c"],
  ["aquamarine", "#7fffd4"],
  ["olive", "#808000"],
];
const named: SlideDef = {
  title: "Named colors",
  steps: 2,
  render: (step, n) => (
    <Slide tone="light" module="color" n={n}>
      <Title size="md" lead="CSS has 147 named colors, written as plain English words.">
        Named colors
      </Title>
      <div className="mt-12 grid grid-cols-4 gap-6">
        {NAMED.map(([c], i) => (
          <div
            key={c}
            className="card fade-in overflow-hidden !p-0"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div style={{ height: 90, background: c }} />
            <div className="mono p-5 text-[32px] font-bold">{c}</div>
          </div>
        ))}
      </div>
      {step === 1 && (
        <div className="fade-in mt-8 flex items-center gap-6 rounded-[28px] border-[3px] border-primary bg-primary-soft p-8">
          <Chip kind="solid">heads up</Chip>
          <span className="text-[34px] font-semibold">
            Named colors are not suitable for professional projects: there are too few to express a
            brand.
          </span>
        </div>
      )}
    </Slide>
  ),
};

const systems: SlideDef = {
  title: "Color systems",
  steps: 2,
  render: (step, n) => {
    const add = step === 1;
    const dots = add ? ["#ff0000", "#00ff00", "#0000ff"] : ["#00ffff", "#ff00ff", "#ffff00"];
    return (
      <Slide tone="ink" module="color" n={n}>
        <Title
          size="md"
          lead={
            add
              ? "Additive: light mixes towards white. Screens use this."
              : "Subtractive: pigment mixes towards black. Paint and print use this."
          }
        >
          Color systems
        </Title>
        <div className="mt-10 grid grid-cols-[760px_1fr] items-center gap-14">
          <div
            className="relative rounded-[28px] p-6"
            style={{ height: 600, background: add ? "#000" : "#fff", isolation: "isolate" }}
          >
            {dots.map((c, i) => (
              <span
                key={c}
                className="absolute rounded-full"
                style={{
                  width: 360,
                  height: 360,
                  background: c,
                  mixBlendMode: add ? "screen" : "multiply",
                  left: [120, 280, 200][i],
                  top: [60, 60, 230][i],
                }}
              />
            ))}
          </div>
          <div className="flex flex-col gap-8">
            <Chip kind="solid">{add ? "Additive · RGB" : "Subtractive · CMY"}</Chip>
            <div className="panel dk p-8">
              <Code
                size={34}
                code={
                  add
                    ? `.dot {\n  mix-blend-mode: screen;\n}`
                    : `.dot {\n  mix-blend-mode: multiply;\n}`
                }
              />
            </div>
            <div className="text-[34px] font-semibold">
              {add ? "Red + Green + Blue = White" : "Cyan + Magenta + Yellow = Black"}
            </div>
          </div>
        </div>
      </Slide>
    );
  },
};

const pixel: SlideDef = {
  title: "A pixel is RGB lights",
  steps: 1,
  render: (_s, n) => (
    <Slide tone="light" module="color" n={n}>
      <Title
        size="md"
        lead="Every pixel on a screen is made of three tiny lights: red, green and blue."
      >
        A pixel is RGB lights
      </Title>
      <div className="mt-14 flex items-center justify-center gap-16">
        <div className="grid grid-cols-3 gap-3 rounded-[28px] bg-black p-8">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="flex gap-2">
              {["#ff2a2a", "#2aff55", "#2a55ff"].map((c) => (
                <span
                  key={c}
                  className="block h-[110px] w-[36px] rounded-[10px]"
                  style={{ background: c }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-6">
          <Decl prop="color" value="rgb(255 0 0)" size={56} />
          <p className="max-w-[760px] text-[34px] text-muted-foreground">
            Mix the three lights at different strengths and the screen can show millions of colors.
          </p>
        </div>
      </div>
    </Slide>
  ),
};

export const BATCH1_COLOR: SlideDef[] = [sec, named, systems, pixel];

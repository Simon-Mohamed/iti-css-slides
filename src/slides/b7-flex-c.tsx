import { Space, Network, Crosshair } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { SlideDef } from "./kit";
import { Arrow, Browser, Btn, Cap, cont, Dbl, def, FlexDiagram, FX, itm, Lab, S } from "./kit5";
import { Dot, Nav, QBottom, QHero, QNav } from "./b7-mocks";
import { opener } from "./b7-flex-a";

/* ------------------------------ GAP ------------------------------ */
const gapOpener = opener(
  "flexbox",
  "Gap",
  "gap",
  ["flexbox-box-model", "gap-property"],
  <Space size={50} />,
  "light",
);

const boxModel = def("Flexbox and the box model", (n) => (
  <S
    n={n}
    title="Flexbox and the box model"
    lead="Box model properties can still be used in a flexbox layout to control spacing."
  >
    <div className="relative" style={{ width: 1500, height: 440 }}>
      <div
        className="absolute"
        style={{
          ...cont(),
          left: 120,
          top: 110,
          width: 1100,
          height: 220,
          display: "flex",
          alignItems: "center",
          padding: 10,
          gap: 0,
        }}
      >
        <div style={{ ...itm(FX.orange), width: 120, height: 130, margin: "0 40px 0 10px" }} />
        <div style={{ ...itm(FX.green), width: 120, height: 190, marginRight: 60 }} />
        <div style={{ ...itm(FX.blue), width: 120, height: 130, marginRight: 70 }} />
        <div
          style={{ ...itm(FX.yellow), width: 300, height: 90, marginLeft: "auto", padding: 0 }}
        />
      </div>
      <Arrow x={90} y={220} len={1220} c={FX.red} />
      <Arrow x={680} y={60} len={300} dir="d" c={FX.orange} />
      <Lab x={110} y={30} c={FX.red} size={22} w={420}>
        margin can be used to space items
      </Lab>
      <Lab x={900} y={30} c={FX.red} size={22} w={420}>
        padding can be used in flex items
      </Lab>
      <Dbl x={900} y={355} len={320} c={FX.red} />
    </div>
  </S>
));

const gapProp = def("Gap property", (n) => (
  <S n={n} title="Gap property" lead="Sets uniform spacing between flex items on the main axis.">
    <div className="relative" style={{ width: 1500, height: 480 }}>
      <Lab x={20} y={0} c={FX.red} size={22}>
        set on flex container
      </Lab>
      <div className="absolute" style={{ left: 420, top: -4 }}>
        <Cap prop="gap" value="24px" size={44} />
      </div>
      <div className="absolute" style={{ left: 0, top: 80 }}>
        <FlexDiagram
          w={560}
          h={140}
          gap={24}
          align="center"
          items={[
            { w: 56, h: 56 },
            { w: 56, h: 80 },
            { w: 56, h: 64 },
            { w: 56, h: 36 },
          ]}
          extraH={110}
        />
      </div>
      <div className="absolute" style={{ left: 760, top: 60 }}>
        <FlexDiagram
          w={300}
          h={320}
          dir="column"
          gap={24}
          align="flex-start"
          items={[
            { w: 56, h: 56 },
            { w: 80, h: 56 },
            { w: 56, h: 56 },
            { w: 40, h: 40 },
          ]}
          extraH={110}
        />
      </div>
      {[0, 1, 2].map((i) => (
        <Lab key={i} x={30 + i * 100} y={60} c={FX.red} size={18}>
          24px
        </Lab>
      ))}
    </div>
  </S>
));

const marginGuide = def("Margin and gap guidance — margin", (n) => (
  <S
    n={n}
    title="Margin and gap guidance"
    lead="Margin is used when you want different spacing values between flex items."
  >
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="swimmy.app" h={520}>
        <div
          style={{ background: "#10172a", height: "100%", color: "#f1f3f5" }}
          className="flex justify-center gap-8 pt-14"
        >
          <div
            style={{
              ...cont(),
              width: 440,
              padding: 14,
              display: "flex",
              flexDirection: "column",
              height: 360,
            }}
          >
            <div style={{ ...itm(), width: 60, height: 40 }} />
            <div style={{ ...itm(), marginTop: 24, fontSize: 32, fontWeight: 800 }}>
              Contact sales
            </div>
            <div style={{ ...itm(), marginTop: 10, fontSize: 18 }}>
              Get in touch with a Swimmy expert to discuss your needs.
            </div>
            <div style={{ ...itm(), marginTop: "auto", width: 160, padding: 6, fontSize: 16 }}>
              Pick a time
            </div>
          </div>
          <div
            style={{
              width: 440,
              padding: 24,
              background: "#1b2440",
              borderRadius: 14,
              height: 360,
            }}
          >
            <div className="text-[30px] font-extrabold">On-demand demo</div>
            <div className="mt-3 text-[18px] opacity-70">See an in-depth overview of Swimmy.</div>
          </div>
        </div>
      </Browser>
      <Lab x={700} y={300} c={FX.red} size={22} w={420}>
        different margins between items (24px, 10px, auto)
      </Lab>
    </div>
  </S>
));

const gapGuide = def("Margin and gap guidance — gap", (n) => (
  <S
    n={n}
    title="Margin and gap guidance"
    lead="Gap is used when you want uniform spacing values between flex items."
  >
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="swimmy.app" h={520}>
        <div
          style={{ background: "#10172a", height: "100%", color: "#f1f3f5" }}
          className="flex gap-24 px-24 pt-16"
        >
          <div className="text-[34px] font-extrabold">swimmy</div>
          {[
            [
              "Get started",
              ["Book a demo", "Our GitHub app", "Our VS Code plugin", "Our JetBrains plugin"],
            ],
            ["Product", ["How it works", "Product tour", "Pricing"]],
            ["Resources", ["Blog", "Docs", "Case studies"]],
            ["Company", ["About us", "Careers", "Community"]],
          ].map(([h, ls], i) => (
            <div
              key={h as string}
              style={
                i === 0
                  ? { ...cont(), padding: 10, display: "flex", flexDirection: "column", gap: 12 }
                  : { display: "flex", flexDirection: "column", gap: 12 }
              }
            >
              <div className="text-[20px] font-bold">{h as string}</div>
              {(ls as string[]).map((l) => (
                <div
                  key={l}
                  style={i === 0 ? itm(FX.green, { padding: "2px 8px" }) : undefined}
                  className="text-[17px] opacity-80"
                >
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>
      </Browser>
      <Lab x={60} y={250} c={FX.red} size={22}>
        gap: 12px
      </Lab>
    </div>
  </S>
));

const qNoGap = def("Fernly homepage — no gap or margin", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QNav box items />
        <QHero mt={90} />
      </Browser>
      <Lab x={80} y={150} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1180} y={150} c={FX.green} size={22}>
        flex items
      </Lab>
      <Lab x={500} y={150} c={FX.red} size={22}>
        no gap or margin required
      </Lab>
      <Arrow x={60} y={94} len={1380} c={FX.red} />
    </div>
  </S>
));

const qGapFooter = def("Fernly homepage — footer gap", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QBottom footer footerRows mt={30} footerGap={14} />
      </Browser>
      <Lab x={100} y={410} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1120} y={380} c={FX.green} size={22}>
        flex items
      </Lab>
      <Lab x={1120} y={440} c={FX.red} size={22}>
        gap: 14px
      </Lab>
    </div>
  </S>
));

/* ------------------------------ NESTED ------------------------------ */
const nestOpener = opener(
  "flexbox",
  "Nested flexbox",
  "nested-flexbox",
  ["nested-flexbox", "nested-guidance"],
  <Network size={50} />,
);

function Cta({ outline }: { outline: boolean }) {
  return (
    <div
      style={{
        margin: "40px auto 0",
        width: 900,
        padding: 40,
        background: "#ffe066",
        textAlign: "center",
        color: "#212529",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        ...(outline ? cont() : {}),
      }}
    >
      <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.1, ...(outline ? itm() : {}) }}>
        Run more engaging sessions. Get better outcomes.
      </div>
      <div style={{ fontSize: 17, ...(outline ? itm() : {}) }}>
        Effortlessly plan, run and recap super-engaging workshops and trainings in one place.
      </div>
      <div
        style={{
          display: "flex",
          gap: 14,
          padding: outline ? 8 : 0,
          ...(outline ? cont(FX.blue) : {}),
        }}
      >
        <Btn kind="dark">Sign up with Google</Btn>
        <Btn kind="outline" accent="#111827">
          Sign up for free
        </Btn>
      </div>
    </div>
  );
}

const nestedIntro = def("Nested flexbox — intro", (n) => (
  <S
    n={n}
    title="Nested flexbox"
    lead="It is common to have a flexbox layout inside another flexbox layout."
  >
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="workshopr.app" h={520}>
        <Nav brand="Workshopr" right={["Sign in", "Sign up for free"]} />
        <Cta outline />
      </Browser>
      <Lab x={40} y={190} c={FX.purple} size={22} w={220}>
        flex container
      </Lab>
      <Lab x={40} y={380} c={FX.blue} size={22} w={220}>
        nested flex container
      </Lab>
    </div>
  </S>
));

const nestedDiagram = (nested: boolean) =>
  def(nested ? "Nested flexbox — nested container" : "Nested flexbox — items", (n) => (
    <S
      n={n}
      title="Nested flexbox"
      lead="A flex item within a flex container can also function as a flex container itself, allowing for multi-level flex layouts."
    >
      <div className="relative" style={{ width: 1500, height: 460 }}>
        <div
          className="absolute"
          style={{
            ...cont(),
            left: 180,
            top: 20,
            width: 800,
            height: 400,
            padding: 14,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ ...itm(), flex: 2 }} />
          <div style={{ ...itm(), flex: 0.4 }} />
          <div
            style={{
              ...(nested ? cont(FX.red) : itm()),
              flex: 2,
              padding: 14,
              display: "flex",
              gap: 14,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {nested && (
              <>
                <div style={{ ...itm(FX.blue), width: 160, height: 110 }} />
                <div style={{ ...itm(FX.blue), width: 160, height: 110 }} />
              </>
            )}
          </div>
        </div>
        <Lab x={20} y={60} c={FX.purple}>
          flex container
        </Lab>
        <Lab x={1010} y={150} c={FX.green}>
          flex items
        </Lab>
        {nested && (
          <>
            <Lab x={20} y={300} c={FX.red}>
              nested flex container
            </Lab>
            <Lab x={1010} y={330} c={FX.blue}>
              nested flex items
            </Lab>
          </>
        )}
      </div>
    </S>
  ));

const nestNav = def("Nested flexbox guidance — nav", (n) => (
  <S n={n} title="Nested flexbox guidance" lead="Commonly used on navigation menus and footers.">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="demoly.app" h={520}>
        <div
          style={{
            ...cont(),
            margin: "16px 30px 0",
            padding: 10,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ ...itm(), fontSize: 34, fontWeight: 800, padding: "0 10px" }}>demoly</span>
          <div
            style={{
              ...cont(FX.red),
              display: "flex",
              gap: 22,
              alignItems: "center",
              padding: 8,
              fontSize: 20,
            }}
          >
            {["Use cases", "Customers", "Showcase", "Pricing", "Sign in"].map((x) => (
              <span key={x} style={itm(FX.blue, { padding: "4px 10px" })}>
                {x}
              </span>
            ))}
            <Btn style={itm(FX.blue, { background: "#4c6ef5", color: "#fff" })}>
              Get Demoly free
            </Btn>
          </div>
        </div>
        <div className="mt-16 px-24 text-[52px] font-extrabold leading-tight">
          Create engaging
          <br />
          interactive demos
        </div>
      </Browser>
      <Lab x={30} y={150} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={600} y={150} c={FX.red} size={22}>
        nested flex container
      </Lab>
      <Lab x={1200} y={150} c={FX.blue} size={22}>
        nested flex items
      </Lab>
    </div>
  </S>
));

const nestSections: SlideDef = {
  title: "Nested flexbox guidance — sections",
  steps: 2,
  render: (step, n) => (
    <S n={n} title="Nested flexbox guidance" lead="Commonly used in sections and components.">
      <div className="relative" style={{ width: 1500, height: 520 }}>
        <Browser url="workshopr.app" h={520}>
          <Nav brand="Workshopr" right={["Sign in", "Sign up for free"]} />
          <Cta outline />
        </Browser>
        <Lab x={40} y={190} c={FX.purple} size={22} w={220}>
          flex container
        </Lab>
        <Lab x={40} y={380} c={FX.red} size={22} w={220}>
          nested flex container
        </Lab>
        {step === 1 && (
          <div
            className="absolute"
            style={{
              left: 380,
              top: 330,
              width: 740,
              padding: "18px 26px",
              background: "#fff",
              border: `4px solid ${FX.red}`,
              display: "flex",
              gap: 24,
              justifyContent: "center",
            }}
          >
            <Btn kind="dark" style={{ fontSize: 30, padding: "14px 30px", ...itm(FX.blue) }}>
              Sign up with Google
            </Btn>
            <Btn
              kind="outline"
              accent="#111827"
              style={{ fontSize: 30, padding: "14px 30px", ...itm(FX.blue) }}
            >
              Sign up for free
            </Btn>
          </div>
        )}
      </div>
    </S>
  ),
};

const qNested = def("Fernly homepage — nested header", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QNav box items />
        <QHero mt={150} />
      </Browser>
      <Lab x={80} y={150} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={900} y={150} c={FX.red} size={22}>
        nested flex container
      </Lab>
      <div
        className="absolute"
        style={{
          right: 80,
          top: 190,
          padding: "16px 24px",
          background: "#fff",
          border: `4px solid ${FX.red}`,
          display: "flex",
          gap: 18,
          boxShadow: "0 12px 30px rgba(0,0,0,.25)",
        }}
      >
        <Btn kind="outline" style={{ fontSize: 28, padding: "10px 30px", ...itm(FX.blue) }}>
          Login
        </Btn>
        <Btn style={{ fontSize: 28, padding: "10px 30px", ...itm(FX.blue) }}>Register</Btn>
      </div>
    </div>
  </S>
));

const qNestedFooter = def("Fernly homepage — nested footer", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QBottom footer footerRows mt={30} footerGap={10} />
      </Browser>
      <Lab x={100} y={410} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1120} y={380} c={FX.green} size={22}>
        flex items
      </Lab>
      <Lab x={1120} y={420} c={FX.blue} size={22}>
        nested flex containers
      </Lab>
      <div
        className="absolute"
        style={{
          left: 500,
          top: 20,
          padding: 14,
          background: "#fff",
          border: `4px solid ${FX.red}`,
          display: "flex",
          gap: 16,
          boxShadow: "0 12px 30px rgba(0,0,0,.25)",
        }}
      >
        {["f", "◎", "♪", "in", "▶"].map((x) => (
          <Dot key={x} size={52} c="#212529">
            {x}
          </Dot>
        ))}
      </div>
    </div>
  </S>
));

/* ------------------------------ CENTERING ------------------------------ */
const cOpener = opener(
  "flexbox",
  "Centering",
  "centering",
  ["centering-with-flexbox", "horizontal-centering", "vertical-centering", "box-vs-flex-centering"],
  <Crosshair size={50} />,
);

const centerSite = (zoom: boolean) =>
  def(zoom ? "Centering — zoom" : "Centering", (n) => (
    <S
      n={n}
      title="Centering"
      lead="Flexbox offers a modern and flexible approach to centering items vertically and horizontally."
    >
      <div className="relative" style={{ width: 1500, height: 520 }}>
        <Browser url="formwise.app" h={520}>
          <Nav brand="Formwise" right={["Log in", "Book a demo"]} />
          <div
            style={{
              ...cont(),
              margin: "14px auto 0",
              width: 940,
              height: 300,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div style={{ ...itm(), fontSize: 56, fontWeight: 800, padding: "0 16px" }}>
              Unified Data Intake Workflows
            </div>
            <div style={{ ...itm(), fontSize: 18, padding: "2px 10px" }}>
              Build digital experiences, extract and fill documents
            </div>
            <div className="flex gap-3" style={itm(FX.green, { padding: 6 })}>
              <Btn kind="dark">Book a demo</Btn>
              <Btn kind="outline" accent="#111827">
                Get started for free
              </Btn>
            </div>
          </div>
        </Browser>
        <Lab x={20} y={290} c={FX.red} size={22} w={230}>
          centering horizontally
        </Lab>
        <Lab x={1160} y={290} c={FX.red} size={22}>
          centering horizontally
        </Lab>
        <Lab x={720} y={130} c={FX.red} size={22}>
          centering vertically
        </Lab>
        {zoom && (
          <div
            className="absolute grid place-items-center"
            style={{
              left: 520,
              top: 200,
              width: 460,
              height: 300,
              background: "#fff",
              border: `4px solid ${FX.red}`,
              boxShadow: "0 12px 30px rgba(0,0,0,.25)",
            }}
          >
            <div
              style={{ ...cont(), width: 340, height: 220, display: "grid", placeItems: "center" }}
            >
              <div style={{ ...itm(), width: 110, height: 110, borderRadius: "50%" }} />
            </div>
          </div>
        )}
      </div>
    </S>
  ));

/** parent/child demo for centering explanations */
function Demo({
  mode,
  axis,
  content = false,
  h = 190,
  w = 520,
  padStyle,
  none = false,
}: {
  mode: "box" | "flex";
  axis: "h" | "v";
  content?: boolean;
  h?: number;
  w?: number;
  padStyle?: CSSProperties;
  none?: boolean;
}) {
  const child: CSSProperties = itm(FX.blue, { width: 180, height: 60 });
  const parent: CSSProperties = {
    width: w,
    height: h,
    border: `3px solid ${FX.gray}`,
    padding: 14,
    boxSizing: "border-box",
    position: "relative",
  };
  if (mode === "box")
    return (
      <div style={parent}>
        <div
          style={{
            ...cont(),
            height: "100%",
            ...padStyle,
            padding: padStyle?.padding ?? 10,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              ...child,
              ...(axis === "h" && !content ? { margin: "0 auto" } : {}),
              ...(none ? { marginTop: 0 } : {}),
            }}
          />
        </div>
        {none && (
          <span
            className="mono absolute font-bold"
            style={{ left: 190, top: 100, color: FX.red, fontSize: 24 }}
          >
            ✕ no easy way
          </span>
        )}
      </div>
    );
  return (
    <div style={parent}>
      <div
        style={{
          ...cont(),
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "center",
          alignItems: axis === "v" ? "center" : "flex-start",
          padding: padStyle?.padding ?? 10,
        }}
      >
        <div style={{ ...itm(), width: content ? 200 : 180, height: 60 }} />
      </div>
    </div>
  );
}

const hCenter = def("Horizontal centering a container", (n) => (
  <S n={n} title="Horizontal centering a container" lead="">
    <div className="relative grid grid-cols-2 gap-16" style={{ width: 1500, marginTop: -8 }}>
      <div className="relative">
        <div className="text-[40px] font-bold" style={{ color: "#f783ac" }}>
          Box model
        </div>
        <div className="mb-3 text-[22px] opacity-70">
          Margin can be applied left and right to horizontally center child containers
        </div>
        <Cap prop="margin" value="0 auto" size={30} />
        <div className="mt-6">
          <Demo mode="box" axis="h" />
        </div>
        <Lab x={20} y={330} c={FX.red} size={22}>
          applied on child container
        </Lab>
      </div>
      <div className="relative">
        <div className="text-[40px] font-bold" style={{ color: "#f783ac" }}>
          Flexbox
        </div>
        <div className="mb-3 text-[22px] opacity-70">
          Flex properties make it simple to horizontally center flex items
        </div>
        <Cap prop="justify-content" value="center" size={30} />
        <div className="mt-6">
          <Demo mode="flex" axis="h" />
        </div>
        <Lab x={20} y={330} c={FX.red} size={22}>
          applied on flex container
        </Lab>
      </div>
    </div>
  </S>
));

const hContent = def("Horizontal centering content inside a container", (n) => (
  <S n={n} title="Horizontal centering content inside a container" lead="">
    <div className="relative grid grid-cols-2 gap-16" style={{ width: 1500, marginTop: -8 }}>
      {(["box", "flex"] as const).map((m) => (
        <div key={m} className="relative">
          <div className="text-[40px] font-bold" style={{ color: "#f783ac" }}>
            {m === "box" ? "Box model" : "Flexbox"}
          </div>
          <div className="mb-3 text-[22px] opacity-70">
            {m === "box"
              ? "Using padding to create internal space left and right gives the illusion content inside a container is centered"
              : "Box model properties still apply on flex items, so padding can still be used to create internal horizontal space"}
          </div>
          <Cap prop="padding" value="0 200px" size={28} />
          <div className="mt-6">
            <Demo mode={m} axis="h" content padStyle={{ padding: "10px 150px" }} />
          </div>
          <Lab x={20} y={340} c={FX.red} size={22}>
            applied on {m === "box" ? "child container" : "flex item"}
          </Lab>
        </div>
      ))}
    </div>
  </S>
));

const vCenter = def("Vertical centering a container", (n) => (
  <S n={n} title="Vertical centering a container" lead="">
    <div className="relative grid grid-cols-2 gap-16" style={{ width: 1500, marginTop: -8 }}>
      <div>
        <div className="text-[40px] font-bold" style={{ color: "#f783ac" }}>
          Box model
        </div>
        <div className="mb-3 text-[22px] opacity-70">
          There is no easy way to vertically center a child container inside a parent container with
          a set height
        </div>
        <div className="mt-6">
          <Demo mode="box" axis="v" none h={230} />
        </div>
      </div>
      <div>
        <div className="text-[40px] font-bold" style={{ color: "#f783ac" }}>
          Flexbox
        </div>
        <div className="mb-3 text-[22px] opacity-70">
          Flexbox properties make it simple to vertically center flex items when the parent
          container has a set height
        </div>
        <Cap prop="align-items" value="center" size={28} />
        <br />
        <Cap prop="justify-content" value="center" size={28} />
        <div className="mt-4">
          <Demo mode="flex" axis="v" h={230} />
        </div>
      </div>
    </div>
  </S>
));

const vContent = def("Vertical centering content inside a container", (n) => (
  <S
    n={n}
    title="Vertical centering content inside a container"
    lead="Parent container has no set height."
  >
    <div className="relative grid grid-cols-2 gap-16" style={{ width: 1500, marginTop: -8 }}>
      {(["box", "flex"] as const).map((m) => (
        <div key={m} className="relative">
          <div className="text-[40px] font-bold" style={{ color: "#f783ac" }}>
            {m === "box" ? "Box model" : "Flexbox"}
          </div>
          <div className="mb-3 text-[22px] opacity-70">
            {m === "box"
              ? "Padding can be applied to the top and bottom of the child container"
              : "Box model properties still apply on flex items, so padding can be used to create internal vertical space"}
          </div>
          <Cap prop="padding" value="200px 0" size={28} />
          <div className="mt-4 relative" style={{ width: 520 }}>
            <div
              style={{ border: `3px solid ${FX.gray}`, padding: 14, ...(m === "flex" ? {} : {}) }}
            >
              <div
                style={{
                  ...cont(),
                  padding: "50px 14px",
                  display: m === "flex" ? "flex" : "block",
                }}
              >
                <div style={itm(FX.blue, { height: 40, width: 200 })} />
              </div>
            </div>
            <Dbl x={540} y={20} len={50} vertical c={FX.red} />
            <Dbl x={540} y={150} len={50} vertical c={FX.red} />
            <Lab x={560} y={30} c={FX.red} size={22}>
              200px
            </Lab>
            <Lab x={560} y={160} c={FX.red} size={22}>
              200px
            </Lab>
          </div>
          <Lab x={20} y={320} c={FX.red} size={22}>
            applied on {m === "box" ? "child container" : "flex item"}
          </Lab>
        </div>
      ))}
    </div>
  </S>
));

const cTable = def("Centering guidance", (n) => (
  <S n={n} title="Centering guidance" lead="">
    <table className="w-[1500px] border-collapse text-[24px]" style={{ marginTop: -10 }}>
      <thead>
        <tr>
          <th className="border border-[#868e96] p-3" />
          <th className="border border-[#868e96] p-3 text-[34px]" style={{ color: "#f783ac" }}>
            Box model
          </th>
          <th className="border border-[#868e96] p-3 text-[34px]" style={{ color: "#f783ac" }}>
            Flexbox
          </th>
        </tr>
      </thead>
      <tbody>
        {[
          [
            "Horizontally centering a container",
            "margin: 0 auto;",
            "justify-content: center; align-items: center;",
            "Used to center main page containers & sometimes regular content containers",
            "Used to horizontally center regular content containers",
          ],
          [
            "Horizontally centering content inside a container",
            "padding: 0 200px;",
            "padding: 0 200px;",
            "Used for creating equal horizontal space around content inside a container",
            "Used for creating equal horizontal space around content inside a container",
          ],
          [
            "Vertically centering a container",
            "✕",
            "justify-content: center; align-items: center;",
            "No easy way",
            "Used to vertically center regular content containers",
          ],
          [
            "Vertically centering content inside a container",
            "padding: 200px 0;",
            "padding: 200px 0;",
            "Used for creating equal vertical space around content inside a container",
            "Used for creating equal vertical space around content inside a container",
          ],
        ].map(([r, a, b, ad, bd]) => (
          <tr key={r}>
            <td
              className="border border-[#868e96] p-3 text-[26px] font-bold"
              style={{ color: "#da77f2", width: 330 }}
            >
              {r}
            </td>
            {[
              [a, ad],
              [b, bd],
            ].map(([c, d], i) => (
              <td key={i} className="border border-[#868e96] p-3 align-top">
                <div className="mono text-[20px]" style={{ color: FX.green }}>
                  {c}
                </div>
                <div className="mt-1 text-[20px] opacity-70">{d}</div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </S>
));

function Frame({
  n,
  title,
  lead,
  children,
  note,
}: {
  n: number;
  title: string;
  lead: string;
  children: ReactNode;
  note?: ReactNode;
}) {
  return (
    <S n={n} title={title} lead={lead}>
      <div className="relative" style={{ width: 1500, height: 520 }}>
        {children}
        {note}
      </div>
    </S>
  );
}

const hMargin = (variant: 0 | 1) =>
  def(
    variant === 0
      ? "Horizontal centering guidance — margin"
      : "Horizontal centering guidance — margin (2)",
    (n) => (
      <Frame
        n={n}
        title="Horizontal centering guidance"
        lead="Margin is often used to establish a webpage's main container as it is a simple method for horizontal centering."
        note={
          <>
            <Lab x={20} y={330} c={FX.blue} size={22}>
              main container
            </Lab>
            <Lab x={1300} y={170} c={FX.orange} size={22}>
              body tag
            </Lab>
            <Lab x={20} y={430} c={FX.red} size={22}>
              margin
            </Lab>
          </>
        }
      >
        <Browser url="coldmail.app" h={520}>
          <div
            style={{
              border: `4px solid ${FX.orange}`,
              margin: "14px 60px",
              height: 420,
              position: "relative",
            }}
          >
            <div
              style={{
                border: `4px solid ${FX.blue}`,
                margin: "0 130px",
                height: "100%",
                background: variant === 1 ? "#fff3bf" : "#fff",
                padding: 16,
              }}
            >
              <div className="mt-6 text-center text-[44px] font-extrabold leading-tight">
                {variant === 0
                  ? "Cold emails that start warm business conversations"
                  : "Our Secret Sauce"}
              </div>
              <div className="mt-3 text-center text-[18px]">
                {variant === 0
                  ? "Send cold emails and follow-ups with one of our 3 custom products"
                  : "Each day you get five virtual tacos to share meaningful recognition."}
              </div>
            </div>
            <Dbl x={4} y={200} len={126} c={FX.red} />
            <Dbl x={1190} y={200} len={126} c={FX.red} />
          </div>
        </Browser>
      </Frame>
    ),
  );

const hFlex = def("Horizontal centering guidance — flexbox", (n) => (
  <Frame
    n={n}
    title="Horizontal centering guidance"
    lead="Flexbox properties make it simple to horizontally center regular content containers."
    note={
      <>
        <Lab x={130} y={330} c={FX.red} size={22}>
          centering horizontally
        </Lab>
        <Lab x={1160} y={330} c={FX.red} size={22}>
          centering horizontally
        </Lab>
      </>
    }
  >
    <Browser url="formwise.app" h={520}>
      <Nav brand="Formwise" right={["Log in", "Book a demo"]} />
      <div
        style={{
          ...cont(),
          margin: "14px auto 0",
          width: 940,
          height: 300,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div style={{ ...itm(), fontSize: 56, fontWeight: 800, padding: "0 16px" }}>
          Unified Data Intake Workflows
        </div>
        <div style={{ ...itm(), fontSize: 18, padding: "2px 10px" }}>Build digital experiences</div>
      </div>
    </Browser>
  </Frame>
));

const padBtns = (flex: boolean, vertical: boolean) =>
  def(
    `Centering guidance — padding ${flex ? "flex" : "buttons"} ${vertical ? "vertical" : "horizontal"}`,
    (n) => (
      <Frame
        n={n}
        title={vertical ? "Vertical centering guidance" : "Horizontal centering guidance"}
        lead={
          flex
            ? `Padding can be used to create equal internal space ${vertical ? "top and bottom" : "left and right"} on flex containers.`
            : `Padding is used to create equal internal space ${vertical ? "top and bottom" : "left and right"} around containers like cards & elements like anchor tags.`
        }
        note={
          <Lab x={20} y={440} c={FX.red} size={22}>
            padding {vertical ? "top & bottom" : "left & right"}
          </Lab>
        }
      >
        <Browser url="teamkind.app" h={520}>
          {flex ? (
            <div className="mt-8 text-center text-[34px] font-bold" style={{ color: "#7048e8" }}>
              What our customers have said
              <div
                style={{
                  ...cont(),
                  margin: "16px auto 0",
                  width: 520,
                  padding: vertical ? "34px 14px" : "14px 90px",
                  display: "flex",
                  justifyContent: "center",
                  color: "#212529",
                }}
              >
                <div style={itm(FX.green, { padding: 10, fontSize: 18 })}>
                  "It is ridiculously simple. It's a no brainer."
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center gap-8">
              <div className="text-[40px] font-extrabold">Cultivate a Generous Team Culture</div>
              <div className="flex gap-10">
                <Btn
                  style={{
                    ...itm(FX.red, { padding: vertical ? "26px 20px" : "14px 70px" }),
                    background: "#ffd43b",
                    color: "#212529",
                    fontSize: 28,
                    borderRadius: 40,
                  }}
                >
                  Start Your Free Trial
                </Btn>
                <Btn
                  kind="outline"
                  accent="#212529"
                  style={{
                    ...itm(FX.red, { padding: vertical ? "26px 20px" : "14px 70px" }),
                    fontSize: 28,
                    borderRadius: 40,
                  }}
                >
                  Product Tour
                </Btn>
              </div>
            </div>
          )}
        </Browser>
      </Frame>
    ),
  );

const vIcons = def("Vertical centering guidance — flexbox", (n) => (
  <Frame
    n={n}
    title="Vertical centering guidance"
    lead="Flexbox properties are often used to vertically center elements inside a flex container that has a set height."
    note={
      <>
        <Lab x={300} y={250} c={FX.blue} size={22}>
          set height
        </Lab>
        <Lab x={820} y={110} c={FX.orange} size={22}>
          horizontally centered
        </Lab>
        <Lab x={820} y={400} c={FX.orange} size={22}>
          vertically centered
        </Lab>
      </>
    }
  >
    <Browser url="finblog.app" h={520}>
      <div className="mt-8 px-24 text-[36px] font-extrabold">The latest from the blog</div>
      <div className="mt-6 flex justify-center gap-10">
        <Dot size={200} c="#1971c2">
          ◐
        </Dot>
        <div style={{ ...cont(), width: 200, height: 200, display: "grid", placeItems: "center" }}>
          <Dot size={120} c="#0b2a6f">
            ◎
          </Dot>
        </div>
        <Dot size={200} c="#2b8a3e">
          ⌂
        </Dot>
      </div>
    </Browser>
  </Frame>
));

const qMargin = def("Fernly homepage — margin", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <div style={{ border: `4px solid ${FX.red}`, height: 440, margin: "6px 10px" }}>
          <div style={{ border: `4px solid ${FX.blue}`, margin: "0 120px", height: "100%" }}>
            <QNav />
            <QHero mt={120} />
          </div>
        </div>
      </Browser>
      <Lab x={30} y={250} c={FX.blue} size={22}>
        margin
      </Lab>
      <Dbl x={20} y={290} len={110} c={FX.blue} />
      <Dbl x={1360} y={290} len={110} c={FX.blue} />
    </div>
  </S>
));

const qVertical = def("Fernly homepage — vertical flexbox", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QNav style={{ padding: "10px 60px" }} />
        <div
          style={{
            ...cont(),
            margin: "10px 220px 0",
            height: 400,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
          }}
        >
          <div style={{ ...itm(), textAlign: "center", padding: "10px 20px" }}>
            <QHero mt={0} />
          </div>
        </div>
      </Browser>
      <Lab x={60} y={160} c={FX.red} size={22}>
        height set
      </Lab>
      <Lab x={1180} y={160} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1180} y={420} c={FX.green} size={22}>
        flex item
      </Lab>
      <Lab x={110} y={300} c={FX.red} size={22}>
        center
      </Lab>
    </div>
  </S>
));

const qNoSpace = def("Fernly homepage — no space", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QBottom cta mt={30} />
      </Browser>
      <Lab x={70} y={140} c={FX.purple} size={22}>
        flex container
      </Lab>
      <Lab x={1160} y={140} c={FX.green} size={22}>
        flex item
      </Lab>
      <Lab x={1160} y={260} c={FX.red} size={22}>
        no space
      </Lab>
      <Lab x={120} y={260} c={FX.red} size={22}>
        center
      </Lab>
    </div>
  </S>
));

const qPadding = def("Fernly homepage — padding", (n) => (
  <S n={n} module="fernly-homepage" title="Fernly homepage" lead="">
    <div className="relative" style={{ width: 1500, height: 520 }}>
      <Browser url="fernly.app" h={520}>
        <QBottom ctaPad mt={30} />
      </Browser>
      <Lab x={120} y={200} c={FX.red} size={22} w={250}>
        padding sets height
      </Lab>
      <Lab x={1100} y={200} c={FX.red} size={22}>
        padding
      </Lab>
    </div>
  </S>
));

const childOpener = opener(
  "flexbox",
  "Flex children",
  "flex-children",
  ["flex-items-properties", "flex-grow", "flex-shrink", "align-self", "order"],
  <Crosshair size={50} />,
);

export const BATCH7_C: SlideDef[] = [
  gapOpener,
  boxModel,
  gapProp,
  marginGuide,
  gapGuide,
  qNoGap,
  qGapFooter,
  nestOpener,
  nestedIntro,
  nestedDiagram(false),
  nestedDiagram(true),
  nestNav,
  nestSections,
  qNested,
  qNestedFooter,
  cOpener,
  centerSite(false),
  centerSite(true),
  hCenter,
  hContent,
  vCenter,
  vContent,
  cTable,
  hMargin(0),
  hMargin(1),
  hFlex,
  padBtns(false, false),
  padBtns(true, false),
  vIcons,
  padBtns(false, true),
  padBtns(true, true),
  qMargin,
  qVertical,
  qNoSpace,
  qPadding,
  childOpener,
];

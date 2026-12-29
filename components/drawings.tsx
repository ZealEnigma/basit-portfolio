import type { ReactNode } from "react";

/**
 * The page illustrations, copied from design/illustrations-reference.html:
 * shapes, positions, labels, colours and line weights. Each has a second,
 * simpler version for narrow screens, where the full drawing would shrink its
 * labels below 11px. CSS shows one of the two (see "Page illustrations" in
 * globals.css). The finished drawing is the default state; components/motion.tsx
 * adds the class "in" once to draw it. d draws a line, f fades in, 2 to 4 set the delay.
 */

const INK = "#1F2A44";
const LATERITE = "#A4502F";
const RULE = "#CFC9BE";
const PAPER = "#F6F3EE";

type Copy = { title: string; text: string };

function Card({ copy, wide, narrow, plain = false }: { copy: Copy; wide: ReactNode; narrow: ReactNode; plain?: boolean }) {
  return (
    <section className="e2-wrap">
      <div className={`drawing${plain ? " plain" : ""}`} data-draw>
        <div>
          <h2 className="e2-serif" style={{ margin: "0 0 8px", fontWeight: 400, fontSize: 28, lineHeight: 1.6, color: INK }}>
            {copy.title}
          </h2>
          <p style={{ margin: 0, color: "#33363D", fontSize: 15 }}>{copy.text}</p>
        </div>
        <div>
          {wide}
          {narrow}
        </div>
      </div>
    </section>
  );
}

function Svg({ w = 760, h, label, narrow = false, children }: { w?: number; h: number; label: string; narrow?: boolean; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className={narrow ? "narrow" : "wide"}>
      {children}
    </svg>
  );
}

/** One name label, centred unless told otherwise. */
function Name({ x, y, bold = false, anchor = "middle", children }: { x: number; y: number; bold?: boolean; anchor?: "start" | "middle" | "end"; children: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className="nm" style={bold ? { fontWeight: 600 } : undefined}>
      {children}
    </text>
  );
}

/** Home */
export function SpreadsheetsToSystem({ copy }: { copy: Copy }) {
  const label = "A grid of loose spreadsheet cells becomes one connected pipeline of five stages";
  const cells = (x0: number, y0: number, rows: number) => (
    <g fill="none" stroke={RULE} strokeWidth="1.25">
      {Array.from({ length: rows * 4 }, (_, i) => (
        <rect key={i} x={x0 + (i % 4) * 44} y={y0 + Math.floor(i / 4) * 30} width="44" height="30" />
      ))}
    </g>
  );
  return (
    <Card
      copy={copy}
      plain
      wide={
        <Svg h={260} label={label}>
          {cells(40, 60, 4)}
          <text x="40" y="214" className="lbl">
            2023 · TWO COUNTRIES ON SPREADSHEETS
          </text>
          <path className="d d2" pathLength="1" d="M240 120 H330" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <path className="d d2" pathLength="1" d="M322 114 L332 120 L322 126" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <path className="d d3" pathLength="1" d="M372 120 H716" fill="none" stroke={INK} strokeWidth="1.5" />
          <g className="f d3" fill={PAPER} stroke={INK} strokeWidth="1.5">
            <circle cx="372" cy="120" r="9" />
            <circle cx="458" cy="120" r="9" />
            <circle cx="544" cy="120" r="9" />
            <circle cx="630" cy="120" r="9" />
            <circle cx="716" cy="120" r="9" fill={LATERITE} stroke={LATERITE} />
          </g>
          <g className="f d4">
            <Name x={372} y={96}>Enquiry</Name>
            <Name x={458} y={96}>Application</Name>
            <Name x={544} y={96}>Offer</Name>
            <Name x={630} y={96}>Visa</Name>
            <Name x={716} y={96}>Enrolled</Name>
          </g>
          <text x="372" y="214" className="lbl">
            2026 · SEVEN COUNTRIES ON ONE PLATFORM
          </text>
        </Svg>
      }
      narrow={
        <Svg w={300} h={302} label={label} narrow>
          {cells(62, 4, 4)}
          <text x="150" y="150" textAnchor="middle" className="lbl">
            2023 · TWO COUNTRIES
          </text>
          <path className="d d2" pathLength="1" d="M150 166 V204" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <path className="d d2" pathLength="1" d="M144 196 L150 206 L156 196" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <path className="d d3" pathLength="1" d="M20 254 H280" fill="none" stroke={INK} strokeWidth="1.5" />
          <g className="f d3" fill={PAPER} stroke={INK} strokeWidth="1.5">
            <circle cx="20" cy="254" r="9" />
            <circle cx="85" cy="254" r="9" />
            <circle cx="150" cy="254" r="9" />
            <circle cx="215" cy="254" r="9" />
            <circle cx="280" cy="254" r="9" fill={LATERITE} stroke={LATERITE} />
          </g>
          <g className="f d4">
            <Name x={11} y={232} anchor="start">Enquiry</Name>
            <Name x={289} y={232} anchor="end">Enrolled</Name>
          </g>
          <text x="150" y="294" textAnchor="middle" className="lbl">
            2026 · SEVEN COUNTRIES
          </text>
        </Svg>
      }
    />
  );
}

/** Work. The dot is the only part of any drawing that keeps moving. */
export function PlatformAtWork({ copy }: { copy: Copy }) {
  const label = "A student record moves along the GSP pipeline, supported by its modules";
  return (
    <Card
      copy={copy}
      wide={
        <Svg h={280} label={label}>
          <path className="d" pathLength="1" d="M70 120 H690" fill="none" stroke={INK} strokeWidth="1.5" />
          <g className="f d2" fill={PAPER} stroke={INK} strokeWidth="1.5">
            {[70, 225, 380, 535, 690].map((x) => (
              <circle key={x} cx={x} cy="120" r="9" />
            ))}
          </g>
          <g className="f d2">
            <Name x={70} y={96}>Enquiry</Name>
            <Name x={225} y={96}>Application</Name>
            <Name x={380} y={96}>Offer</Name>
            <Name x={535} y={96}>Visa</Name>
            <Name x={690} y={96}>Enrolled</Name>
          </g>
          <circle className="dot" cx="0" cy="0" r="6" fill={LATERITE} />
          <g className="d d3" fill="none" stroke={RULE} strokeWidth="1.25">
            {[147, 302, 457, 612].map((x) => (
              <path key={x} pathLength="1" d={`M${x} 120 V176`} />
            ))}
          </g>
          <g className="f d4" fill="none" stroke={INK} strokeWidth="1.25">
            {[87, 242, 397, 552].map((x) => (
              <rect key={x} x={x} y="176" width="120" height="40" rx="6" />
            ))}
          </g>
          <g className="f d4">
            <Name x={147} y={200}>Agent portal</Name>
            <Name x={302} y={200}>Permissions</Name>
            <Name x={457} y={200}>Reports</Name>
            <Name x={612} y={200}>Commission</Name>
          </g>
          <text x="70" y="256" className="lbl">
            GSP · ONE RECORD FROM FIRST ENQUIRY TO ENROLMENT
          </text>
        </Svg>
      }
      narrow={
        <Svg w={300} h={234} label={label} narrow>
          <path className="d" pathLength="1" d="M20 46 H280" fill="none" stroke={INK} strokeWidth="1.5" />
          <g className="f d2" fill={PAPER} stroke={INK} strokeWidth="1.5">
            {[20, 85, 150, 215, 280].map((x) => (
              <circle key={x} cx={x} cy="46" r="9" />
            ))}
          </g>
          <g className="f d2">
            <Name x={11} y={22} anchor="start">Enquiry</Name>
            <Name x={150} y={22}>Offer</Name>
            <Name x={289} y={22} anchor="end">Enrolled</Name>
          </g>
          <circle className="dot" cx="0" cy="0" r="6" fill={LATERITE} />
          <g className="d d3" fill="none" stroke={RULE} strokeWidth="1.25">
            <path pathLength="1" d="M52 46 V96" />
            <path pathLength="1" d="M248 46 V96" />
            <path pathLength="1" d="M52 136 V152" />
            <path pathLength="1" d="M248 136 V152" />
          </g>
          <g className="f d4" fill="none" stroke={INK} strokeWidth="1.25">
            <rect x="11" y="96" width="130" height="40" rx="6" />
            <rect x="159" y="96" width="130" height="40" rx="6" />
            <rect x="11" y="152" width="130" height="40" rx="6" />
            <rect x="159" y="152" width="130" height="40" rx="6" />
          </g>
          <g className="f d4">
            <Name x={76} y={120}>Agent portal</Name>
            <Name x={224} y={120}>Permissions</Name>
            <Name x={76} y={176}>Reports</Name>
            <Name x={224} y={176}>Commission</Name>
          </g>
          <text x="150" y="222" textAnchor="middle" className="lbl">
            GSP · ONE RECORD
          </text>
        </Svg>
      }
    />
  );
}

/** Practice */
export function ThreeRoutes({ copy }: { copy: Copy }) {
  const label = "A discovery call branches into rate card, fixed quote or audit, and all lead to delivery";
  return (
    <Card
      copy={copy}
      wide={
        <Svg h={280} label={label}>
          <rect x="30" y="116" width="150" height="48" rx="8" fill="none" stroke={LATERITE} strokeWidth="1.75" />
          <Name x={105} y={145} bold>Discovery call</Name>
          <g className="d d2" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M180 140 C230 140 240 60 300 60" />
            <path pathLength="1" d="M180 140 H300" />
            <path pathLength="1" d="M180 140 C230 140 240 220 300 220" />
          </g>
          <g className="f d3" fill="none" stroke={INK} strokeWidth="1.25">
            <rect x="300" y="38" width="220" height="44" rx="8" />
            <rect x="300" y="118" width="220" height="44" rx="8" />
            <rect x="300" y="198" width="220" height="44" rx="8" />
          </g>
          <g className="f d3">
            <Name x={410} y={64}>Rate card · standard work</Name>
            <Name x={410} y={144}>Fixed quote · in 3 working days</Name>
            <Name x={410} y={224}>Growth and Systems Audit</Name>
          </g>
          <g className="d d4" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M520 60 C580 60 590 140 620 140" />
            <path pathLength="1" d="M520 140 H620" />
            <path pathLength="1" d="M520 220 C580 220 590 140 620 140" />
          </g>
          <g className="f d4">
            <rect x="620" y="116" width="110" height="48" rx="8" fill={LATERITE} fillOpacity="0.1" stroke={LATERITE} strokeWidth="1.5" />
            <Name x={675} y={145} bold>Delivery</Name>
          </g>
        </Svg>
      }
      narrow={
        <Svg w={300} h={268} label={label} narrow>
          <rect x="75" y="4" width="150" height="48" rx="8" fill="none" stroke={LATERITE} strokeWidth="1.75" />
          <Name x={150} y={33} bold>Discovery call</Name>
          <g className="d d2" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M150 52 C150 86 47 76 47 112" />
            <path pathLength="1" d="M150 52 V112" />
            <path pathLength="1" d="M150 52 C150 86 253 76 253 112" />
          </g>
          <g className="f d3" fill="none" stroke={INK} strokeWidth="1.25">
            <rect x="1" y="112" width="92" height="44" rx="8" />
            <rect x="104" y="112" width="92" height="44" rx="8" />
            <rect x="207" y="112" width="92" height="44" rx="8" />
          </g>
          <g className="f d3">
            <Name x={47} y={138}>Rate card</Name>
            <Name x={150} y={138}>Fixed quote</Name>
            <Name x={253} y={138}>Audit</Name>
          </g>
          <g className="d d4" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M47 156 C47 192 150 182 150 216" />
            <path pathLength="1" d="M150 156 V216" />
            <path pathLength="1" d="M253 156 C253 192 150 182 150 216" />
          </g>
          <g className="f d4">
            <rect x="95" y="216" width="110" height="48" rx="8" fill={LATERITE} fillOpacity="0.1" stroke={LATERITE} strokeWidth="1.5" />
            <Name x={150} y={245} bold>Delivery</Name>
          </g>
        </Svg>
      }
    />
  );
}

/** About */
export function ArchitectToOperator({ copy }: { copy: Copy }) {
  const label = "A floor plan becomes an organisation and process diagram";
  const plan = (
    <>
      <g className="d" fill="none" stroke={INK} strokeWidth="1.5">
        <path pathLength="1" d="M40 40 H300 V220 H40 Z" />
        <path pathLength="1" d="M150 40 V140 M150 170 V220 M150 140 H300" />
        <path pathLength="1" d="M40 120 H110" />
      </g>
      <path className="d d2" pathLength="1" d="M150 140 A30 30 0 0 1 120 170" fill="none" stroke={RULE} strokeWidth="1.25" />
    </>
  );
  return (
    <Card
      copy={copy}
      wide={
        <Svg h={260} label={label}>
          {plan}
          <text x="40" y="248" className="lbl">
            PLAN · SPACES AND HOW PEOPLE MOVE
          </text>
          <path className="d d2" pathLength="1" d="M330 130 H410" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <path className="d d2" pathLength="1" d="M402 124 L412 130 L402 136" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <g className="f d3" fill="none" stroke={INK} strokeWidth="1.25">
            <rect x="530" y="40" width="120" height="38" rx="6" />
            <rect x="440" y="160" width="100" height="38" rx="6" />
            <rect x="560" y="160" width="100" height="38" rx="6" />
            <rect x="680" y="160" width="60" height="38" rx="6" />
          </g>
          <g className="d d4" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M590 78 V120 H490 V160 M590 120 H710 V160 M610 120 V160" />
          </g>
          <g className="f d3">
            <Name x={590} y={63}>Leadership</Name>
            <Name x={490} y={183}>Intake</Name>
            <Name x={610} y={183}>Delivery</Name>
            <Name x={710} y={183}>Data</Name>
          </g>
          <text x="440" y="248" className="lbl">
            OPERATING MODEL · TEAMS AND HOW WORK MOVES
          </text>
        </Svg>
      }
      narrow={
        <Svg w={300} h={452} label={label} narrow>
          <g transform="translate(-20 -36)">{plan}</g>
          <text x="150" y="210" textAnchor="middle" className="lbl">
            PLAN
          </text>
          <path className="d d2" pathLength="1" d="M150 224 V262" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <path className="d d2" pathLength="1" d="M144 254 L150 264 L156 254" fill="none" stroke={LATERITE} strokeWidth="1.5" />
          <g className="f d3" fill="none" stroke={INK} strokeWidth="1.25">
            <rect x="90" y="280" width="120" height="38" rx="6" />
            <rect x="10" y="376" width="96" height="38" rx="6" />
            <rect x="118" y="376" width="96" height="38" rx="6" />
            <rect x="226" y="376" width="64" height="38" rx="6" />
          </g>
          <g className="d d4" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M150 318 V348 H58 V376 M150 348 H258 V376 M166 348 V376" />
          </g>
          <g className="f d3">
            <Name x={150} y={303}>Leadership</Name>
            <Name x={58} y={399}>Intake</Name>
            <Name x={166} y={399}>Delivery</Name>
            <Name x={258} y={399}>Data</Name>
          </g>
          <text x="150" y="444" textAnchor="middle" className="lbl">
            OPERATING MODEL
          </text>
        </Svg>
      }
    />
  );
}

/** Contact */
export function OnePerson({ copy }: { copy: Copy }) {
  const label = "Three routes converge on one point";
  return (
    <Card
      copy={copy}
      wide={
        <Svg h={220} label={label}>
          <Name x={40} y={54} anchor="start">Hiring for a head of role</Name>
          <Name x={40} y={114} anchor="start">Advice on a platform or AI build</Name>
          <Name x={40} y={174} anchor="start">Something else</Name>
          <g className="d d2" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M270 50 C420 50 470 110 600 110" />
            <path pathLength="1" d="M270 110 H600" />
            <path pathLength="1" d="M270 170 C420 170 470 110 600 110" />
          </g>
          <g className="f d3">
            <circle cx="612" cy="110" r="12" fill={LATERITE} />
            <Name x={636} y={115} anchor="start" bold>Basit</Name>
          </g>
        </Svg>
      }
      narrow={
        <Svg w={300} h={160} label={label} narrow>
          <Name x={0} y={24} anchor="start">Hiring</Name>
          <Name x={0} y={84} anchor="start">Advice</Name>
          <Name x={0} y={144} anchor="start">Something else</Name>
          <g className="d d2" fill="none" stroke={INK} strokeWidth="1.25">
            <path pathLength="1" d="M102 20 C160 20 172 80 226 80" />
            <path pathLength="1" d="M102 80 H226" />
            <path pathLength="1" d="M102 140 C160 140 172 80 226 80" />
          </g>
          <g className="f d3">
            <circle cx="238" cy="80" r="12" fill={LATERITE} />
            <Name x={260} y={85} anchor="start" bold>Basit</Name>
          </g>
        </Svg>
      }
    />
  );
}

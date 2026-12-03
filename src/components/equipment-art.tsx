import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Hand-drawn SVG scenes of the plant equipment we insulate, in the brand palette:
 * aluminium-clad metal, navy steelwork, amber for heat and blue for cold.
 *
 * Every scene shares one 320 × 200 canvas so cards line up. Gradient ids are
 * prefixed with useId(), so a scene can appear several times on one page.
 */

export const artKinds = [
  "boiler",
  "turbine",
  "esp",
  "evaporator",
  "column",
  "pipe-rack",
  "chilled",
  "acoustic",
  "reactor",
  "ahu",
  "furnace",
] as const;

export type ArtKind = (typeof artKinds)[number];

type Defs = { m: string; mv: string; n: string; heat: string; cold: string; bg: string };

const STEEL = "#2a3f60";
const STEEL_DARK = "#1a2c48";
const EDGE = "#26354b";

/* ---------- primitives ---------- */

/** Horizontal clad pipe or vessel with cladding bands. */
function HPipe({ x, y, w, h, d, fill, band = 30, rx }: { x: number; y: number; w: number; h: number; d: Defs; fill?: string; band?: number; rx?: number }) {
  const bands = [];
  for (let bx = x + band; bx < x + w - 4; bx += band) bands.push(bx);
  return (
    <g>
      <rect x={x} y={y + h * 0.55} width={w} height={h * 0.6} fill="#050d1c" opacity=".28" />
      <rect x={x} y={y} width={w} height={h} rx={rx ?? 0} fill={fill ?? `url(#${d.m})`} />
      {bands.map((bx) => (
        <g key={bx}>
          <rect x={bx} y={y} width="1.6" height={h} fill={EDGE} opacity=".4" />
          <rect x={bx + 1.6} y={y} width="1" height={h} fill="#fff" opacity=".35" />
        </g>
      ))}
    </g>
  );
}

/** Vertical clad pipe or vessel with cladding bands. */
function VPipe({ x, y, w, h, d, fill, band = 26 }: { x: number; y: number; w: number; h: number; d: Defs; fill?: string; band?: number }) {
  const bands = [];
  for (let by = y + band; by < y + h - 4; by += band) bands.push(by);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill ?? `url(#${d.mv})`} />
      {bands.map((by) => (
        <g key={by}>
          <rect x={x} y={by} width={w} height="1.6" fill={EDGE} opacity=".4" />
          <rect x={x} y={by + 1.6} width={w} height="1" fill="#fff" opacity=".3" />
        </g>
      ))}
    </g>
  );
}

/** Vertical panel seams across a clad box. */
function Seams({ x, y, w, h, step = 20, opacity = 0.35 }: { x: number; y: number; w: number; h: number; step?: number; opacity?: number }) {
  const xs = [];
  for (let sx = x + step; sx < x + w - 2; sx += step) xs.push(sx);
  return (
    <g opacity={opacity}>
      {xs.map((sx) => (
        <rect key={sx} x={sx} y={y} width="1.2" height={h} fill={EDGE} />
      ))}
    </g>
  );
}

function Rail({ x, y, w }: { x: number; y: number; w: number }) {
  const posts = [];
  for (let px = x; px <= x + w; px += 14) posts.push(px);
  return (
    <g stroke="#4d6488" strokeWidth="1.2">
      <line x1={x} y1={y} x2={x + w} y2={y} strokeWidth="2.4" />
      <line x1={x} y1={y - 12} x2={x + w} y2={y - 12} />
      {posts.map((px) => (
        <line key={px} x1={px} y1={y} x2={px} y2={y - 12} />
      ))}
    </g>
  );
}

function Ladder({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  const rungs = [];
  for (let ry = y1 + 6; ry < y2; ry += 7) rungs.push(ry);
  return (
    <g stroke="#4d6488" strokeWidth="1.2">
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x + 8} y1={y1} x2={x + 8} y2={y2} />
      {rungs.map((ry) => (
        <line key={ry} x1={x} y1={ry} x2={x + 8} y2={ry} />
      ))}
    </g>
  );
}

/** Temperature chip. */
function Chip({ x, y, text, tone = "hot" }: { x: number; y: number; text: string; tone?: "hot" | "cold" | "neutral" }) {
  const w = text.length * 6.2 + 26;
  const bg = tone === "hot" ? "#f2a83a" : tone === "cold" ? "#7aa7f7" : "#e6ecf4";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height="21" rx="10.5" fill={bg} />
      <circle cx="11" cy="10.5" r="3.2" fill="#0f1f3d" opacity=".85" />
      <text x="19" y="14.6" fontSize="10.5" fontWeight="600" fill="#0f1f3d" fontFamily="inherit">
        {text}
      </text>
    </g>
  );
}

/** Shared backdrop: sky gradient, faint structure, ground. */
function Backdrop({ d, glow }: { d: Defs; glow?: "heat" | "cold" }) {
  return (
    <g>
      <rect width="320" height="200" fill={`url(#${d.bg})`} />
      {glow && <rect width="320" height="200" fill={`url(#${glow === "heat" ? d.heat : d.cold})`} />}
      <g fill="#ffffff" opacity=".045">
        <rect x="18" y="0" width="10" height="200" />
        <rect x="150" y="0" width="10" height="200" />
        <rect x="292" y="0" width="10" height="200" />
      </g>
      <rect x="0" y="176" width="320" height="24" fill="#081325" />
      <rect x="0" y="176" width="320" height="1.4" fill="#2f4a72" />
    </g>
  );
}

/* ---------- scenes ---------- */

function Boiler({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* steel frame */}
      <g fill={STEEL}>
        <rect x="38" y="30" width="5" height="146" />
        <rect x="174" y="30" width="5" height="146" />
        <rect x="38" y="96" width="141" height="4" />
      </g>
      {/* chimney */}
      <VPipe x={268} y={10} w={24} h={166} d={d} band={22} />
      <rect x="265" y="6" width="30" height="7" fill={STEEL_DARK} />
      {/* flue duct to chimney */}
      <rect x="168" y="126" width="100" height="30" fill={`url(#${d.m})`} />
      <Seams x={168} y={126} w={100} h={30} step={18} />
      <rect x="168" y="155" width="100" height="4" fill="#050d1c" opacity=".3" />
      {/* platform */}
      <rect x="179" y="98" width="62" height="3.5" fill={STEEL} />
      <Rail x={181} y={98} w={58} />
      <Ladder x={226} y1={101} y2={126} />
      {/* boiler casing */}
      <rect x="48" y="58" width="122" height="118" fill={`url(#${d.mv})`} />
      <Seams x={48} y={58} w={122} h={118} step={20} />
      <rect x="48" y="58" width="122" height="4" fill={EDGE} opacity=".35" />
      {/* firebox glow */}
      <rect x="86" y="146" width="46" height="18" rx="3" fill="#0b1a33" />
      <rect x="90" y="150" width="38" height="10" rx="2" fill="#f2a83a" opacity=".85" />
      <rect x="90" y="150" width="38" height="4" rx="2" fill="#ffd38a" opacity=".9" />
      {/* steam drum */}
      <HPipe x={38} y={32} w={142} h={26} d={d} rx={13} band={28} />
      {/* main steam line */}
      <HPipe x={180} y={38} w={140} h={13} d={d} band={24} />
      <rect x="216" y="32" width="18" height="25" rx="3" fill="#dfe6ee" stroke={EDGE} strokeOpacity=".5" strokeDasharray="3 2" />
      <Chip x={186} y={62} text="Up to 540 °C" />
    </>
  );
}

function Turbine({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* inlet steam line */}
      <HPipe x={0} y={28} w={84} h={15} d={d} band={24} />
      <rect x="70" y="28" width="15" height="15" rx="6" fill={`url(#${d.mv})`} />
      <VPipe x={70} y={38} w={15} h={56} d={d} band={18} />
      {/* exhaust */}
      <VPipe x={142} y={22} w={22} h={60} d={d} band={20} />
      <HPipe x={142} y={14} w={178} h={22} d={d} band={30} rx={4} />
      {/* skid */}
      <rect x="22" y="150" width="276" height="14" fill={STEEL} />
      <rect x="22" y="150" width="276" height="3" fill="#4d6488" />
      <rect x="34" y="164" width="16" height="12" fill={STEEL_DARK} />
      <rect x="146" y="164" width="16" height="12" fill={STEEL_DARK} />
      <rect x="270" y="164" width="16" height="12" fill={STEEL_DARK} />
      {/* casing with removable jackets */}
      <path d="M40 150 V110 Q40 96 56 94 L156 80 Q174 78 174 94 V150 Z" fill={`url(#${d.m})`} />
      <g stroke={EDGE} strokeOpacity=".55" strokeWidth="1.3" strokeDasharray="4 3">
        <line x1="74" y1="91" x2="74" y2="150" />
        <line x1="108" y1="86" x2="108" y2="150" />
        <line x1="142" y1="82" x2="142" y2="150" />
      </g>
      <g fill="#f2a83a">
        {[100, 116, 132].map((y) => (
          <g key={y}>
            <circle cx="74" cy={y} r="1.8" />
            <circle cx="108" cy={y} r="1.8" />
            <circle cx="142" cy={y} r="1.8" />
          </g>
        ))}
      </g>
      {/* coupling + generator */}
      <rect x="174" y="114" width="22" height="16" fill={STEEL} />
      <rect x="196" y="86" width="96" height="64" rx="8" fill="#1f5fd6" />
      <rect x="196" y="86" width="96" height="10" rx="5" fill="#3b78e6" />
      <g stroke="#164aa8" strokeWidth="2">
        {[212, 226, 240, 254, 268].map((x) => (
          <line key={x} x1={x} y1="102" x2={x} y2="142" />
        ))}
      </g>
      <Chip x={92} y={50} text="350–540 °C" />
    </>
  );
}

function Esp({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* legs */}
      <g fill={STEEL}>
        {[76, 132, 188, 242].map((x) => (
          <rect key={x} x={x} y="120" width="6" height="56" />
        ))}
      </g>
      {/* ducts in and out */}
      <rect x="0" y="70" width="26" height="40" fill={`url(#${d.m})`} />
      <path d="M26 70 L72 52 V124 L26 110 Z" fill={`url(#${d.mv})`} />
      <path d="M248 52 L294 70 V110 L248 124 Z" fill={`url(#${d.mv})`} />
      <rect x="294" y="70" width="26" height="40" fill={`url(#${d.m})`} />
      {/* casing */}
      <rect x="72" y="44" width="176" height="80" fill={`url(#${d.mv})`} />
      <Seams x={72} y={44} w={176} h={80} step={22} />
      <rect x="66" y="36" width="188" height="9" fill={STEEL} />
      {[88, 128, 168, 208].map((x) => (
        <rect key={x} x={x} y="24" width="16" height="12" rx="2" fill="#4d6488" />
      ))}
      {/* hoppers */}
      {[72, 131, 190].map((x) => (
        <g key={x}>
          <path d={`M${x} 124 L${x + 58} 124 L${x + 36} 156 L${x + 22} 156 Z`} fill={`url(#${d.mv})`} />
          <rect x={x + 23} y="156" width="12" height="8" fill={STEEL_DARK} />
        </g>
      ))}
      <Chip x={198} y={150} text="140–180 °C" />
    </>
  );
}

function Evaporator({ d }: { d: Defs }) {
  const xs = [62, 160, 258];
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* walkway behind */}
      <rect x="20" y="108" width="280" height="4" fill={STEEL} />
      <Rail x={22} y={108} w={276} />
      {/* vapour header */}
      <HPipe x={30} y={12} w={262} h={11} d={d} band={26} />
      {xs.map((cx, i) => (
        <g key={cx}>
          <VPipe x={cx - 5} y={20} w={10} h={16} d={d} band={40} />
          <path d={`M${cx - 28} 56 Q${cx - 28} 32 ${cx} 32 Q${cx + 28} 32 ${cx + 28} 56 Z`} fill={`url(#${d.mv})`} />
          <VPipe x={cx - 28} y={56} w={56} h={86} d={d} band={21} />
          <path d={`M${cx - 28} 142 L${cx + 28} 142 L${cx + 7} 162 L${cx - 7} 162 Z`} fill={`url(#${d.mv})`} />
          <rect x={cx - 4} y="162" width="8" height="14" fill={STEEL} />
          {/* calandria steam inlet */}
          <HPipe x={cx + 28} y={84} w={14} h={8} d={d} band={40} />
          <text x={cx} y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill={EDGE} opacity=".7" fontFamily="inherit">
            {i + 1}
          </text>
        </g>
      ))}
      <Chip x={116} y={150} text="55–125 °C" />
    </>
  );
}

function Column({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* condenser and vapour line */}
      <HPipe x={104} y={10} w={154} h={10} d={d} band={26} />
      <VPipe x={250} y={10} w={10} h={30} d={d} band={40} />
      <HPipe x={222} y={40} w={88} h={24} d={d} rx={12} band={22} />
      {/* main column */}
      <path d="M84 24 Q84 8 104 8 Q124 8 124 24 Z" fill={`url(#${d.mv})`} />
      <VPipe x={84} y={24} w={40} h={152} d={d} band={19} />
      {[52, 98, 142].map((y) => (
        <circle key={y} cx="104" cy={y} r="5" fill="#dfe6ee" stroke={EDGE} strokeOpacity=".5" />
      ))}
      {/* second column */}
      <path d="M150 60 Q150 46 166 46 Q182 46 182 60 Z" fill={`url(#${d.mv})`} />
      <VPipe x={150} y={60} w={32} h={116} d={d} band={19} />
      {/* platforms */}
      {[70, 116].map((y) => (
        <g key={y}>
          <rect x="60" y={y} width="140" height="3.5" fill={STEEL} />
          <Rail x={60} y={y} w={140} />
        </g>
      ))}
      <Ladder x={130} y1={73} y2={176} />
      {/* reboiler */}
      <HPipe x={198} y={142} w={92} h={28} d={d} rx={14} band={23} />
      <rect x="208" y="170" width="6" height="6" fill={STEEL} />
      <rect x="274" y="170" width="6" height="6" fill={STEEL} />
      <Chip x={204} y={86} text="80–130 °C" />
    </>
  );
}

function PipeRack({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* rack */}
      <g fill={STEEL}>
        {[34, 150, 266].map((x) => (
          <rect key={x} x={x} y="64" width="7" height="112" />
        ))}
        <rect x="0" y="64" width="320" height="6" />
        <rect x="0" y="122" width="320" height="6" />
      </g>
      {/* steam main with expansion loop */}
      <HPipe x={0} y={42} w={140} h={22} d={d} band={28} />
      <VPipe x={140} y={10} w={22} h={54} d={d} band={18} />
      <HPipe x={140} y={10} w={62} h={22} d={d} band={28} />
      <VPipe x={180} y={10} w={22} h={54} d={d} band={18} />
      <HPipe x={180} y={42} w={140} h={22} d={d} band={28} />
      <rect x="140" y="10" width="22" height="22" rx="8" fill={`url(#${d.m})`} />
      <rect x="180" y="10" width="22" height="22" rx="8" fill={`url(#${d.m})`} />
      {/* lower tier: condensate + thermic fluid */}
      <HPipe x={0} y={106} w={320} h={16} d={d} band={26} />
      <HPipe x={0} y={92} w={320} h={10} d={d} band={34} />
      {/* removable valve cover */}
      <rect x="230" y="99" width="24" height="29" rx="4" fill="#e9eef5" stroke={EDGE} strokeOpacity=".55" strokeDasharray="3 2" />
      <rect x="238" y="90" width="8" height="10" fill={STEEL} />
      <rect x="232" y="86" width="20" height="4" rx="2" fill={STEEL} />
      <Chip x={24} y={146} text="150–300 °C" />
    </>
  );
}

function Chilled({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="cold" />
      {/* supports */}
      <g fill={STEEL}>
        <rect x="186" y="62" width="6" height="114" />
        <rect x="276" y="62" width="6" height="114" />
      </g>
      {/* chiller */}
      <rect x="16" y="104" width="120" height="72" rx="6" fill="#28477a" />
      <rect x="16" y="104" width="120" height="10" rx="5" fill="#3a5f99" />
      <g stroke="#1d3561" strokeWidth="2">
        {[128, 138, 148, 158, 168].map((y) => (
          <line key={y} x1="26" y1={y} x2="96" y2={y} />
        ))}
      </g>
      <rect x="104" y="124" width="22" height="30" rx="3" fill="#0f1f3d" />
      <circle cx="115" cy="132" r="2.4" fill="#7aa7f7" />
      <circle cx="115" cy="141" r="2.4" fill="#3fb37f" />
      {/* supply line: nitrile indoors, clad outdoors */}
      <VPipe x={40} y={44} w={18} h={60} d={d} fill={`url(#${d.n})`} band={70} />
      <rect x="40" y="36" width="18" height="18" rx="7" fill={`url(#${d.n})`} />
      <HPipe x={52} y={36} w={168} h={18} d={d} fill={`url(#${d.n})`} band={200} />
      <HPipe x={220} y={36} w={100} h={18} d={d} band={24} />
      {/* return line */}
      <VPipe x={86} y={78} w={18} h={26} d={d} fill={`url(#${d.n})`} band={70} />
      <rect x="86" y="70" width="18" height="18" rx="7" fill={`url(#${d.n})`} />
      <HPipe x={98} y={70} w={122} h={18} d={d} fill={`url(#${d.n})`} band={200} />
      <HPipe x={220} y={70} w={100} h={18} d={d} band={24} />
      {/* PUF support blocks */}
      {[184, 274].map((x) => (
        <g key={x} fill="#d9b679">
          <rect x={x} y="54" width="10" height="6" />
          <rect x={x} y="88" width="10" height="6" />
        </g>
      ))}
      {/* frost sparkle */}
      <g stroke="#bcd3ff" strokeWidth="1.4" strokeLinecap="round" opacity=".8">
        <path d="M160 116 v12 M154 122 h12 M156 118 l8 8 M164 118 l-8 8" />
        <path d="M246 130 v9 M241.5 134.5 h9" />
      </g>
      <Chip x={156} y={146} text="−40 to 12 °C" tone="cold" />
    </>
  );
}

function Acoustic({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} />
      {/* exhaust + silencer */}
      <VPipe x={196} y={40} w={18} h={44} d={d} band={18} />
      <HPipe x={196} y={22} w={100} h={28} d={d} rx={14} band={20} />
      <VPipe x={282} y={4} w={12} h={24} d={d} band={40} />
      {/* enclosure */}
      <rect x="34" y="76" width="200" height="100" rx="6" fill="#3a5274" />
      <rect x="34" y="76" width="200" height="9" rx="4" fill="#4d6890" />
      <pattern id={`${d.bg}-perf`} width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="3.5" cy="3.5" r="1.1" fill="#26354b" />
      </pattern>
      <rect x="96" y="94" width="122" height="70" rx="3" fill={`url(#${d.bg}-perf)`} opacity=".9" />
      <g stroke="#26354b" strokeWidth="2.4">
        {[98, 108, 118, 128, 138, 148, 158].map((y) => (
          <line key={y} x1="46" y1={y} x2="82" y2={y} />
        ))}
      </g>
      <rect x="150" y="104" width="2" height="50" fill="#26354b" opacity=".6" />
      {/* sound waves, contained */}
      <g fill="none" stroke="#7aa7f7" strokeWidth="2" strokeLinecap="round">
        <path d="M246 112 q8 14 0 28" opacity=".55" />
        <path d="M258 104 q14 22 0 44" opacity=".32" />
        <path d="M270 96 q20 30 0 60" opacity=".15" />
      </g>
      <Chip x={40} y={44} text="Noise + heat" tone="neutral" />
    </>
  );
}

function Reactor({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* platform */}
      <rect x="20" y="56" width="280" height="4" fill={STEEL} />
      <Rail x={22} y={56} w={276} />
      {[62, 196].map((cx) => (
        <g key={cx}>
          {/* agitator drive */}
          <rect x={cx + 26} y="18" width="24" height="26" rx="3" fill="#1f5fd6" />
          <rect x={cx + 30} y="44" width="16" height="10" fill={STEEL} />
          {/* vessel */}
          <path d={`M${cx} 74 Q${cx} 52 ${cx + 38} 52 Q${cx + 76} 52 ${cx + 76} 74 Z`} fill={`url(#${d.mv})`} />
          <VPipe x={cx} y={74} w={76} h={62} d={d} band={20} />
          <path d={`M${cx} 136 Q${cx} 158 ${cx + 38} 158 Q${cx + 76} 158 ${cx + 76} 136 Z`} fill={`url(#${d.mv})`} />
          <rect x={cx + 34} y="158" width="8" height="18" fill={STEEL} />
          {/* legs */}
          <rect x={cx + 4} y="130" width="5" height="46" fill={STEEL} />
          <rect x={cx + 67} y="130" width="5" height="46" fill={STEEL} />
        </g>
      ))}
      {/* utility headers */}
      <HPipe x={0} y={84} w={62} h={10} d={d} band={22} />
      <HPipe x={138} y={84} w={58} h={10} d={d} band={22} />
      <HPipe x={138} y={112} w={58} h={10} d={d} fill={`url(#${d.n})`} band={200} />
      <HPipe x={272} y={112} w={48} h={10} d={d} fill={`url(#${d.n})`} band={200} />
      <Chip x={112} y={150} text="−20 to 250 °C" />
    </>
  );
}

function Ahu({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="cold" />
      {/* AHU */}
      <rect x="14" y="98" width="128" height="78" rx="5" fill="#d6dee8" />
      <rect x="14" y="98" width="128" height="9" rx="4" fill="#eef2f7" />
      <Seams x={14} y={98} w={128} h={78} step={32} opacity={0.45} />
      <circle cx="46" cy="140" r="17" fill="none" stroke="#7d8ea6" strokeWidth="3" />
      <path d="M46 125 v30 M31 140 h30" stroke="#7d8ea6" strokeWidth="2.5" />
      {/* supply duct: insulated */}
      <rect x="100" y="52" width="40" height="46" fill="#1b2738" />
      <rect x="100" y="34" width="220" height="38" fill={`url(#${d.n})`} />
      <g fill="#0b111c" opacity=".6">
        {[150, 196, 242, 288].map((x) => (
          <rect key={x} x={x} y="34" width="2" height="38" />
        ))}
      </g>
      {/* diffuser drops */}
      {[180, 270].map((x) => (
        <g key={x}>
          <rect x={x} y="72" width="22" height="26" fill={`url(#${d.n})`} />
          <rect x={x - 6} y="98" width="34" height="6" rx="2" fill="#b7c3d1" />
        </g>
      ))}
      {/* ceiling line */}
      <rect x="150" y="104" width="170" height="2" fill="#4d6488" opacity=".7" />
      {/* chilled water to coil */}
      <HPipe x={142} y={140} w={178} h={12} d={d} fill={`url(#${d.n})`} band={200} />
      <HPipe x={142} y={158} w={178} h={12} d={d} fill={`url(#${d.n})`} band={200} />
      <Chip x={196} y={114} text="6–18 °C" tone="cold" />
    </>
  );
}

function Furnace({ d }: { d: Defs }) {
  return (
    <>
      <Backdrop d={d} glow="heat" />
      {/* stack and hot-air duct */}
      <VPipe x={262} y={10} w={22} h={166} d={d} band={22} />
      <rect x="258" y="6" width="30" height="7" fill={STEEL_DARK} />
      <rect x="150" y="30" width="112" height="28" fill={`url(#${d.m})`} />
      <Seams x={150} y={30} w={112} h={28} step={18} />
      <rect x="150" y="30" width="28" height="56" fill={`url(#${d.mv})`} />
      {/* furnace body */}
      <rect x="26" y="86" width="196" height="90" rx="4" fill={`url(#${d.mv})`} />
      <Seams x={26} y={86} w={196} h={90} step={24} />
      <rect x="20" y="80" width="208" height="8" fill={STEEL} />
      {/* door glow */}
      <rect x="70" y="112" width="74" height="50" rx="3" fill="#0b1a33" />
      <rect x="76" y="118" width="62" height="38" rx="2" fill="#f2a83a" opacity=".9" />
      <rect x="76" y="118" width="62" height="12" rx="2" fill="#ffd38a" />
      {/* burner */}
      <rect x="182" y="120" width="26" height="22" rx="3" fill="#1f5fd6" />
      <rect x="208" y="126" width="14" height="10" fill={STEEL} />
      <Chip x={34} y={48} text="150–400 °C" />
    </>
  );
}

const scenes: Record<ArtKind, (p: { d: Defs }) => React.ReactNode> = {
  boiler: Boiler,
  turbine: Turbine,
  esp: Esp,
  evaporator: Evaporator,
  column: Column,
  "pipe-rack": PipeRack,
  chilled: Chilled,
  acoustic: Acoustic,
  reactor: Reactor,
  ahu: Ahu,
  furnace: Furnace,
};

export function EquipmentArt({ kind, className, title }: { kind: ArtKind; className?: string; title?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9-_]/g, "");
  const d: Defs = { m: `${id}m`, mv: `${id}mv`, n: `${id}n`, heat: `${id}h`, cold: `${id}c`, bg: `${id}b` };
  const Scene = scenes[kind];

  return (
    <svg
      viewBox="0 0 320 200"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={d.m} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a5a70" />
          <stop offset=".2" stopColor="#a7b5c6" />
          <stop offset=".42" stopColor="#f1f4f8" />
          <stop offset=".6" stopColor="#bfcad7" />
          <stop offset=".85" stopColor="#6d7f95" />
          <stop offset="1" stopColor="#33445c" />
        </linearGradient>
        <linearGradient id={d.mv} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a5a70" />
          <stop offset=".22" stopColor="#a7b5c6" />
          <stop offset=".45" stopColor="#f1f4f8" />
          <stop offset=".62" stopColor="#bfcad7" />
          <stop offset=".88" stopColor="#6d7f95" />
          <stop offset="1" stopColor="#33445c" />
        </linearGradient>
        <linearGradient id={d.n} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d141f" />
          <stop offset=".35" stopColor="#3b4558" />
          <stop offset=".55" stopColor="#252e3d" />
          <stop offset="1" stopColor="#0a0f18" />
        </linearGradient>
        <linearGradient id={d.bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d1d38" />
          <stop offset="1" stopColor="#1a3257" />
        </linearGradient>
        <radialGradient id={d.heat} cx=".3" cy=".75" r=".75">
          <stop offset="0" stopColor="#f2a83a" stopOpacity=".26" />
          <stop offset="1" stopColor="#f2a83a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={d.cold} cx=".6" cy=".3" r=".8">
          <stop offset="0" stopColor="#7aa7f7" stopOpacity=".28" />
          <stop offset="1" stopColor="#7aa7f7" stopOpacity="0" />
        </radialGradient>
      </defs>
      {title && <title>{title}</title>}
      <Scene d={d} />
    </svg>
  );
}

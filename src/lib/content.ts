import {
  AudioLines,
  BadgeCheck,
  Calculator,
  ClipboardCheck,
  CloudRain,
  FileText,
  Flame,
  Gauge,
  HardHat,
  Handshake,
  MapPin,
  Package,
  Ruler,
  Snowflake,
  Timer,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ArtKind } from "@/components/equipment-art";
import { site } from "./site";

export type Tone = "amber" | "blue";

export type Service = {
  slug: string;
  title: string;
  /** Short label for menus. */
  label: string;
  icon: LucideIcon;
  tone: Tone;
  tag: string;
  /** One line for cards and menus. */
  summary: string;
  /** Opening paragraph on the service page. */
  intro: string;
  metaTitle: string;
  metaDescription: string;
  range?: string;
  applications: string[];
  materials: string[];
  benefits: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "hot-insulation",
    title: "Hot insulation",
    label: "Hot insulation",
    icon: Flame,
    tone: "amber",
    tag: "Hot",
    summary: "Boilers, turbines, ESP and steam lines, clad to keep surfaces safe to touch.",
    intro:
      "Thermal insulation for boilers, steam and condensate lines, thermic-fluid lines, turbines, ducts and vessels. Thickness is worked out per line from a heat-loss calculation, then finished with aluminium, GI or stainless cladding.",
    metaTitle: "Hot Insulation Contractor in Kolhapur",
    metaDescription:
      "Shri Sai Insulation designs and installs hot insulation for boilers, steam lines, turbines and ducts in Kolhapur, Sangli and Satara. LRB, rockwool, ceramic fibre and cladding.",
    range: "Up to 650 °C",
    applications: [
      "Boilers, economisers and air pre-heaters",
      "Steam, condensate and thermic-fluid lines",
      "Turbine casings, with removable jackets",
      "ESP casings and flue-gas ducts",
      "Process vessels, tanks and heat exchangers",
      "Valves and flanges, with removable covers",
    ],
    materials: [
      "LRB mattress (wire-mesh faced)",
      "Rockwool pipe sections",
      "Ceramic fibre blanket",
      "Calcium silicate sections",
      "Glass wool",
      "Aluminium, GI and SS cladding",
    ],
    benefits: [
      { title: "Lower fuel bills", text: "Less heat lost between boiler and point of use means less fuel burnt for the same output." },
      { title: "Safe surfaces", text: "Designed to bring outer surfaces down to a temperature people can safely brush against." },
      { title: "Steadier process", text: "Steam arrives drier and at the temperature your process was designed for." },
    ],
    faqs: [
      {
        q: "How do you decide the insulation thickness for a hot line?",
        a: "We measure the line size, operating temperature and surroundings on site, then calculate the thickness that brings heat loss and surface temperature down to a sensible level. You get the calculation with the proposal.",
      },
      {
        q: "Can you insulate during a short plant shutdown?",
        a: "Yes. We plan material, scaffolding and crew size around your shutdown window, and pre-fabricate cladding where possible so time on site is short.",
      },
    ],
  },
  {
    slug: "cold-insulation",
    title: "Cold insulation",
    label: "Cold insulation",
    icon: Snowflake,
    tone: "blue",
    tag: "Cold",
    summary: "Chilled water, brine lines and cold rooms, sealed against condensation.",
    intro:
      "Insulation for chilled-water, brine and refrigerant lines, AHU ducts and cold rooms. The vapour barrier matters as much as the insulation, so joints and supports are sealed to stop condensation and drip.",
    metaTitle: "Cold Insulation in Kolhapur",
    metaDescription:
      "Cold and chilled-water pipe insulation in Kolhapur by Shri Sai Insulation: nitrile rubber, PUF and vapour barriers for brine lines, AHU ducts and cold rooms.",
    range: "Down to −40 °C",
    applications: [
      "Chilled-water and brine pipelines",
      "Refrigerant and process cooling lines",
      "AHU and HVAC ducting",
      "Cold rooms and cold storage",
      "Chillers, pumps and valves",
    ],
    materials: [
      "Nitrile rubber tubes and sheets",
      "PUF pipe sections and slabs",
      "XPS and EPS boards",
      "Vapour barrier and sealants",
      "Aluminium and GI cladding",
    ],
    benefits: [
      { title: "No condensation", text: "Correct thickness and sealed joints keep the outer surface above dew point, so lines stay dry." },
      { title: "Chiller capacity saved", text: "Less heat gained on the way means your chiller does less work for the same cooling." },
      { title: "No corrosion under insulation", text: "Dry insulation protects the pipe underneath from rust and pitting." },
    ],
    faqs: [
      {
        q: "Why do our chilled-water lines drip even though they are insulated?",
        a: "Usually the thickness is too low for the humidity, or the vapour barrier is broken at joints and supports. We inspect, find the wet sections and replace them with sealed insulation.",
      },
      {
        q: "Which material is best for chilled-water lines?",
        a: "Nitrile rubber is common for smaller lines and HVAC; PUF is often used for larger process lines. We recommend one after seeing the line size, temperature and location.",
      },
    ],
  },
  {
    slug: "acoustic-insulation-cladding",
    title: "Acoustic insulation & cladding",
    label: "Acoustic & cladding",
    icon: AudioLines,
    tone: "blue",
    tag: "Acoustic",
    summary: "Enclosures for DG sets and compressors, plus aluminium, GI and SS cladding.",
    intro:
      "Noise control for DG sets, compressors, blowers and pump rooms, and protective metal cladding for insulated pipes, vessels and equipment exposed to weather.",
    metaTitle: "Acoustic Insulation & Metal Cladding in Kolhapur",
    metaDescription:
      "Acoustic insulation and enclosures for DG sets, compressors and blowers, plus aluminium, GI and SS cladding. Shri Sai Insulation, Kolhapur.",
    applications: [
      "DG set rooms and enclosures",
      "Compressor and blower lagging",
      "Pump houses and utility rooms",
      "Aluminium, GI and SS cladding on insulation",
      "Removable jackets for valves and flanges",
    ],
    materials: [
      "Acoustic rockwool and glass wool",
      "Perforated sheet facing",
      "Mass-loaded barriers",
      "Aluminium, GI and stainless sheet",
    ],
    benefits: [
      { title: "Quieter workplace", text: "Lower noise around rotating equipment for operators and neighbours." },
      { title: "Insulation that lasts", text: "Weather-tight cladding keeps rain and wash-down water out of the insulation." },
      { title: "Easy maintenance", text: "Removable covers on valves and flanges come off and go back without damage." },
    ],
    faqs: [
      {
        q: "Do you make removable insulation covers for valves?",
        a: "Yes. Removable jackets and box covers let maintenance teams open valves and flanges and refit the insulation without cutting it.",
      },
    ],
  },
  {
    slug: "insulation-material-supply",
    title: "Insulation material supply",
    label: "Material supply",
    icon: Package,
    tone: "blue",
    tag: "Supply",
    summary: "LRB, ceramic, nitrile, PUF and cladding sheet, supplied alone or installed.",
    intro:
      "Insulation materials and accessories for contractors, maintenance teams and plants that install in-house. Buy supply-only, or have us supply and install.",
    metaTitle: "Insulation Material Supplier in Kolhapur",
    metaDescription:
      "Buy insulation material in Kolhapur: LRB mattress, rockwool, ceramic fibre, glass wool, nitrile rubber, PUF, aluminium cladding and accessories from Shri Sai Insulation.",
    applications: [
      "Plant maintenance stock",
      "Contractor and fabricator orders",
      "Supply-only for in-house teams",
      "Supply and installation packages",
    ],
    materials: [
      "LRB mattress and rockwool slabs",
      "Rockwool and calcium silicate pipe sections",
      "Ceramic fibre blanket, board and rope",
      "Glass wool rolls and slabs",
      "Nitrile rubber tubes, sheets and tape",
      "PUF sections, XPS and EPS",
      "Aluminium, GI and SS cladding sheet",
      "Binding wire, rivets, screws, bands and sealant",
    ],
    benefits: [
      { title: "Right material, right density", text: "Tell us the temperature and application; we suggest the material, density and thickness." },
      { title: "One order, everything included", text: "Insulation, cladding and accessories in one dispatch, so work does not stop for small items." },
      { title: "Datasheets with every product", text: "Manufacturer datasheets supplied so your team can check the specification." },
    ],
    faqs: [
      {
        q: "Can I buy insulation material without installation?",
        a: "Yes. Send the material, size and quantity on WhatsApp or email and we will confirm price and availability.",
      },
    ],
  },
  {
    slug: "insulation-repair-amc",
    title: "Insulation repair & AMC",
    label: "Repair & AMC",
    icon: Wrench,
    tone: "blue",
    tag: "Repair",
    summary: "Hot-spot repairs, wet insulation replacement and annual maintenance.",
    intro:
      "Damaged cladding, wet insulation and hot spots waste energy every hour they are left. We repair them quickly and, under an annual maintenance contract, check your lines on a schedule.",
    metaTitle: "Insulation Repair & Maintenance (AMC) in Kolhapur",
    metaDescription:
      "Insulation repair and annual maintenance contracts in Kolhapur: hot spots, wet or damaged insulation, broken cladding and removable covers. Shri Sai Insulation.",
    applications: [
      "Hot-spot and damaged insulation repair",
      "Replacing wet or crushed insulation",
      "Re-cladding and sealing",
      "Insulation after pipe or valve replacement",
      "Scheduled inspection under AMC",
    ],
    materials: ["Matched to your existing insulation and cladding"],
    benefits: [
      { title: "Losses stopped early", text: "Small damage repaired before it spreads and soaks the insulation around it." },
      { title: "Shutdown support", text: "A crew on call to re-insulate lines opened during maintenance." },
      { title: "Planned costs", text: "An AMC turns surprise repairs into a fixed, planned expense." },
    ],
    faqs: [
      {
        q: "Do you repair insulation installed by another contractor?",
        a: "Yes. We inspect what is there, match the material and cladding, and repair or replace the damaged sections.",
      },
    ],
  },
  {
    slug: "heat-loss-audit",
    title: "Heat-loss audit",
    label: "Heat-loss audit",
    icon: Gauge,
    tone: "blue",
    tag: "Audit",
    summary: "A line-by-line survey with a costed report of where heat is being lost.",
    intro:
      "We walk your plant, measure surface temperatures of bare and poorly insulated lines and equipment, and give you a report that ranks each fix by the money it saves.",
    metaTitle: "Heat-Loss Audit in Kolhapur",
    metaDescription:
      "Heat-loss audit and insulation survey for plants in Kolhapur: surface temperatures measured line by line, with a costed report of savings. Shri Sai Insulation.",
    applications: [
      "Bare and uninsulated lines",
      "Damaged or wet insulation",
      "Valves, flanges and fittings",
      "Boiler house and process areas",
    ],
    materials: ["Survey and report: no materials needed"],
    benefits: [
      { title: "See the numbers first", text: "Heat lost and its cost, line by line, before you spend on insulation." },
      { title: "Fix the biggest losses first", text: "Each item ranked by savings, so the budget goes where it pays back fastest." },
      { title: "A baseline to measure against", text: "The same points re-measured after work show what was achieved." },
    ],
    faqs: [
      {
        q: "What do I get from a heat-loss audit?",
        a: "A report listing each surveyed line or item with its size, surface temperature, estimated heat loss and the cost of that loss, plus a recommended fix for each.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/* ---------- 1. Why choose us ---------- */

export const whyChoose: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Ruler,
    title: "A survey, not a sales call",
    text: "Surface temperatures, line sizes and access are measured on site before we recommend anything.",
  },
  {
    icon: Calculator,
    title: "Thickness by calculation",
    text: "Every line gets the thickness its temperature needs, worked out and shown to you, not guessed.",
  },
  {
    icon: Users,
    title: "One accountable team",
    text: "Design, material and installation from the same team, not three vendors blaming each other.",
  },
  {
    icon: CloudRain,
    title: "Cladding built for the monsoon",
    text: "Overlaps, sealing and drainage detailed for outdoor plants and heavy Kolhapur rains.",
  },
  {
    icon: Timer,
    title: "Planned to your shutdown",
    text: "Material and crew are ready before the shutdown starts, so lines go back into service on time.",
  },
  {
    icon: MapPin,
    title: "Local to Kolhapur",
    text: "A nearby team for quick site visits and repairs across Kolhapur, Sangli and Satara.",
  },
];

/* ---------- 3. Our expertise ---------- */

export { industries } from "./industries";

/** Equipment shown on the home page, each drawn as a scene in components/equipment-art.tsx. */
export const equipment: { kind: ArtKind; title: string; text: string; temp: string; href: string; link: string }[] = [
  { kind: "boiler", title: "Boilers & steam drums", text: "Bagasse, coal and biomass boilers, headers, economisers and air pre-heaters.", temp: "Up to 540 °C", href: "/services/hot-insulation", link: "Hot insulation" },
  { kind: "evaporator", title: "Evaporators & FFE bodies", text: "Boiling-house evaporator sets, juice heaters, vacuum pans and vapour lines.", temp: "55–125 °C", href: "/industries/sugar-mills", link: "Sugar mills" },
  { kind: "turbine", title: "Steam turbines", text: "Casings, valves and steam chests, with removable jackets for quick overhauls.", temp: "350–540 °C", href: "/industries/power-cogeneration", link: "Co-gen & power" },
  { kind: "esp", title: "ESPs & flue-gas ducts", text: "Casings, hoppers and ducts kept above dew point to stop corrosion and ash build-up.", temp: "140–180 °C", href: "/industries/power-cogeneration", link: "Co-gen & power" },
  { kind: "column", title: "Distillation columns", text: "Analyser and rectifier columns, reboilers and vapour lines in distilleries.", temp: "80–130 °C", href: "/industries/distilleries", link: "Distilleries" },
  { kind: "pipe-rack", title: "Steam & thermic-fluid lines", text: "Mains, branches, expansion loops, plus removable covers for valves and flanges.", temp: "150–300 °C", href: "/services/hot-insulation", link: "Hot insulation" },
  { kind: "chilled", title: "Chilled-water & brine lines", text: "Vapour-sealed cold insulation that stops sweating, dripping and ice.", temp: "−40 to 12 °C", href: "/services/cold-insulation", link: "Cold insulation" },
  { kind: "acoustic", title: "DG sets & compressors", text: "Acoustic lagging, enclosure lining and silencer insulation for noisy machines.", temp: "Noise + heat", href: "/services/acoustic-insulation-cladding", link: "Acoustic & cladding" },
];

/** Typical limits from manufacturers' data; the exact grade is chosen per job. */
export const materialSpecs: { name: string; range: string; tone: "hot" | "cold" | "neutral"; use: string; form: string }[] = [
  { name: "LRB mattress (rockwool)", range: "Up to 650 °C", tone: "hot", use: "Boilers, vessels, ducts and large pipes", form: "Wire-mesh faced mattress" },
  { name: "Rockwool pipe sections", range: "Up to 650 °C", tone: "hot", use: "Steam, condensate and thermic-fluid lines", form: "Pre-formed to pipe size" },
  { name: "Ceramic fibre", range: "Up to 1,260 °C", tone: "hot", use: "Hot spots, turbines and furnace casings", form: "Blanket, board and rope" },
  { name: "Calcium silicate", range: "Up to 650 °C", tone: "hot", use: "High-temperature lines that need rigid insulation", form: "Pipe sections and blocks" },
  { name: "Glass wool", range: "Up to 250 °C", tone: "hot", use: "Ducts, hot-water lines and acoustic lining", form: "Rolls, slabs and pipe sections" },
  { name: "Nitrile rubber", range: "−40 to 105 °C", tone: "cold", use: "Chilled water, AHU ducts and refrigerant lines", form: "Tubes, sheets and rolls" },
  { name: "PUF", range: "−40 to 110 °C", tone: "cold", use: "Brine, chilled-water lines and cold rooms", form: "Pipe sections and slabs" },
  { name: "XPS / EPS", range: "−40 to 75 °C", tone: "cold", use: "Cold rooms, tank bases and roofs", form: "Boards" },
  { name: "Aluminium, GI and SS cladding", range: "Weather finish", tone: "neutral", use: "Keeps rain, knocks and sunlight off the insulation", form: "Sheet, bands, screws and sealant" },
];

export const expertiseHighlights = [
  { value: "−40 to 650 °C", label: "Cold and hot service range" },
  { value: `${services.length} services`, label: "From audit to AMC" },
  { value: "Supply + install", label: "Or material supply only" },
];

/* ---------- 4. Our commitment ---------- */

export const processSteps = [
  { title: "Site survey", text: "An engineer measures every line and notes access and shutdown dates.", when: "Within a few days" },
  { title: "Written proposal", text: "Calculation, material, schedule and an itemised price.", when: "After the survey" },
  { title: "Installation", text: "Our own crew installs, planned around your shutdown window.", when: "To your schedule" },
  { title: "Handover", text: "Surface temperatures recorded, site cleared and a signed report.", when: "On completion" },
];

export const proposalIncludes = [
  "Heat-loss calculation",
  "Material and thickness per line",
  "Cladding specification",
  "Itemised price",
  "Warranty terms in writing",
];

export const commitments: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: FileText, title: "Clear, itemised quotes", text: "Every line item priced. What we quote is what you are billed for that scope." },
  { icon: HardHat, title: "Safety on every site", text: "PPE, permits and housekeeping as your plant requires, every day of the job." },
  { icon: ClipboardCheck, title: "Measured handover", text: "Before-and-after temperatures recorded, so results are proven, not promised." },
  { icon: Handshake, title: "Support after handover", text: "A number you can call for repairs, extensions and the next shutdown." },
];

/* ---------- 5. Trust us ---------- */

export const trustPoints: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: BadgeCheck, title: "Work you can inspect", text: "Neat seams, sealed joints and labelled lines. Walk the job with us at handover." },
  { icon: FileText, title: "Everything in writing", text: "Proposal, specification, warranty and handover report, all signed and dated." },
  { icon: Users, title: "Our own trained crew", text: "Installers who work for us, supervised on site, not untrained day labour." },
];

/* ---------- FAQ (home page, FAQPage schema) ---------- */

export const homeFaqs = [
  {
    q: "What does Shri Sai Insulation do?",
    a: "Shri Sai Insulation is an industrial insulation contractor in Kolhapur. We design and install hot insulation, cold insulation, acoustic insulation and metal cladding, supply insulation materials, and repair and maintain existing insulation.",
  },
  {
    q: "Where is Shri Sai Insulation located?",
    a: `We are based in ${site.address.locality}, ${site.address.region}, and work at plants across Kolhapur, Ichalkaranji, Sangli, Satara and the rest of Maharashtra.`,
  },
  {
    q: "Do you offer a free site survey?",
    a: `Yes. For sites within about ${site.surveyRadiusKm} km of Kolhapur an engineer visits, measures the lines and then sends a written proposal.`,
  },
  {
    q: "Can I buy insulation material without installation?",
    a: "Yes. We supply LRB mattress, rockwool, ceramic fibre, glass wool, nitrile rubber, PUF, cladding sheet and accessories, supply-only or with installation.",
  },
  {
    q: "How is insulation thickness decided?",
    a: "From a heat-loss calculation using the pipe or equipment size, operating temperature and surroundings. You receive the calculation with our proposal.",
  },
  {
    q: "How quickly can you start?",
    a: "Survey visits are usually arranged within a few days. Installation is scheduled around your shutdown, with material ordered in advance so work starts on day one.",
  },
];

import { Building2, Factory, FlaskConical, GlassWater, Shirt, Snowflake, Wheat, Zap, type LucideIcon } from "lucide-react";
import type { ArtKind } from "@/components/equipment-art";

export type Industry = {
  slug: string;
  /** Page H1. */
  heading: string;
  /** Short name for cards, menus and breadcrumbs. */
  name: string;
  icon: LucideIcon;
  art: ArtKind;
  /** One line for cards. */
  card: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  equipment: { item: string; temp: string; system: string }[];
  challenges: { title: string; text: string }[];
  /** Service slugs to link to. */
  services: string[];
  faqs: { q: string; a: string }[];
};

export const industries: Industry[] = [
  {
    slug: "sugar-mills",
    heading: "Insulation for sugar mills",
    name: "Sugar mills",
    icon: Wheat,
    art: "evaporator",
    card: "Boilers, boiling house, evaporators, juice heaters and steam mains.",
    metaTitle: "Sugar Mill Insulation",
    metaDescription:
      "Insulation for sugar mills around Kolhapur: bagasse boilers, evaporator bodies, juice heaters, vacuum pans and steam lines, planned for the off-season. Free site survey.",
    intro:
      "Sugar mills around Kolhapur run flat out through a short crushing season. Every bare evaporator body, juice heater and steam main burns bagasse that could have been sold or turned into export power. We insulate the boiler, the boiling house and the steam network, and plan the work around your off-season maintenance.",
    equipment: [
      { item: "Bagasse-fired boiler, drum and headers", temp: "400–540 °C", system: "LRB mattress, ceramic fibre at hot spots, aluminium cladding" },
      { item: "Main steam and exhaust steam lines", temp: "130–540 °C", system: "Rockwool pipe sections or LRB, aluminium cladding" },
      { item: "Juice heaters", temp: "70–115 °C", system: "LRB mattress, aluminium cladding" },
      { item: "Evaporator bodies (FFE, Robert type)", temp: "55–125 °C", system: "LRB mattress on the shell, aluminium cladding" },
      { item: "Vacuum pans and vapour lines", temp: "55–100 °C", system: "LRB or glass wool, aluminium cladding" },
      { item: "Condensate, hot-water and syrup tanks", temp: "60–100 °C", system: "LRB mattress or PUF slabs, aluminium cladding" },
    ],
    challenges: [
      {
        title: "Off-season deadlines",
        text: "Everything must be finished before crushing starts. Material, crew and sequence are planned at the start of the off-season, so no job waits on a delivery.",
      },
      {
        title: "Rain and wash-down",
        text: "Boiling-house stations get heavy monsoon rain and regular hosing. Cladding overlaps face downwards and joints are sealed, so the lagging underneath stays dry.",
      },
      {
        title: "Old, wet lagging",
        text: "Insulation soaked with juice or condensate loses most of its value. We measure surface temperatures and replace what has failed, not what still works.",
      },
    ],
    services: ["hot-insulation", "insulation-repair-amc", "heat-loss-audit"],
    faqs: [
      {
        q: "When should a sugar mill schedule insulation work?",
        a: "Early in the off-season, once the plant is shut and cleaned. Book the survey as soon as crushing ends so material is ready and the work finishes well before the next season.",
      },
      {
        q: "Which parts of a sugar mill lose the most heat?",
        a: "Usually bare or damaged steam mains, exhaust steam lines, juice heaters and evaporator bodies, plus uninsulated valves and flanges. A heat-loss survey ranks them by cost so the biggest losses are fixed first.",
      },
      {
        q: "Do you also insulate the co-generation boiler and turbine?",
        a: "Yes. Boilers, turbines, ESPs and high-pressure steam lines are covered under our hot insulation service. See the co-generation and power plants page for details.",
      },
    ],
  },
  {
    slug: "distilleries",
    heading: "Insulation for distilleries and ethanol plants",
    name: "Distilleries & ethanol",
    icon: GlassWater,
    art: "column",
    card: "Distillation columns, reboilers, evaporators and vapour lines.",
    metaTitle: "Distillery Insulation",
    metaDescription:
      "Insulation for molasses, syrup and grain distilleries in Maharashtra: distillation columns, reboilers, vapour lines, spent-wash evaporators and incineration boilers.",
    intro:
      "Molasses, syrup and grain distilleries use steam at every stage: liquefaction, distillation, spent-wash evaporation and drying. Heat lost from a column shell or a vapour line is made up with extra steam at the reboiler, so insulation is one of the quickest ways to cut steam per litre of ethanol.",
    equipment: [
      { item: "Analyser, rectifier and stripper columns", temp: "80–130 °C", system: "LRB mattress, aluminium or stainless cladding" },
      { item: "Reboilers and steam headers", temp: "120–180 °C", system: "Rockwool pipe sections, aluminium cladding" },
      { item: "Vapour and product lines", temp: "70–110 °C", system: "Rockwool or glass wool, aluminium cladding" },
      { item: "Multi-effect evaporators (spent wash)", temp: "60–120 °C", system: "LRB mattress, aluminium cladding" },
      { item: "Incineration boiler and flue ducts", temp: "150–500 °C", system: "LRB mattress and ceramic fibre, aluminium cladding" },
      { item: "Fermenter cooling and chilled-water lines", temp: "6–15 °C", system: "Nitrile rubber or PUF with vapour barrier" },
    ],
    challenges: [
      {
        title: "Steam per litre",
        text: "Distillation is steam-hungry. Insulating columns, reboilers and vapour lines cuts the steam needed for every litre, and steadies column temperatures.",
      },
      {
        title: "Corrosive surroundings",
        text: "Spent wash and acid vapours attack ordinary finishes. Cladding (aluminium or stainless) and sealants are chosen for each area.",
      },
      {
        title: "Work at height",
        text: "Columns are tall. Work is planned with scaffolding, harnesses and permits as your site requires, and agreed with your safety team before we start.",
      },
    ],
    services: ["hot-insulation", "cold-insulation", "insulation-repair-amc"],
    faqs: [
      {
        q: "Should distillation columns be insulated?",
        a: "Yes. A bare column loses heat all the time, and that heat has to be replaced with extra steam at the reboiler. Insulation also keeps the column's temperature profile steady, which helps separation.",
      },
      {
        q: "Which cladding is best in a distillery?",
        a: "Aluminium suits most areas. Near spent wash, acid vapours or frequent wash-down, stainless steel cladding lasts longer.",
      },
    ],
  },
  {
    slug: "power-cogeneration",
    heading: "Insulation for co-generation and power plants",
    name: "Co-generation & power",
    icon: Zap,
    art: "turbine",
    card: "Boilers, turbines, high-pressure steam lines, ducts and ESPs.",
    metaTitle: "Power Plant Insulation",
    metaDescription:
      "Insulation for co-generation and captive power plants: boilers, steam turbines with removable jackets, main steam lines, deaerators, ESPs and flue-gas ducts.",
    intro:
      "Co-generation plants at sugar mills and captive power plants at process industries push high-pressure steam through boilers, turbines and long pipe runs. Good insulation protects people, keeps steam hot all the way to the turbine and holds ESPs and ducts above dew point.",
    equipment: [
      { item: "Boiler, economiser and air pre-heater", temp: "150–540 °C", system: "LRB mattress and ceramic fibre, aluminium cladding" },
      { item: "Main steam and high-pressure lines", temp: "400–540 °C", system: "Rockwool pipe sections or calcium silicate, aluminium cladding" },
      { item: "Steam turbine casing and valves", temp: "350–540 °C", system: "Removable mattress jackets, ceramic fibre and rockwool" },
      { item: "Deaerator and feed-water lines", temp: "105–210 °C", system: "Rockwool pipe sections, aluminium cladding" },
      { item: "ESP casing, hoppers and flue ducts", temp: "140–180 °C", system: "LRB mattress, aluminium or GI cladding" },
      { item: "Hot-air ducts", temp: "150–300 °C", system: "LRB mattress, GI or aluminium cladding" },
    ],
    challenges: [
      {
        title: "Steam temperature at the turbine",
        text: "Every degree lost between boiler and turbine is lost output. Main steam line thickness is set by calculation, not habit.",
      },
      {
        title: "Turbine overhauls",
        text: "Casings are opened at every overhaul. Removable, labelled jackets come off and go back on quickly, instead of being cut away and replaced.",
      },
      {
        title: "Dew-point corrosion",
        text: "ESP and duct surfaces that fall below the acid dew point corrode and collect ash. Insulation keeps the casing warm enough to prevent it.",
      },
    ],
    services: ["hot-insulation", "acoustic-insulation-cladding", "insulation-repair-amc"],
    faqs: [
      {
        q: "Do you make removable insulation jackets for turbines?",
        a: "Yes. Removable mattress jackets are made to fit the casing and valves, with fasteners and tags, so they can be taken off at an overhaul and refitted.",
      },
      {
        q: "Why insulate an ESP?",
        a: "To keep the casing and hoppers above the flue gas's acid dew point. Cold spots cause corrosion and make ash stick in the hoppers.",
      },
    ],
  },
  {
    slug: "foundries-forging",
    heading: "Insulation for foundries, forging and auto plants",
    name: "Foundries, forging & auto",
    icon: Factory,
    art: "furnace",
    card: "Furnace casings, hot-air ducts, paint-shop ovens and compressor rooms.",
    metaTitle: "Foundry & Forging Insulation",
    metaDescription:
      "Insulation for foundries, forging and auto-component plants in Shiroli, Gokul Shirgaon and Kagal MIDC: furnace casings, hot-air ducts, paint-shop ovens and acoustic work.",
    intro:
      "Kolhapur's foundry and engineering cluster in Shiroli, Gokul Shirgaon and Kagal runs furnaces, heat-treatment lines and paint shops through the day. Insulation keeps that heat in the process, takes radiant heat off the shop floor and quietens compressor rooms.",
    equipment: [
      { item: "Heat-treatment furnace casings", temp: "60–200 °C (shell)", system: "Ceramic fibre or LRB mattress, GI or aluminium cladding" },
      { item: "Hot-air and exhaust ducts", temp: "150–400 °C", system: "LRB mattress, GI cladding" },
      { item: "Paint-shop ovens and ducting", temp: "120–250 °C", system: "Rockwool slabs, GI cladding" },
      { item: "Thermic-fluid and hot-oil lines", temp: "200–300 °C", system: "Rockwool pipe sections, aluminium cladding" },
      { item: "Compressor rooms and DG sets", temp: "Noise", system: "Acoustic lagging and absorber panels" },
      { item: "Process and mould chilled-water lines", temp: "8–15 °C", system: "Nitrile rubber" },
    ],
    challenges: [
      {
        title: "Radiant heat on the shop floor",
        text: "Hot casings and ducts make work areas uncomfortable and unsafe. Insulating them lowers the temperature where people actually work.",
      },
      {
        title: "Furnace fuel bills",
        text: "Furnace shells and hot ducts lose heat every hour they run. Insulation cuts the gas, oil or power needed to hold temperature.",
      },
      {
        title: "Noise",
        text: "Compressors and DG sets are loud. Acoustic lagging and absorber panels bring noise down for operators and neighbours.",
      },
    ],
    services: ["hot-insulation", "acoustic-insulation-cladding", "insulation-material-supply"],
    faqs: [
      {
        q: "Can you insulate the outside of a working furnace?",
        a: "Outer casings and ducts can be insulated, with material chosen for the shell temperature. Refractory lining inside the furnace is a separate specialist job.",
      },
      {
        q: "Can we buy ceramic fibre for our own maintenance team?",
        a: "Yes. Ceramic fibre blanket and board, LRB mattress and accessories are available supply-only, without installation.",
      },
    ],
  },
  {
    slug: "textile-processing",
    heading: "Insulation for textile processing units",
    name: "Textile processing",
    icon: Shirt,
    art: "pipe-rack",
    card: "Thermic-fluid and steam lines for dyeing, stenters and finishing.",
    metaTitle: "Textile Plant Insulation",
    metaDescription:
      "Insulation for textile processing units in Ichalkaranji and Kolhapur: thermic-fluid heaters and lines, steam lines to dyeing machines, stenter ducts and hot-water tanks.",
    intro:
      "Processing and finishing units in the Ichalkaranji textile cluster depend on thermic-fluid heaters and steam. Bare thermic-fluid lines and stenter ducts lose heat straight into the shed, which raises both the fuel bill and the temperature your workers stand in.",
    equipment: [
      { item: "Thermic-fluid heaters and lines", temp: "250–300 °C", system: "Rockwool pipe sections, aluminium cladding" },
      { item: "Steam lines to jet dyeing and jiggers", temp: "140–180 °C", system: "Rockwool pipe sections, aluminium cladding" },
      { item: "Stenter and dryer ducts", temp: "150–220 °C", system: "LRB mattress, aluminium cladding" },
      { item: "Valves, flanges and pumps", temp: "150–300 °C", system: "Removable insulation covers" },
      { item: "Hot-water tanks", temp: "60–95 °C", system: "LRB mattress or PUF, aluminium cladding" },
      { item: "Condensate return lines", temp: "80–100 °C", system: "Rockwool or glass wool, aluminium cladding" },
    ],
    challenges: [
      {
        title: "Thermic-oil leaks",
        text: "Insulation soaked with leaked thermic oil is a fire risk. Valves and flanges get removable covers, so leaks are seen early and covers are replaced, not left soaking.",
      },
      {
        title: "Hot sheds",
        text: "Bare lines overhead turn the shed into an oven. Insulating them makes the floor cooler for workers and keeps heat in the process.",
      },
      {
        title: "Jobs of every size",
        text: "A single machine's lines or a whole unit: every job gets the same survey, calculation and written quote.",
      },
    ],
    services: ["hot-insulation", "insulation-repair-amc", "heat-loss-audit"],
    faqs: [
      {
        q: "How much can insulating thermic-fluid lines save?",
        a: "It depends on pipe size, temperature and running hours. Enter your line sizes in our heat-loss calculator for an estimate, or ask for a survey for a measured figure.",
      },
      {
        q: "Do you insulate valves and flanges?",
        a: "Yes, with removable covers that maintenance staff can take off and refit without destroying the insulation.",
      },
    ],
  },
  {
    slug: "pharma-chemicals",
    heading: "Insulation for pharma and chemical plants",
    name: "Pharma & chemicals",
    icon: FlaskConical,
    art: "reactor",
    card: "Reactors, utilities, chilled-water and brine networks.",
    metaTitle: "Pharma & Chemical Insulation",
    metaDescription:
      "Insulation for pharma and chemical plants: reactor jackets, steam and condensate utilities, chilled-water and brine lines with vapour barriers, solvent recovery and SS cladding.",
    intro:
      "Pharma and chemical plants run steam, thermic fluid, chilled water and brine side by side, often on the same pipe rack. Each needs a different system: hot lines to save energy, and cold lines with a sealed vapour barrier to stop condensation and corrosion under insulation.",
    equipment: [
      { item: "Reactor jackets and limpet coils", temp: "120–250 °C", system: "Rockwool or LRB, stainless or aluminium cladding" },
      { item: "Steam and condensate utilities", temp: "120–180 °C", system: "Rockwool pipe sections, aluminium cladding" },
      { item: "Chilled-water and brine lines", temp: "−20 to 10 °C", system: "PUF or nitrile rubber, vapour barrier, cladding" },
      { item: "Solvent recovery and distillation", temp: "60–150 °C", system: "LRB mattress or rockwool, aluminium cladding" },
      { item: "Hot-water and purified-water loops", temp: "60–85 °C", system: "Nitrile rubber or rockwool, stainless cladding" },
      { item: "Process tanks and receivers", temp: "40–150 °C", system: "LRB mattress or PUF slabs, cladding" },
    ],
    challenges: [
      {
        title: "Corrosion under insulation",
        text: "Cold and cycling lines rust under wet insulation, out of sight. Sealed vapour barriers and cladding keep moisture away from the pipe.",
      },
      {
        title: "Clean areas",
        text: "In production blocks, stainless cladding and a tidy, low-dust way of working, agreed with your QA team before we start.",
      },
      {
        title: "Hot and cold together",
        text: "One survey covers every utility, with a schedule listing material, thickness and finish for each line.",
      },
    ],
    services: ["cold-insulation", "hot-insulation", "insulation-repair-amc"],
    faqs: [
      {
        q: "Why do chilled-water lines drip even when insulated?",
        a: "Usually the vapour barrier has failed or the insulation is too thin for the humidity. Moist air reaches the cold pipe, condenses and soaks the insulation. The fix is the right thickness with a sealed vapour barrier.",
      },
      {
        q: "Do you use stainless steel cladding?",
        a: "Yes, where the area or your company standards call for it, typically in production blocks and corrosive areas.",
      },
    ],
  },
  {
    slug: "dairy-food-cold-storage",
    heading: "Insulation for dairies, food plants and cold stores",
    name: "Dairy, food & cold storage",
    icon: Snowflake,
    art: "chilled",
    card: "Ammonia and brine lines, chillers, cold rooms and CIP lines.",
    metaTitle: "Cold Storage Insulation",
    metaDescription:
      "Cold insulation for dairies, food plants and cold storages: ammonia suction lines, brine and glycol lines, chilled water, cold rooms, plus hot insulation for pasteurisers and CIP.",
    intro:
      "Dairies, food processors and cold stores pay for cooling around the clock. Cold lines that sweat or ice up waste refrigeration and drip onto product and floors. Vapour-sealed cold insulation fixes both, while steam and hot-water lines for pasteurising and CIP need the opposite treatment.",
    equipment: [
      { item: "Ammonia and refrigerant suction lines", temp: "−40 to −10 °C", system: "PUF sections, vapour barrier, aluminium cladding" },
      { item: "Brine and glycol lines", temp: "−25 to 0 °C", system: "PUF or nitrile rubber, vapour barrier" },
      { item: "Chilled-water and ice-bank lines", temp: "1–8 °C", system: "Nitrile rubber or PUF" },
      { item: "Cold rooms and chambers", temp: "−25 to 4 °C", system: "PUF or XPS slabs" },
      { item: "Pasteuriser and CIP steam lines", temp: "120–160 °C", system: "Rockwool pipe sections, stainless or aluminium cladding" },
      { item: "Hot-water and CIP return lines", temp: "70–90 °C", system: "Rockwool or nitrile rubber, stainless cladding" },
    ],
    challenges: [
      {
        title: "Ice and dripping",
        text: "Ice on a suction line means moisture is getting in. A continuous vapour barrier, sealed at every joint and support, keeps lines dry.",
      },
      {
        title: "Hygiene",
        text: "In processing halls, a smooth, sealed stainless finish that can be washed down and does not trap dirt.",
      },
      {
        title: "Plants that never stop",
        text: "Cold stores cannot be emptied for a week. Work is planned section by section with your team so storage carries on.",
      },
    ],
    services: ["cold-insulation", "hot-insulation", "insulation-repair-amc"],
    faqs: [
      {
        q: "Can cold insulation be redone without emptying the cold store?",
        a: "Often, yes. Work is done section by section, with lines isolated or kept running depending on the plant. The sequence is agreed with your team during the survey.",
      },
      {
        q: "PUF or nitrile rubber for cold lines?",
        a: "Nitrile rubber suits smaller lines and indoor chilled water. PUF suits larger lines and sub-zero service, with a vapour barrier, and cladding outdoors.",
      },
    ],
  },
  {
    slug: "hvac-buildings",
    heading: "HVAC insulation for commercial buildings",
    name: "HVAC & buildings",
    icon: Building2,
    art: "ahu",
    card: "AHU ducts and chilled-water lines in hospitals, hotels and offices.",
    metaTitle: "HVAC Duct Insulation",
    metaDescription:
      "HVAC insulation for hospitals, hotels, malls and offices in Kolhapur: AHU duct insulation, chilled-water lines, terrace pipe runs with cladding, and acoustic work for DG rooms.",
    intro:
      "Hospitals, hotels, malls and commercial buildings rely on chilled-water plants and AHU ducts. Under-insulated ducts sweat onto false ceilings, and chilled-water lines on the terrace lose cooling to the sun.",
    equipment: [
      { item: "Chilled-water supply and return", temp: "6–12 °C", system: "Nitrile rubber or PUF, aluminium cladding outdoors" },
      { item: "AHU supply ducts", temp: "12–18 °C", system: "Nitrile rubber sheet or glass wool, vapour barrier" },
      { item: "Terrace and outdoor pipe runs", temp: "6–12 °C", system: "PUF with aluminium cladding against sun and rain" },
      { item: "Hot-water and heat-pump lines", temp: "45–80 °C", system: "Nitrile rubber or glass wool" },
      { item: "Condensate drain lines", temp: "10–18 °C", system: "Nitrile rubber tube" },
      { item: "DG set and pump rooms", temp: "Noise", system: "Acoustic lagging and absorber panels" },
    ],
    challenges: [
      {
        title: "Sweating ducts, stained ceilings",
        text: "Gaps and thin insulation let ducts drop below dew point. Sealed insulation of the right thickness stops the drips.",
      },
      {
        title: "Sun on the terrace",
        text: "Sunlight breaks down exposed rubber insulation. Outdoor lines get aluminium cladding to protect them.",
      },
      {
        title: "Occupied buildings",
        text: "Work can be planned for nights or weekends, with areas kept clean and safe for occupants.",
      },
    ],
    services: ["cold-insulation", "acoustic-insulation-cladding", "insulation-material-supply"],
    faqs: [
      {
        q: "Why does my AHU duct drip water?",
        a: "The duct surface is below the dew point of the ceiling air. Insulation that is too thin, has gaps or a broken vapour barrier lets moist air reach the cold metal. Sealed insulation of the right thickness stops it.",
      },
      {
        q: "Does outdoor nitrile rubber insulation need cladding?",
        a: "Yes. Sunlight breaks the rubber down over time. Aluminium cladding or a UV-resistant coating protects it.",
      },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

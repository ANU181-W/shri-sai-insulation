/**
 * Indicative heat loss from a horizontal steel pipe in still indoor air.
 *
 * Outer film coefficient = natural convection (simplified laminar correlation
 * for horizontal cylinders in air, h = 1.32 (ΔT/D)^0.25) + linearised radiation.
 * Insulated case: LRB / rock wool with conductivity rising with mean
 * temperature, aluminium cladding outside. Solved by fixed-point iteration.
 *
 * Good to roughly ±15 %: enough to show the size of the problem, not to design
 * a system. Wind, fittings, valves and flanges all add to real losses.
 */

const SIGMA = 5.670374419e-8; // Stefan–Boltzmann, W/m²K⁴
const K = 273.15;

export const pipeSizes = [
  { nb: 15, od: 21.3, label: '15 mm (½")' },
  { nb: 20, od: 26.9, label: '20 mm (¾")' },
  { nb: 25, od: 33.7, label: '25 mm (1")' },
  { nb: 40, od: 48.3, label: '40 mm (1½")' },
  { nb: 50, od: 60.3, label: '50 mm (2")' },
  { nb: 65, od: 76.1, label: '65 mm (2½")' },
  { nb: 80, od: 88.9, label: '80 mm (3")' },
  { nb: 100, od: 114.3, label: '100 mm (4")' },
  { nb: 125, od: 139.7, label: '125 mm (5")' },
  { nb: 150, od: 168.3, label: '150 mm (6")' },
  { nb: 200, od: 219.1, label: '200 mm (8")' },
  { nb: 250, od: 273.0, label: '250 mm (10")' },
  { nb: 300, od: 323.9, label: '300 mm (12")' },
] as const;

/**
 * Cost of one kWh of heat delivered by the boiler, from fuel price, gross
 * calorific value and a typical boiler efficiency. Prices are editable defaults.
 */
export const fuels = [
  { id: "coal", label: "Coal", unit: "kg", price: 9, gcvKcal: 4000, efficiency: 0.75 },
  { id: "bagasse", label: "Bagasse", unit: "kg", price: 2.5, gcvKcal: 2270, efficiency: 0.7 },
  { id: "briquette", label: "Biomass briquettes", unit: "kg", price: 8, gcvKcal: 3800, efficiency: 0.75 },
  { id: "fo", label: "Furnace oil", unit: "kg", price: 55, gcvKcal: 10000, efficiency: 0.85 },
  { id: "png", label: "Natural gas (PNG)", unit: "scm", price: 50, gcvKcal: 8500, efficiency: 0.85 },
] as const;

export type FuelId = (typeof fuels)[number]["id"];

const KWH_PER_KCAL = 0.001163;

export function costPerKwhHeat(fuelId: FuelId, price: number) {
  const f = fuels.find((x) => x.id === fuelId) ?? fuels[0];
  return price / (f.gcvKcal * KWH_PER_KCAL * f.efficiency);
}

/** Outer-surface film coefficient (W/m²K) for a horizontal cylinder. */
function filmCoefficient(surfaceC: number, ambientC: number, diameterM: number, emissivity: number) {
  const dT = Math.max(surfaceC - ambientC, 0.1);
  const hc = 1.32 * Math.pow(dT / diameterM, 0.25);
  const ts = surfaceC + K;
  const ta = ambientC + K;
  const hr = (emissivity * SIGMA * (ts ** 4 - ta ** 4)) / (ts - ta);
  return hc + hr;
}

/** Rock wool / LRB conductivity (W/mK) at mean temperature, typical of 100–150 kg/m³. */
function rockwoolK(meanC: number) {
  return 0.033 + 0.00008 * meanC + 0.00000025 * meanC * meanC;
}

/** Heat loss per metre (W/m) of a bare steel pipe. */
export function bareLossPerMetre(odMm: number, lineC: number, ambientC: number) {
  const d = odMm / 1000;
  const h = filmCoefficient(lineC, ambientC, d, 0.9);
  return h * Math.PI * d * (lineC - ambientC);
}

/** Heat loss per metre (W/m) and outer surface temperature for an insulated pipe. */
export function insulatedLossPerMetre(odMm: number, thicknessMm: number, lineC: number, ambientC: number) {
  const r1 = odMm / 2000;
  const r2 = r1 + thicknessMm / 1000;
  const d2 = 2 * r2;
  let surface = ambientC + 10;
  let q = 0;
  for (let i = 0; i < 60; i++) {
    const k = rockwoolK((lineC + surface) / 2);
    const rIns = Math.log(r2 / r1) / (2 * Math.PI * k);
    const h = filmCoefficient(surface, ambientC, d2, 0.15); // weathered aluminium cladding
    const rOut = 1 / (h * Math.PI * d2);
    q = (lineC - ambientC) / (rIns + rOut);
    const next = ambientC + q * rOut;
    if (Math.abs(next - surface) < 0.01) {
      surface = next;
      break;
    }
    surface = (surface + next) / 2;
  }
  return { q, surface };
}

const THICKNESSES = [25, 40, 50, 65, 75, 100, 125, 150, 200];
/** Surface temperature target used to pick a thickness (safe to touch, typical design basis). */
export const SURFACE_TARGET_C = 55;

export function recommendThickness(odMm: number, lineC: number, ambientC: number) {
  for (const t of THICKNESSES) {
    const r = insulatedLossPerMetre(odMm, t, lineC, ambientC);
    if (r.surface <= SURFACE_TARGET_C) return { thickness: t, ...r };
  }
  const t = THICKNESSES[THICKNESSES.length - 1];
  return { thickness: t, ...insulatedLossPerMetre(odMm, t, lineC, ambientC) };
}

export type EstimateInput = {
  odMm: number;
  lineC: number;
  ambientC: number;
  lengthM: number;
  hoursPerYear: number;
  costPerKwh: number;
};

export function estimate(input: EstimateInput) {
  const bareW = bareLossPerMetre(input.odMm, input.lineC, input.ambientC);
  const ins = recommendThickness(input.odMm, input.lineC, input.ambientC);
  const bareKw = (bareW * input.lengthM) / 1000;
  const insKw = (ins.q * input.lengthM) / 1000;
  const bareKwhYear = bareKw * input.hoursPerYear;
  const insKwhYear = insKw * input.hoursPerYear;
  return {
    bareWPerM: bareW,
    bareKw,
    bareMwhYear: bareKwhYear / 1000,
    bareCostYear: bareKwhYear * input.costPerKwh,
    thicknessMm: ins.thickness,
    insulatedSurfaceC: ins.surface,
    insulatedKw: insKw,
    savingCostYear: (bareKwhYear - insKwhYear) * input.costPerKwh,
    savingPct: bareKw > 0 ? (1 - insKw / bareKw) * 100 : 0,
  };
}

/** ₹ in Indian style: ₹ 14.4 lakh, ₹ 1.2 crore, ₹ 85,000. */
export function formatRupees(value: number) {
  if (!Number.isFinite(value)) return "–";
  if (value >= 1e7) return `₹ ${(value / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 2 })} crore`;
  if (value >= 1e5) return `₹ ${(value / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} lakh`;
  return `₹ ${Math.round(value).toLocaleString("en-IN")}`;
}

export function formatNumber(value: number, digits = 0) {
  return value.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: digits });
}

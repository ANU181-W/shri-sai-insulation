"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { ArrowRight, Info, Leaf, Thermometer, TrendingDown } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  SURFACE_TARGET_C,
  costPerKwhHeat,
  estimate,
  formatNumber,
  formatRupees,
  fuels,
  pipeSizes,
  type FuelId,
} from "@/lib/heat-loss";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const T_MIN = 50;
const T_MAX = 600;

const fieldClass = "h-12 rounded-xl text-base";

export function HeatLossEstimator({ compact = false }: { compact?: boolean }) {
  const id = useId();
  const [nb, setNb] = useState("100");
  const [tempText, setTempText] = useState("180");
  const [length, setLength] = useState(100);
  const [ambient, setAmbient] = useState(30);
  const [hours, setHours] = useState(6000);
  const [fuelId, setFuelId] = useState<FuelId>("coal");
  const [priceText, setPriceText] = useState(String(fuels[0].price));

  const fuel = fuels.find((f) => f.id === fuelId) ?? fuels[0];
  const temp = Number(tempText);
  const price = Number(priceText);
  const tempValid = Number.isFinite(temp) && temp >= T_MIN && temp <= T_MAX && temp > ambient + 10;
  const priceValid = Number.isFinite(price) && price > 0;

  const pipe = pipeSizes.find((p) => String(p.nb) === nb) ?? pipeSizes[7];

  const result = useMemo(() => {
    if (!tempValid || !priceValid) return null;
    return estimate({
      odMm: pipe.od,
      lineC: temp,
      ambientC: ambient,
      lengthM: length,
      hoursPerYear: hours,
      costPerKwh: costPerKwhHeat(fuelId, price),
    });
  }, [pipe.od, temp, ambient, length, hours, fuelId, price, tempValid, priceValid]);

  const waMessage = result
    ? `Hello, I used the heat-loss calculator on your website.\nPipe: ${pipe.label}, ${length} m bare, ${temp} °C.\nEstimated loss: ${formatNumber(result.bareKw, 1)} kW (${formatRupees(result.bareCostYear)} a year).\nPlease send a quote for insulation.`
    : "Hello, I would like a quote for insulating a bare line.";

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
      {/* Inputs */}
      <form
        className="grid content-start gap-5 rounded-[22px] border bg-card p-6 shadow-soft sm:p-8"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Heat-loss inputs"
      >
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">What is a bare line costing you?</h2>
          <p className="mt-1.5 text-muted-foreground">Change any value; the figures update as you type.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor={`${id}-size`}>Pipe size</Label>
            <Select value={nb} onValueChange={setNb}>
              <SelectTrigger id={`${id}-size`} className={cn(fieldClass, "w-full")}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pipeSizes.map((p) => (
                  <SelectItem key={p.nb} value={String(p.nb)}>
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-temp`}>Line temperature (°C)</Label>
            <Input
              id={`${id}-temp`}
              inputMode="decimal"
              value={tempText}
              onChange={(e) => setTempText(e.target.value.replace(/[^\d.]/g, ""))}
              aria-invalid={!tempValid}
              aria-describedby={`${id}-temp-help`}
              className={fieldClass}
            />
            <p id={`${id}-temp-help`} className={cn("text-xs", tempValid ? "text-muted-foreground" : "text-destructive")}>
              {tempValid ? `Hot lines, ${T_MIN}–${T_MAX} °C` : `Enter a temperature from ${T_MIN} to ${T_MAX} °C`}
            </p>
          </div>
        </div>

        <div className="grid gap-3">
          <div className="flex items-baseline justify-between">
            <Label id={`${id}-len-label`}>Bare pipe length</Label>
            <output className="text-lg font-semibold tabular-nums" aria-live="polite">
              {length} m
            </output>
          </div>
          <Slider
            value={[length]}
            onValueChange={([v]) => setLength(v)}
            min={5}
            max={1000}
            step={5}
            thumbLabel="Bare pipe length in metres"
            aria-labelledby={`${id}-len-label`}
          />
        </div>

        {!compact && (
          <>
            <div className="grid gap-3">
              <div className="flex items-baseline justify-between">
                <Label id={`${id}-hrs-label`}>Running hours per year</Label>
                <output className="text-lg font-semibold tabular-nums">{formatNumber(hours)} h</output>
              </div>
              <Slider
                value={[hours]}
                onValueChange={([v]) => setHours(v)}
                min={1000}
                max={8760}
                step={100}
                thumbLabel="Running hours per year"
                aria-labelledby={`${id}-hrs-label`}
              />
              <p className="text-xs text-muted-foreground">Sugar mills run a season of about 4,000–5,000 h; continuous plants up to 8,760 h.</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor={`${id}-fuel`}>Boiler fuel</Label>
                <Select
                  value={fuelId}
                  onValueChange={(v) => {
                    const f = fuels.find((x) => x.id === v) ?? fuels[0];
                    setFuelId(f.id);
                    setPriceText(String(f.price));
                  }}
                >
                  <SelectTrigger id={`${id}-fuel`} className={cn(fieldClass, "w-full")}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {fuels.map((f) => (
                      <SelectItem key={f.id} value={f.id}>
                        {f.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor={`${id}-price`}>Your price (₹ per {fuel.unit})</Label>
                <Input
                  id={`${id}-price`}
                  inputMode="decimal"
                  value={priceText}
                  onChange={(e) => setPriceText(e.target.value.replace(/[^\d.]/g, ""))}
                  aria-invalid={!priceValid}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-2 sm:max-w-[calc(50%-10px)]">
              <Label htmlFor={`${id}-amb`}>Surrounding air (°C)</Label>
              <Input
                id={`${id}-amb`}
                type="number"
                min={0}
                max={50}
                value={ambient}
                onChange={(e) => setAmbient(Math.min(50, Math.max(0, Number(e.target.value) || 0)))}
                className={fieldClass}
              />
            </div>
          </>
        )}
      </form>

      {/* Results */}
      <section
        aria-label="Estimated heat loss"
        aria-live="polite"
        className="grid content-start gap-4 rounded-[22px] bg-navy p-6 text-navy-foreground sm:p-8"
      >
        {result ? (
          <>
            <div>
              <p className="flex items-center gap-2 text-sm font-medium text-white/75">
                <Thermometer className="size-4 text-amber" aria-hidden="true" /> Bare line loses about
              </p>
              <p className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
                {formatNumber(result.bareKw, result.bareKw < 10 ? 1 : 0)} <span className="text-2xl">kW</span>
              </p>
              <p className="mt-1 text-white/75">
                {formatNumber(result.bareWPerM)} W per metre · {formatNumber(result.bareMwhYear)} MWh a year
              </p>
            </div>

            <div className="rounded-2xl bg-white/8 p-5">
              <p className="text-sm text-white/75">Cost of that heat</p>
              <p className="text-3xl font-bold tracking-tight text-amber">
                {formatRupees(result.bareCostYear)} <span className="text-base font-medium text-white/75">a year</span>
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/8 p-5">
                <p className="flex items-center gap-2 text-sm text-white/75">
                  <TrendingDown className="size-4 text-amber" aria-hidden="true" /> Saved with {result.thicknessMm} mm insulation
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tight">{formatRupees(result.savingCostYear)}</p>
                <p className="text-sm text-white/75">about {formatNumber(result.savingPct)}% of the loss, every year</p>
              </div>
              <div className="rounded-2xl bg-white/8 p-5">
                <p className="flex items-center gap-2 text-sm text-white/75">
                  <Leaf className="size-4 text-amber" aria-hidden="true" /> Outer surface after
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tight">{formatNumber(result.insulatedSurfaceC)} °C</p>
                <p className="text-sm text-white/75">from {formatNumber(temp)} °C bare</p>
              </div>
            </div>

            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <Button asChild size="xl" className="bg-[#1f5fd6] text-white hover:bg-[#1849a8]">
                <Link href="/contact">
                  Get an exact quote <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="xl" variant="whatsapp">
                <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Send on WhatsApp
                </a>
              </Button>
            </div>

            <details className="group mt-1 text-sm text-white/75">
              <summary className="flex cursor-pointer list-none items-center gap-2 font-medium text-white/85 hover:text-white">
                <Info className="size-4" aria-hidden="true" /> How this is worked out
              </summary>
              <ul className="mt-3 grid list-disc gap-1.5 pl-5 leading-relaxed">
                <li>Horizontal steel pipe in still indoor air at {ambient} °C; wind, valves and flanges add to real losses.</li>
                <li>Insulation: LRB / rock wool with aluminium cladding, thickness chosen to keep the surface near or below {SURFACE_TARGET_C} °C.</li>
                <li>
                  {fuel.label}: {formatNumber(fuel.gcvKcal)} kcal/{fuel.unit}, {Math.round(fuel.efficiency * 100)}% boiler efficiency
                  {compact ? `, ₹${fuel.price}/${fuel.unit}, ${formatNumber(hours)} running hours a year` : ""}.
                </li>
                <li>Indicative only, roughly ±15%. A site survey gives exact figures per line.</li>
              </ul>
            </details>
          </>
        ) : (
          <p className="text-white/80">Enter a line temperature between {T_MIN} and {T_MAX} °C and a fuel price to see the estimate.</p>
        )}
      </section>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator, Factory, Headset, Thermometer, Wrench } from "lucide-react";
import { IconBadge } from "@/components/icons";
import { Container } from "@/components/section";
import { Button } from "@/components/ui/button";
import { estimate, formatNumber } from "@/lib/heat-loss";
import { site, yearsInBusiness } from "@/lib/site";

/** Worked example from the same model as the calculator: one metre of 4" steam line at 180 °C. */
function HeroProof() {
  const e = estimate({ odMm: 114.3, lineC: 180, ambientC: 30, lengthM: 1, hoursPerYear: 1, costPerKwh: 1 });
  const bare = e.bareWPerM;
  const ins = e.insulatedKw * 1000;
  return (
    <aside
      aria-label="Worked example"
      className="hidden w-[360px] rounded-3xl border border-white/15 bg-[#0b1a33]/70 p-6 shadow-2xl backdrop-blur-md xl:block"
    >
      <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">Worked example</p>
      <p className="mt-2 text-lg font-semibold tracking-tight">{'100 mm (4") steam line at 180 °C'}</p>
      <dl className="mt-5 grid gap-4">
        <div>
          <div className="flex items-baseline justify-between text-sm">
            <dt className="text-white/75">Bare pipe</dt>
            <dd className="font-semibold tabular-nums">{formatNumber(bare)} W per metre</dd>
          </div>
          <div className="mt-2 h-2.5 rounded-full bg-white/10">
            <div className="h-full rounded-full bg-amber" style={{ width: "100%" }} />
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between text-sm">
            <dt className="text-white/75">With {e.thicknessMm} mm LRB + cladding</dt>
            <dd className="font-semibold tabular-nums">{formatNumber(ins)} W per metre</dd>
          </div>
          <div className="mt-2 h-2.5 rounded-full bg-white/10">
            <div className="h-full rounded-full bg-[#7aa7f7]" style={{ width: `${Math.max(4, (ins / bare) * 100)}%` }} />
          </div>
        </div>
      </dl>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/8 p-4">
          <p className="text-3xl font-bold tracking-tight text-amber tabular-nums">−{Math.round(e.savingPct)}%</p>
          <p className="mt-1 text-[13px] text-white/70">heat loss</p>
        </div>
        <div className="rounded-2xl bg-white/8 p-4">
          <p className="text-3xl font-bold tracking-tight tabular-nums">{Math.round(e.insulatedSurfaceC)} °C</p>
          <p className="mt-1 text-[13px] text-white/70">surface, from 180 °C</p>
        </div>
      </div>
      <Link href="/heat-loss-calculator" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-white">
        Try your own line sizes <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </aside>
  );
}

export function Hero() {
  const trust = [
    "Free site survey",
    "Supply, or supply + install",
    ...site.facts.certifications,
    ...(site.facts.foundedYear ? [`Since ${site.facts.foundedYear}`] : []),
    "Kolhapur · Sangli · Satara",
  ];

  return (
    <>
      <section className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-[#0b1a33] text-white sm:min-h-[680px] lg:min-h-[min(760px,calc(100dvh-80px))] lg:items-center" aria-labelledby="hero-title">
        <Image
          src="/images/hero-plant.svg"
          alt=""
          fill
          priority
          unoptimized
          className="-z-20 object-cover object-[70%_50%]"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(9_20_40/0.55)_0%,rgb(9_20_40/0.92)_62%)] lg:bg-[linear-gradient(90deg,rgb(9_20_40/0.95)_0%,rgb(9_20_40/0.8)_45%,rgb(9_20_40/0.15)_100%)]"
          aria-hidden="true"
        />
        <Container className="flex items-center justify-between gap-12 py-14 sm:py-20">
          <div className="max-w-[820px] xl:max-w-[700px]">
            <p className="mb-5 flex items-center gap-3.5 text-xs font-semibold tracking-[0.2em] uppercase before:h-0.5 before:w-8 before:bg-amber sm:text-sm">
              Hot &amp; cold insulation · Maharashtra
            </p>
            <h1 id="hero-title" className="font-bold tracking-[-0.045em]">
              <span className="mb-3 block text-lg font-semibold tracking-tight text-white/85 sm:text-2xl">
                {site.name}, Kolhapur
              </span>
              <span className="block text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[5.25rem]">
                Insulation that <span className="text-amber">cuts heat loss.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-[640px] text-base leading-relaxed text-white/85 sm:text-xl">
              Boilers, steam lines, chilled-water networks and cold rooms, designed by calculation and installed by one
              accountable team{yearsInBusiness ? ` with ${yearsInBusiness} years on the plant floor` : ""}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <Button asChild size="xl">
                <Link href="/contact">
                  Request a site survey <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline-light">
                <Link href="/heat-loss-calculator">
                  <Calculator /> Estimate your heat loss
                </Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-3.5 gap-y-2 text-sm text-white/80 sm:text-base">
              {trust.map((t, i) => (
                <li key={t} className="flex items-center gap-3.5">
                  {i > 0 && <span className="text-white/40" aria-hidden="true">·</span>}
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroProof />
        </Container>
      </section>

      <div className="border-b bg-card">
        <Container>
          <ul className="grid grid-cols-2 gap-3 py-5 lg:grid-cols-4 lg:gap-0 lg:py-0">
            {[
              { icon: Wrench, text: "Design, supply, installation" },
              { icon: Factory, text: "Sugar mills to pharma plants" },
              { icon: Thermometer, text: "Hot and cold, −40 to 650 °C" },
              { icon: Headset, text: "Support after handover" },
            ].map(({ icon, text }) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-2xl border p-3 text-[13px] leading-snug font-semibold sm:text-[15px] lg:h-24 lg:rounded-none lg:border-0 lg:px-6 lg:first:pl-0 lg:[&+li]:border-l"
              >
                <IconBadge icon={icon} tone="amber" size="sm" className="lg:size-12 lg:rounded-xl" />
                {text}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </>
  );
}

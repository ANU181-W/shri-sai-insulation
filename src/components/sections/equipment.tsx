import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EquipmentArt } from "@/components/equipment-art";
import { Container } from "@/components/section";
import { SwipeRow } from "@/components/swipe-row";
import { equipment } from "@/lib/content";

/** "What we insulate": the equipment of a Kolhapur process plant, drawn, with typical temperatures. */
export function Equipment() {
  return (
    <section className="bg-navy py-16 text-navy-foreground sm:py-20 lg:py-24" aria-labelledby="equipment-title">
      <Container>
        <div className="mb-10 grid gap-5 lg:mb-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-16">
          <div>
            <p className="mb-4 flex items-center gap-3.5 text-xs font-semibold tracking-[0.2em] text-amber uppercase before:h-0.5 before:w-8 before:bg-amber sm:text-sm">
              What we insulate
            </p>
            <h2
              id="equipment-title"
              className="text-3xl leading-[1.08] font-bold tracking-[-0.035em] text-white sm:text-4xl lg:text-[3.25rem]"
            >
              From the boiler house to the cold store.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-white/75 sm:text-lg">
            Every item in a sugar mill, distillery or process plant runs at its own temperature and needs its own
            system. These are the ones we work on most.
          </p>
        </div>

        <SwipeRow
          label="Equipment we insulate"
          gridClassName="sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          items={equipment.map((e) => (
            <Link
              key={e.title}
              href={e.href}
              className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.04] transition-all duration-300 hover:-translate-y-1 hover:border-amber/50 hover:bg-white/[0.07]"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <EquipmentArt kind={e.kind} className="transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="text-lg font-semibold tracking-tight text-white">{e.title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{e.text}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-amber">
                  {e.link}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        />

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="text-white/80">
            <b className="font-semibold text-white">Not on the list?</b> Tanks, heat exchangers, hot-air ducts, kilns:
            send a photo and the operating temperature.
          </p>
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 font-medium text-amber hover:underline"
          >
            Industries we serve <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

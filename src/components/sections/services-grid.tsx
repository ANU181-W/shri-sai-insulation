import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IconBadge } from "@/components/icons";
import { Section, SectionHeader } from "@/components/section";
import { services } from "@/lib/content";

/**
 * Phones: a divided list, icon on the left (mobile design "M3 Services").
 * Tablet and up: cards in a 2- then 3-column grid.
 */
export function ServiceCards({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="border-t sm:grid sm:grid-cols-2 sm:gap-5 sm:border-t-0 lg:grid-cols-3 lg:gap-7">
      {services.map((s) => (
        <li key={s.slug} className="reveal">
          <Link
            href={`/services/${s.slug}`}
            className="group grid h-full grid-cols-[52px_minmax(0,1fr)] gap-x-4 border-b py-5 transition-all duration-300 sm:flex sm:flex-col sm:rounded-[18px] sm:border sm:bg-card sm:p-7 sm:hover:-translate-y-1 sm:hover:border-primary/40 sm:hover:shadow-soft"
          >
            <IconBadge icon={s.icon} tone={s.tone} size="lg" className="size-13 sm:mb-6 sm:size-14" />
            <span className="flex flex-col gap-1.5 sm:flex-1 sm:gap-2.5">
              <span className="text-[11.5px] font-semibold tracking-[0.14em] text-amber-ink uppercase sm:text-xs">{s.tag}</span>
              <Heading className="text-lg font-semibold tracking-tight sm:text-2xl">{s.title}</Heading>
              <span className="text-sm leading-relaxed text-muted-foreground sm:text-base">{s.summary}</span>
              <span className="mt-1.5 inline-flex items-center gap-2 text-[15px] font-medium text-primary sm:mt-auto sm:pt-4 sm:text-base">
                Explore {s.label.toLowerCase()}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ServicesGrid() {
  return (
    <Section id="services" aria-labelledby="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="Our services"
        title="Insulation for every hot and cold surface."
        lead="Design, material and installation brought together, then planned around your plant and your shutdown."
      />
      <ServiceCards />
    </Section>
  );
}

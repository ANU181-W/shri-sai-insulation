import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IconBadge } from "@/components/icons";
import { MaterialSpecs } from "@/components/material-specs";
import { Section, SectionHeader } from "@/components/section";
import { expertiseHighlights, industries } from "@/lib/content";

export function IndustryCards() {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
      {industries.map((ind) => (
        <li key={ind.slug} className="reveal min-w-0">
          <Link
            href={`/industries/${ind.slug}`}
            className="group relative flex h-full flex-row gap-3.5 rounded-2xl border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-soft sm:gap-4 sm:p-5"
          >
            <IconBadge icon={ind.icon} tone="amber" size="md" />
            <div className="min-w-0">
              <h4 className="pr-5 text-[15px] leading-snug font-semibold group-hover:text-primary sm:text-base">{ind.name}</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">{ind.card}</p>
            </div>
            <ArrowUpRight
              className="absolute top-4 right-4 size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
              aria-hidden="true"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Expertise() {
  return (
    <Section id="expertise" tone="muted" aria-labelledby="expertise-title">
      <SectionHeader
        id="expertise-title"
        eyebrow="Our expertise"
        title="Know-how for every kind of plant."
        lead="Kolhapur's industry runs on steam and process heat. We know where it escapes in each kind of plant, and how to keep it in."
      />

      <dl className="mb-10 grid grid-cols-1 overflow-hidden rounded-2xl border bg-card sm:grid-cols-3">
        {expertiseHighlights.map((h) => (
          <div key={h.label} className="flex flex-col-reverse gap-1 p-4 sm:p-6 sm:[&+div]:border-l [&+div]:border-t sm:[&+div]:border-t-0">
            <dt className="text-sm text-muted-foreground">{h.label}</dt>
            <dd className="text-2xl font-bold tracking-tight sm:text-3xl">{h.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mb-5 text-xl font-semibold tracking-tight">Industries we work in</h3>
      <IndustryCards />

      <h3 className="mt-14 mb-5 text-xl font-semibold tracking-tight">Materials and their limits</h3>
      <MaterialSpecs />
    </Section>
  );
}

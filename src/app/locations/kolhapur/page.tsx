import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { IconBadge } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Section, SectionHeader } from "@/components/section";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Button } from "@/components/ui/button";
import { industries, services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, site, tel } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Insulation Contractor in Kolhapur",
  description: `${site.name} is an industrial insulation contractor in Kolhapur serving Shiroli MIDC, Gokul Shirgaon, Kagal 5-Star MIDC and Ichalkaranji: hot and cold insulation, cladding and material supply.`,
  path: "/locations/kolhapur",
});

const faqs = [
  {
    q: "Is Shri Sai Insulation based in Kolhapur?",
    a: `Yes. ${site.name} is based at ${fullAddress}, and works at plants in and around Kolhapur district.`,
  },
  {
    q: "Which industrial areas near Kolhapur do you cover?",
    a: `We regularly work in ${site.industrialAreas.join(", ")}, and travel to ${site.areasServed.filter((a) => a !== "Kolhapur").join(", ")}.`,
  },
  {
    q: "Can you come for an urgent insulation repair in Kolhapur?",
    a: "Call or WhatsApp us with a photo of the damage. Being local, we can usually visit a Kolhapur site quickly to assess and plan the repair.",
  },
];

export default function KolhapurPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Kolhapur", path: "/locations/kolhapur" },
        ]}
        eyebrow="Serving Kolhapur district"
        title="Industrial insulation contractor in Kolhapur"
        lead={`${site.name} provides hot and cold insulation, cladding, material supply and AMC for plants across Kolhapur district, from Shiroli and Gokul Shirgaon MIDC to Kagal and Ichalkaranji.`}
      >
        <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Industrial areas served">
          {site.industrialAreas.map((a) => (
            <li key={a} className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium">
              <MapPin className="size-4 text-primary" aria-hidden="true" /> {a}
            </li>
          ))}
        </ul>
      </PageHeader>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-14">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our services in Kolhapur</h2>
            <ul className="mt-6 grid gap-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 sm:p-5"
                  >
                    <IconBadge icon={s.icon} tone={s.tone} />
                    <span>
                      <span className="block font-semibold">{s.title} in Kolhapur</span>
                      <span className="block text-sm text-muted-foreground">{s.summary}</span>
                    </span>
                    <ArrowRight className="ml-auto size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit overflow-hidden rounded-[22px] border bg-card lg:sticky lg:top-28" aria-label={`${site.name} office`}>
            <iframe
              title={`Map showing ${site.name}, Kolhapur`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(`${site.name}, ${fullAddress}`)}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-60 w-full border-0 dark:invert-[0.9] dark:hue-rotate-180"
            />
            <address className="grid gap-3.5 p-6 not-italic">
              <p className="text-xl font-semibold">{site.name}, Kolhapur</p>
              <p className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                {fullAddress}
              </p>
              <a href={tel} className="flex gap-3 font-medium hover:text-primary">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                {site.phone}
              </a>
              <p className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                {site.hours.label}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <Button asChild size="lg">
                  <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation /> Directions
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={tel}>
                    <Phone /> Call
                  </a>
                </Button>
              </div>
            </address>
          </aside>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="local-ind-title">
        <SectionHeader
          id="local-ind-title"
          eyebrow="Kolhapur industry"
          title="Built for the plants around Kolhapur."
          lead="Sugar mills, foundries, textile processors and dairies: the industries that run Kolhapur all depend on steam and process heat."
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => (
            <li key={ind.slug}>
              <Link
                href={`/industries/${ind.slug}`}
                className="flex h-full gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <IconBadge icon={ind.icon} tone="amber" />
                <div>
                  <h3 className="font-semibold">{ind.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{ind.card}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-muted-foreground">
          Also serving: {site.areasServed.filter((a) => a !== "Kolhapur").join(" · ")}
        </p>
      </Section>

      <Faq faqs={faqs} title="Insulation in Kolhapur: questions." />
      <CtaBand />
    </>
  );
}

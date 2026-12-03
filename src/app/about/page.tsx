import type { Metadata } from "next";
import Image from "next/image";
import { Quote } from "lucide-react";
import { IconBadge } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Commitment } from "@/components/sections/commitment";
import { Projects } from "@/components/sections/projects";
import { CtaBand } from "@/components/sections/cta-band";
import { Trust } from "@/components/sections/trust";
import { WhyChoose } from "@/components/sections/why-choose";
import { industries, services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, site } from "@/lib/site";
import { Building2, Clock, MapPin, Wrench } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: `About ${site.name}, Kolhapur | Industrial Insulation`,
  absoluteTitle: true,
  description: `About ${site.name}, an industrial insulation contractor and material supplier in Kolhapur, Maharashtra: why plants choose us, our expertise, our commitment and how we work.`,
  path: "/about",
});

export default function AboutPage() {
  const facts = [
    { icon: MapPin, label: "Based in", value: `${site.address.locality}, ${site.address.region}` },
    { icon: Wrench, label: "Services", value: services.map((s) => s.label).join(", ") },
    { icon: Building2, label: "Industries", value: industries.map((i) => i.name).join(", ") },
    { icon: Clock, label: "Office hours", value: site.hours.label },
    ...(site.facts.foundedYear ? [{ icon: Clock, label: "Established", value: String(site.facts.foundedYear) }] : []),
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
        eyebrow="About us"
        title={`About ${site.name}`}
        lead={`${site.name} is an industrial insulation contractor and material supplier in ${site.address.locality}. We insulate boilers, steam lines, chilled-water networks and cold rooms for sugar mills, foundries, textile, pharma and process plants across Maharashtra.`}
      />

      <Section aria-labelledby="glance-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <h2 id="glance-title" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Insulation done properly, from a local team.
            </h2>
            <p>
              Most heat in a plant is lost quietly: bare lines nobody got round to insulating, wet lagging under broken
              cladding, valves left open to the air. We find those losses, put a number on them and fix them with the
              right material at the right thickness.
            </p>
            <p>
              Because we handle survey, design, material and installation ourselves, there is one team responsible for
              the result and one number to call when you need us again.
            </p>
          </div>
          <dl className="grid content-start gap-3">
            {facts.map((f) => (
              <div key={f.label} className="flex gap-4 rounded-2xl border bg-card p-5">
                <IconBadge icon={f.icon} tone="blue" size="sm" />
                <div>
                  <dt className="text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="font-medium">{f.value}</dd>
                </div>
              </div>
            ))}
            <div className="flex gap-4 rounded-2xl border bg-card p-5">
              <IconBadge icon={MapPin} tone="amber" size="sm" />
              <div>
                <dt className="text-sm text-muted-foreground">Address</dt>
                <dd className="font-medium">{fullAddress}</dd>
              </div>
            </div>
          </dl>
        </div>
      </Section>

      {site.owner && (
        <Section tone="muted" aria-labelledby="owner-title">
          <div className="grid items-center gap-8 md:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
            {site.owner.photo ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-card">
                <Image src={site.owner.photo} alt={site.owner.name} fill sizes="280px" className="object-cover" />
              </div>
            ) : null}
            <figure className={site.owner.photo ? undefined : "md:col-span-2"}>
              <h2 id="owner-title" className="sr-only">
                Meet the owner
              </h2>
              <Quote className="mb-5 size-9 text-amber" strokeWidth={1.5} aria-hidden="true" />
              {site.owner.quote && (
                <blockquote className="text-xl leading-relaxed font-medium tracking-tight sm:text-2xl">
                  “{site.owner.quote}”
                </blockquote>
              )}
              <figcaption className="mt-6">
                <b className="block text-lg font-semibold">{site.owner.name}</b>
                <span className="text-muted-foreground">
                  {site.owner.role}, {site.name}
                </span>
              </figcaption>
            </figure>
          </div>
        </Section>
      )}

      <WhyChoose />
      <Projects />
      <Commitment />
      <Trust />
      <CtaBand />
    </>
  );
}

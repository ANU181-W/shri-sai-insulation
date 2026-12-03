import Image from "next/image";
import { MapPin } from "lucide-react";
import { Section, SectionHeader } from "@/components/section";
import { site } from "@/lib/site";

/** Real completed jobs with site photos. Renders nothing until site.projects has entries. */
export function Projects({ tone = "default" }: { tone?: "default" | "muted" }) {
  if (site.projects.length === 0) return null;

  return (
    <Section id="projects" tone={tone} aria-labelledby="projects-title">
      <SectionHeader
        id="projects-title"
        eyebrow="Recent work"
        title="Jobs we have finished recently."
        lead="Real sites, real photos. Ask us and we will arrange a visit to a plant near you."
      />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {site.projects.map((p) => (
          <li key={p.title + p.place} className="reveal overflow-hidden rounded-[18px] border bg-card">
            <div className="relative aspect-[4/3] bg-muted">
              <Image
                src={p.image}
                alt={`${p.title}, ${p.industry}, ${p.place}`}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                {p.industry}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" /> {p.place}
                {p.year ? ` · ${p.year}` : ""}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.scope}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

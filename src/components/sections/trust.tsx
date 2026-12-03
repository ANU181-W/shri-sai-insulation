import Link from "next/link";
import { ArrowUpRight, BadgeCheck, MapPin, Quote, Star } from "lucide-react";
import { IconBadge } from "@/components/icons";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { trustPoints } from "@/lib/content";
import { fullAddress, site, yearsInBusiness } from "@/lib/site";

export function Trust() {
  const stats = [
    yearsInBusiness ? { value: `${yearsInBusiness}+`, label: "years in insulation" } : null,
    site.facts.projectsCompleted ? { value: `${site.facts.projectsCompleted}+`, label: "projects completed" } : null,
  ].filter((s): s is { value: string; label: string } => s !== null);

  const testimonial = site.testimonials[0];

  return (
    <Section id="trust-us" aria-labelledby="trust-title">
      <SectionHeader
        id="trust-title"
        eyebrow="Trust us"
        title="Trusted on the plant floor."
        lead="Plant engineers judge a contractor by the finished job and the paperwork behind it. Here is what you can hold us to."
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8">
        <div className="rounded-[22px] bg-navy p-7 text-navy-foreground sm:p-10">
          {testimonial ? (
            <figure>
              <Quote className="mb-5 size-9 text-amber" strokeWidth={1.5} aria-hidden="true" />
              <blockquote className="text-xl leading-relaxed font-medium tracking-tight sm:text-[1.65rem]">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 text-[15px] text-white/75">
                <b className="block font-semibold text-white">{testimonial.name}</b>
                {testimonial.role}, {testimonial.company}
              </figcaption>
            </figure>
          ) : (
            <ul className="grid gap-7">
              {trustPoints.map((t) => (
                <li key={t.title} className="flex gap-4">
                  <IconBadge icon={t.icon} tone="navy" />
                  <div>
                    <h3 className="text-lg font-semibold">{t.title}</h3>
                    <p className="mt-1 leading-relaxed text-white/75">{t.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {stats.length > 0 && (
            <dl className="mt-9 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-2xl bg-white/8 p-5">
                  <dt className="text-sm text-white/75">{s.label}</dt>
                  <dd className="text-3xl font-bold tracking-tight text-amber">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="grid content-start gap-4">
          {site.facts.certifications.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {site.facts.certifications.map((c) => (
                <span key={c} className="inline-flex items-center gap-2.5 rounded-2xl border bg-card px-5 py-4 font-semibold">
                  <BadgeCheck className="size-5.5 text-primary" strokeWidth={1.75} aria-hidden="true" /> {c}
                </span>
              ))}
            </div>
          )}

          <div className="rounded-[18px] border bg-card p-6">
            <div className="flex items-center gap-1 text-amber" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-5 fill-current" />
              ))}
            </div>
            <h3 className="mt-3 text-lg font-semibold">
              {site.googleReviewUrl ? "Read what our clients say on Google" : "Ask for references near you"}
            </h3>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">
              {site.googleReviewUrl
                ? "Reviews from plant owners and engineers we have worked with."
                : "We will put you in touch with plants in your area where we have worked, so you can see the job for yourself."}
            </p>
            <Button asChild variant="outline" size="lg" className="mt-5">
              {site.googleReviewUrl ? (
                <a href={site.googleReviewUrl} target="_blank" rel="noopener noreferrer">
                  Google reviews <ArrowUpRight />
                </a>
              ) : (
                <Link href="/contact">Request references</Link>
              )}
            </Button>
          </div>

          <div className="flex gap-4 rounded-[18px] border bg-card p-6">
            <IconBadge icon={MapPin} tone="blue" />
            <div>
              <h3 className="font-semibold">A real office in {site.address.locality}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{fullAddress}</p>
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-primary hover:underline"
              >
                Open in Google Maps <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

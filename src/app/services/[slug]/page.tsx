import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, Phone, Thermometer } from "lucide-react";
import { IconBadge, WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Section, SectionHeader } from "@/components/section";
import { ProcessSteps } from "@/components/sections/commitment";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Button } from "@/components/ui/button";
import { getService, services } from "@/lib/content";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { site, tel, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const waText = `Hello ${site.name}, I need a quote for ${service.title.toLowerCase()}.`;

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        eyebrow={`${service.tag} · ${site.address.locality}`}
        title={`${service.title} in Kolhapur`}
        lead={service.intro}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild size="xl">
            <Link href="/contact">
              Request a site survey <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="xl" variant="whatsapp">
            <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
          </Button>
          {service.range && (
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-soft px-4 py-2 text-sm font-semibold text-amber-ink sm:ml-2">
              <Thermometer className="size-4" aria-hidden="true" /> {service.range}
            </span>
          )}
        </div>
      </PageHeader>

      <Section aria-labelledby="scope-title">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
          <div>
            <h2 id="scope-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
              What we insulate
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.applications.map((a) => (
                <li key={a} className="flex items-start gap-3 rounded-2xl border bg-card p-4">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-medium">{a}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-2xl font-bold tracking-tight sm:text-3xl">Materials</h2>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {service.materials.map((m) => (
                <li key={m} className="rounded-full border bg-card px-4 py-2 text-sm font-medium">
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-[22px] bg-navy p-7 text-navy-foreground lg:sticky lg:top-28" aria-label="Get a quote">
            <IconBadge icon={service.icon} tone="navy" size="lg" />
            <p className="mt-5 text-xl font-semibold tracking-tight">Get a quote for {service.title.toLowerCase()}</p>
            <p className="mt-2 leading-relaxed text-white/75">
              Share line sizes, temperatures or a photo. An engineer replies within one working day.
            </p>
            <div className="mt-6 grid gap-2.5">
              <Button asChild size="xl" className="bg-[#1f5fd6] text-white hover:bg-[#1849a8]">
                <Link href="/contact">Request a site survey</Link>
              </Button>
              <Button asChild size="xl" variant="outline-light">
                <a href={tel}>
                  <Phone /> {site.phone}
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="benefits-title">
        <SectionHeader id="benefits-title" eyebrow="Why it pays" title={`What ${service.title.toLowerCase()} does for your plant.`} />
        <ul className="grid gap-5 md:grid-cols-3 lg:gap-7">
          {service.benefits.map((b, i) => (
            <li key={b.title} className="rounded-[18px] border bg-card p-7">
              <span className="text-sm font-semibold text-amber-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="process-title">
        <SectionHeader
          id="process-title"
          eyebrow="How it works"
          title="From enquiry to handover in four steps."
          lead="You always know what happens next, and when."
        />
        <ProcessSteps />
      </Section>

      <Faq faqs={service.faqs} title={`${service.title}: common questions.`} tone="muted" />

      <Section aria-labelledby="related-title">
        <h2 id="related-title" className="mb-6 text-2xl font-bold tracking-tight">
          Related services
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {related.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex items-center gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <IconBadge icon={s.icon} tone={s.tone} />
                <span className="font-semibold">{s.title}</span>
                <ArrowRight className="ml-auto size-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
      <JsonLd data={serviceSchema(service)} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calculator, Thermometer } from "lucide-react";
import { EquipmentArt } from "@/components/equipment-art";
import { IconBadge, WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Section, SectionHeader } from "@/components/section";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/content";
import { getIndustry, industries } from "@/lib/industries";
import { industrySchema, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({ title: industry.metaTitle, description: industry.metaDescription, path: `/industries/${slug}` });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const related = industry.services
    .map((s) => services.find((x) => x.slug === s))
    .filter((s): s is (typeof services)[number] => Boolean(s));
  const others = industries.filter((i) => i.slug !== industry.slug);
  const waText = `Hello ${site.name}, I would like a quote for insulation at our ${industry.name.toLowerCase()} plant.`;

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ]}
        eyebrow={`Industries · ${site.address.locality}`}
        title={industry.heading}
        lead={industry.intro}
        aside={
          <div className="relative overflow-hidden rounded-3xl shadow-soft ring-1 ring-black/5">
            <div className="aspect-[16/10]">
              <EquipmentArt kind={industry.art} />
            </div>
          </div>
        }
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
        </div>
      </PageHeader>

      <Section aria-labelledby="equip-title">
        <SectionHeader
          id="equip-title"
          eyebrow="What we insulate"
          title={`Equipment, temperatures and systems.`}
          lead="Typical operating temperatures and the system we usually recommend. Your survey confirms the exact material and thickness for each item."
        />

        <ul className="grid gap-3 md:hidden">
          {industry.equipment.map((e) => (
            <li key={e.item} className="rounded-2xl border bg-card p-4">
              <p className="font-semibold">{e.item}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-soft px-3 py-1 text-[13px] font-semibold text-amber-ink">
                <Thermometer className="size-3.5" aria-hidden="true" /> {e.temp}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.system}</p>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-hidden rounded-2xl border bg-card md:block">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-muted/60 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              <tr>
                <th scope="col" className="px-5 py-3.5">Equipment</th>
                <th scope="col" className="px-5 py-3.5">Typical temperature</th>
                <th scope="col" className="px-5 py-3.5">Usual system</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {industry.equipment.map((e) => (
                <tr key={e.item} className="transition-colors hover:bg-muted/40">
                  <th scope="row" className="px-5 py-4 font-semibold">{e.item}</th>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-soft px-3 py-1 text-[13px] font-semibold text-amber-ink tabular-nums">
                      <Thermometer className="size-3.5" aria-hidden="true" /> {e.temp}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{e.system}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="challenges-title">
        <SectionHeader
          id="challenges-title"
          eyebrow="What we plan for"
          title={`What makes ${industry.name.toLowerCase()} different.`}
        />
        <ul className="grid gap-5 md:grid-cols-3 lg:gap-7">
          {industry.challenges.map((c, i) => (
            <li key={c.title} className="rounded-[18px] border bg-card p-6 sm:p-7">
              <span className="text-sm font-semibold text-amber-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="ind-services-title">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <div>
            <h2 id="ind-services-title" className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
              Services for {industry.name.toLowerCase()}
            </h2>
            <ul className="grid gap-4">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40"
                  >
                    <IconBadge icon={s.icon} tone={s.tone} />
                    <span className="min-w-0">
                      <span className="block font-semibold">{s.title}</span>
                      <span className="block text-sm leading-relaxed text-muted-foreground">{s.summary}</span>
                    </span>
                    <ArrowRight className="ml-auto size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-[22px] bg-navy p-7 text-navy-foreground" aria-label="Heat-loss calculator">
            <IconBadge icon={Calculator} tone="navy" size="lg" />
            <p className="mt-5 text-xl font-semibold tracking-tight text-white">What is a bare line costing you?</p>
            <p className="mt-2 leading-relaxed text-white/75">
              Enter pipe size, temperature and fuel to see the heat lost and its yearly cost, with every assumption shown.
            </p>
            <Button asChild size="xl" className="mt-6 w-full bg-[#1f5fd6] text-white hover:bg-[#1849a8]">
              <Link href="/heat-loss-calculator">
                Open the calculator <ArrowRight />
              </Link>
            </Button>
          </aside>
        </div>
      </Section>

      <Faq faqs={industry.faqs} title={`${industry.name}: common questions.`} tone="muted" />

      <Section aria-labelledby="other-ind-title">
        <h2 id="other-ind-title" className="mb-6 text-2xl font-bold tracking-tight">
          Other industries we serve
        </h2>
        <ul className="flex flex-wrap gap-2.5">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/industries/${o.slug}`}
                className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
              >
                <o.icon className="size-4 text-amber-ink" strokeWidth={1.75} aria-hidden="true" />
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
      <JsonLd data={industrySchema(industry)} />
    </>
  );
}

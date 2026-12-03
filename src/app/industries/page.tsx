import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EquipmentArt } from "@/components/equipment-art";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { CtaBand } from "@/components/sections/cta-band";
import { industries } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description: `${site.name} insulates sugar mills, distilleries, co-generation plants, foundries, textile units, pharma and chemical plants, dairies, cold stores and buildings around Kolhapur.`,
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
        eyebrow="Industries"
        title="Insulation for the industries of Kolhapur."
        lead="Sugar mills, distilleries, foundries, textile units and dairies all run on steam, process heat or cooling. Each loses energy in its own way, so each gets its own approach."
      />

      <Section aria-label="Industries">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {industries.map((ind) => (
            <li key={ind.slug} className="reveal">
              <Link
                href={`/industries/${ind.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <EquipmentArt kind={ind.art} className="transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight">
                    <ind.icon className="size-5 text-amber-ink" strokeWidth={1.75} aria-hidden="true" />
                    {ind.name}
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">{ind.card}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-3 font-medium text-primary">
                    See what we insulate
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}

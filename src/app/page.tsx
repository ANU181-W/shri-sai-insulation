import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeatLossEstimator } from "@/components/heat-loss-estimator";
import { Section, SectionHeader } from "@/components/section";
import { Commitment } from "@/components/sections/commitment";
import { CtaBand } from "@/components/sections/cta-band";
import { Equipment } from "@/components/sections/equipment";
import { Expertise } from "@/components/sections/expertise";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Trust } from "@/components/sections/trust";
import { WhyChoose } from "@/components/sections/why-choose";
import { homeFaqs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: `${site.name}, Kolhapur | Industrial Hot & Cold Insulation Contractor`,
  absoluteTitle: true,
  description: `${site.name} is an industrial insulation contractor in Kolhapur: hot and cold insulation, acoustic insulation, cladding, insulation material supply and AMC for plants across Maharashtra. Free site survey.`,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChoose />
      <ServicesGrid />
      <Equipment />
      <Expertise />
      <Section aria-labelledby="estimate-title">
        <SectionHeader
          id="estimate-title"
          eyebrow="Free heat-loss estimate"
          title="Estimate your heat loss."
          lead={
            <>
              Pipe size, length and temperature are enough to see the heat lost and what it costs, with every
              assumption shown.{" "}
              <Link href="/heat-loss-calculator" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                Open the full calculator <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </>
          }
        />
        <HeatLossEstimator compact />
      </Section>
      <Commitment />
      <Projects />
      <Trust />
      <Faq faqs={homeFaqs} tone="muted" />
      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { CtaBand } from "@/components/sections/cta-band";
import { ServiceCards } from "@/components/sections/services-grid";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Industrial Insulation Services in Kolhapur",
  description: `Industrial insulation services from ${site.name}, Kolhapur: hot insulation, cold insulation, acoustic insulation and cladding, material supply, repair and AMC, and heat-loss audits.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
        eyebrow="Our services"
        title="Industrial insulation services in Kolhapur"
        lead={`From a single bare steam line to a full boiler house: ${site.name} surveys, designs, supplies and installs, then maintains what we install.`}
      />
      <Section>
        <ServiceCards headingLevel="h2" />
      </Section>
      <CtaBand title="Not sure which service you need?" text="Book a free site survey. An engineer will measure and recommend." />
    </>
  );
}

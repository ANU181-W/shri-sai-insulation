import type { Metadata } from "next";
import { HeatLossEstimator } from "@/components/heat-loss-estimator";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Pipe Heat-Loss Calculator",
  description:
    "Free pipe heat-loss calculator: see how much heat and money a bare steam or thermic-fluid line loses each year, and the saving from insulation. By Shri Sai Insulation, Kolhapur.",
  path: "/heat-loss-calculator",
});

const faqs = [
  {
    q: "How accurate is this heat-loss calculator?",
    a: "It is indicative, usually within about 15% for a straight horizontal pipe indoors. Wind, valves, flanges and supports all add to real losses, so actual savings are often higher. A site survey measures each line.",
  },
  {
    q: "Why does a bare pipe lose so much heat?",
    a: "Hot steel radiates heat strongly and warms the air around it. A bare 100 mm steam line at 180 °C loses roughly 1 kW for every metre, all day, every day the plant runs.",
  },
  {
    q: "How is the insulation thickness chosen here?",
    a: "The calculator picks the thinnest standard rock-wool thickness that keeps the cladding surface near or below 55 °C, a common design basis for safe touch and good savings.",
  },
];

export default function CalculatorPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Heat-loss calculator", path: "/heat-loss-calculator" },
        ]}
        eyebrow="Free tool"
        title="Pipe heat-loss calculator"
        lead={`Find out what a bare hot line is costing you in fuel each year, and what insulating it would save. Built by ${site.name} for plant engineers.`}
      />
      <Section>
        <HeatLossEstimator />
      </Section>
      <Faq faqs={faqs} title="About the calculator." tone="muted" />
      <CtaBand title="Want exact figures for your plant?" text="A heat-loss audit measures every line and ranks the fixes by saving." />
    </>
  );
}

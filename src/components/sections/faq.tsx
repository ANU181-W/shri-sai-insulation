import { JsonLd } from "@/components/json-ld";
import { Section, SectionHeader } from "@/components/section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqSchema } from "@/lib/seo";

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="rounded-[18px] border bg-card px-5 sm:px-7">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`}>
          <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline sm:text-lg">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Faq({
  faqs,
  title = "Questions we are often asked.",
  tone = "default",
}: {
  faqs: { q: string; a: string }[];
  title?: string;
  tone?: "default" | "muted";
}) {
  return (
    <Section id="faq" tone={tone} aria-labelledby="faq-title">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeader id="faq-title" eyebrow="FAQ" title={title} className="mb-0 lg:block" />
        <FaqList faqs={faqs} />
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </Section>
  );
}

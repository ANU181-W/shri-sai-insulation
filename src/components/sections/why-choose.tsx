import { IconBadge } from "@/components/icons";
import { Section, SectionHeader } from "@/components/section";
import { SwipeRow } from "@/components/swipe-row";
import { whyChoose } from "@/lib/content";
import { site } from "@/lib/site";

export function WhyChoose() {
  return (
    <Section id="why-choose-us" tone="muted" aria-labelledby="why-title">
      <SectionHeader
        id="why-title"
        eyebrow="Why choose us"
        title={<>Why plants choose {site.name}.</>}
        lead="Insulation is a long-term decision for your plant. These are the steps we refuse to skip."
      />
      <SwipeRow
        as="ol"
        label={`Reasons to choose ${site.name}`}
        gridClassName="sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-7"
        items={whyChoose.map((item, i) => (
          <article
            key={item.title}
            className="reveal flex h-full flex-col gap-3 rounded-[18px] border bg-card p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-7"
          >
            <div className="mb-2 flex items-center justify-between sm:mb-3">
              <IconBadge icon={item.icon} tone="blue" size="lg" />
              <span className="text-sm font-semibold text-muted-foreground tabular-nums" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{item.title}</h3>
            <p className="text-[15px] leading-relaxed text-muted-foreground sm:text-base">{item.text}</p>
          </article>
        ))}
      />
    </Section>
  );
}

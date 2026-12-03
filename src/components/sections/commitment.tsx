import { CircleCheck } from "lucide-react";
import { IconBadge } from "@/components/icons";
import { Section, SectionHeader } from "@/components/section";
import { commitments, processSteps, proposalIncludes } from "@/lib/content";

export function ProcessSteps() {
  return (
    <>
      {/* Phones: compact rows with the number on the left (mobile design "M5"). sm+: cards. */}
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-7">
        {processSteps.map((step, i) => (
          <li
            key={step.title}
            className="reveal grid grid-cols-[44px_minmax(0,1fr)] gap-x-3.5 rounded-2xl border bg-card p-4.5 shadow-soft sm:block sm:rounded-[18px] sm:p-8"
          >
            <span className="inline-grid size-11 place-items-center rounded-xl bg-primary text-[15px] font-semibold text-primary-foreground tabular-nums sm:mb-6 sm:size-13 sm:rounded-[14px] sm:text-lg">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="text-[17px] font-semibold tracking-tight sm:text-xl">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:mt-2.5 sm:text-base">{step.text}</p>
              <span className="mt-2.5 inline-block rounded-full bg-amber-soft px-2.5 py-1 text-xs font-semibold text-amber-ink sm:mt-5 sm:px-3 sm:py-1.5 sm:text-[13px]">
                {step.when}
              </span>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-col gap-4 rounded-[18px] border bg-card p-5 sm:mt-8 sm:p-6 lg:flex-row lg:items-center lg:gap-7 lg:px-8">
        <p className="shrink-0 font-semibold">Every proposal includes</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-muted-foreground">
          {proposalIncludes.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <CircleCheck className="size-4.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function Commitment() {
  return (
    <Section id="commitment" tone="muted" aria-labelledby="commitment-title">
      <SectionHeader
        id="commitment-title"
        eyebrow="Our commitment"
        title="You always know what happens next."
        lead="No vague lump-sum quotes and no surprises on the final bill. Here is what we commit to on every job."
      />
      <ul className="mb-14 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {commitments.map((c) => (
          <li key={c.title} className="flex gap-4">
            <IconBadge icon={c.icon} tone="amber" />
            <div>
              <h3 className="font-semibold">{c.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{c.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <h3 className="mb-6 text-2xl font-semibold tracking-tight">From enquiry to handover in four steps</h3>
      <ProcessSteps />
    </Section>
  );
}

import { Thermometer } from "lucide-react";
import { materialSpecs } from "@/lib/content";
import { cn } from "@/lib/utils";

const toneClass = {
  hot: "bg-amber-soft text-amber-ink",
  cold: "bg-secondary text-primary dark:text-secondary-foreground",
  neutral: "bg-muted text-muted-foreground",
} as const;

function Range({ range, tone }: { range: string; tone: keyof typeof toneClass }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold whitespace-nowrap tabular-nums", toneClass[tone])}>
      <Thermometer className="size-3.5" aria-hidden="true" />
      {range}
    </span>
  );
}

/** Material, temperature limit, typical use: a table from md, stacked cards on phones. */
export function MaterialSpecs({ caption = true }: { caption?: boolean }) {
  return (
    <div>
      <ul className="divide-y overflow-hidden rounded-2xl border bg-card md:hidden">
        {materialSpecs.map((m) => (
          <li key={m.name} className="px-4 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
              <span className="text-[15px] font-semibold">{m.name}</span>
              <Range range={m.range} tone={m.tone} />
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{m.use}</p>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-hidden rounded-2xl border bg-card md:block">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-muted/60 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
            <tr>
              <th scope="col" className="px-5 py-3.5">Material</th>
              <th scope="col" className="px-5 py-3.5">Service range</th>
              <th scope="col" className="px-5 py-3.5">Typical use</th>
              <th scope="col" className="hidden px-5 py-3.5 lg:table-cell">Supplied as</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {materialSpecs.map((m) => (
              <tr key={m.name} className="transition-colors hover:bg-muted/40">
                <th scope="row" className="px-5 py-3.5 font-semibold">{m.name}</th>
                <td className="px-5 py-3.5"><Range range={m.range} tone={m.tone} /></td>
                <td className="px-5 py-3.5 text-muted-foreground">{m.use}</td>
                <td className="hidden px-5 py-3.5 text-muted-foreground lg:table-cell">{m.form}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {caption && (
        <p className="mt-4 text-sm text-muted-foreground">
          Typical limits from manufacturers&apos; data. The exact grade, density and thickness are chosen for each job.
        </p>
      )}
    </div>
  );
}

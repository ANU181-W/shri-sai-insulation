import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10", className)} {...props} />;
}

export function Section({
  className,
  tone = "default",
  children,
  ...props
}: React.ComponentProps<"section"> & { tone?: "default" | "muted" }) {
  return (
    <section
      className={cn("py-16 sm:py-20 lg:py-24", tone === "muted" && "bg-muted", className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ className, line, ...props }: React.ComponentProps<"p"> & { line?: boolean }) {
  return (
    <p
      className={cn(
        "mb-4 flex items-center gap-3.5 text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm",
        line && "before:h-0.5 before:w-8 before:bg-amber",
        className,
      )}
      {...props}
    />
  );
}

/** Two-column section heading from the design: eyebrow + title on the left, lead on the right. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  className,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "mb-10 grid gap-5 lg:mb-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-16",
        className,
      )}
    >
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading
          id={id}
          className="text-3xl leading-[1.08] font-bold tracking-[-0.035em] sm:text-4xl lg:text-[3.25rem]"
        >
          {title}
        </Heading>
      </div>
      {lead && <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>}
    </div>
  );
}

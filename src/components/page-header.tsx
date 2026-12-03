import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { Container, Eyebrow } from "@/components/section";
import { breadcrumbSchema } from "@/lib/seo";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {last ? (
                  <span aria-current="page" className="font-medium text-foreground">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="hover:text-primary">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}

/** Heading block for inner pages: breadcrumbs, eyebrow, the page's single H1 and a lead. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  aside,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  /** Optional illustration shown beside the heading from lg up (below it on smaller screens). */
  aside?: React.ReactNode;
}) {
  return (
    <section className="border-b bg-muted pt-6 pb-10 sm:pt-10 sm:pb-16">
      <Container>
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-center lg:gap-14" : undefined}>
          <div className="min-w-0">
            {eyebrow && <Eyebrow line>{eyebrow}</Eyebrow>}
            <h1
              className={
                aside
                  ? "max-w-4xl text-[2rem] leading-[1.08] font-bold tracking-[-0.04em] min-[400px]:text-4xl sm:text-5xl"
                  : "max-w-4xl text-[2rem] leading-[1.08] font-bold tracking-[-0.04em] min-[400px]:text-4xl sm:text-5xl lg:text-6xl"
              }
            >
              {title}
            </h1>
            {lead && <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-xl">{lead}</p>}
            {children}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}

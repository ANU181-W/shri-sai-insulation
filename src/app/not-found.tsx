import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/section";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">This page could not be found.</h1>
        <p className="mt-4 text-lg text-muted-foreground">It may have moved. These are the pages people look for most:</p>
        <ul className="mt-8 grid gap-2 text-left sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="block rounded-xl border bg-card px-4 py-3 font-medium hover:border-primary/40">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
        <Button asChild size="xl" className="mt-8">
          <Link href="/">
            Back to home <ArrowRight />
          </Link>
        </Button>
      </Container>
    </section>
  );
}

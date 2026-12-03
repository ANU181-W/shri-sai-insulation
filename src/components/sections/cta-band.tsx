import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Container } from "@/components/section";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

export function CtaBand({
  title = "Share your scope. Get a quote.",
  text = "Send a line list, BOQ, tender drawings or just a few photos on WhatsApp. An engineer replies within one working day.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-12 sm:py-16" aria-labelledby="cta-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#0b1a33] px-6 py-10 text-white sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-16">
          <Image src="/images/hero-plant.svg" alt="" fill unoptimized className="-z-20 object-cover opacity-55" />
          <div
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(9_20_40/0.96)_0%,rgb(9_20_40/0.75)_60%,rgb(9_20_40/0.35)_100%)]"
            aria-hidden="true"
          />
          <div>
            <h2 id="cta-title" className="text-3xl font-bold tracking-[-0.035em] sm:text-4xl xl:text-5xl">
              {title}
            </h2>
            <p className="mt-3 max-w-[56ch] text-base text-white/85 sm:text-lg">{text}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="What you can send">
              {["Line list", "BOQ", "Tender drawings", "Site photos"].map((t) => (
                <li key={t} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[13px] font-medium text-white/85">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Button asChild size="xl" className="bg-[#1f5fd6] text-white hover:bg-[#1849a8]">
              <Link href="/contact">
                Request a site survey <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline-light">
              <a
                href={whatsappLink("Hello, I would like a quote. I am sending our scope (line list / BOQ / drawings / photos).")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> Send scope on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

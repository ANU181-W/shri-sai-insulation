import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BrandMark } from "@/components/icons";
import { Container } from "@/components/section";
import { Button } from "@/components/ui/button";
import { site, tel } from "@/lib/site";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function BrandLink({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={`${site.name}, home`}>
      <BrandMark className="size-9 shrink-0 min-[360px]:size-10 sm:size-11" />
      <span className="grid gap-1">
        <span
          className={`text-[15px] leading-none font-semibold tracking-tight whitespace-nowrap min-[360px]:text-[17px] sm:text-xl ${inverse ? "text-white" : "text-foreground"}`}
        >
          {site.name}
        </span>
        <span
          className={`text-[9px] leading-none font-medium tracking-[0.2em] whitespace-nowrap uppercase sm:text-[10px] sm:tracking-[0.24em] ${inverse ? "text-white/60" : "text-muted-foreground"}`}
        >
          Industrial insulation<span className="hidden min-[400px]:inline lg:hidden xl:inline"> · Kolhapur</span>
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md supports-backdrop-filter:bg-background/75">
      <Container className="flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-4">
        <BrandLink />
        <DesktopNav />
        <div className="flex shrink-0 items-center gap-1.5 min-[360px]:gap-2">
          <Button asChild variant="outline" size="icon-lg" className="size-10 rounded-xl min-[360px]:size-11 lg:hidden">
            <a href={tel} aria-label={`Call ${site.phone}`}>
              <Phone className="size-5" strokeWidth={1.75} />
            </a>
          </Button>
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Button asChild size="lg" className="hidden rounded-full px-6 lg:inline-flex">
            <Link href="/contact">
              Get a quote <ArrowRight />
            </Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}

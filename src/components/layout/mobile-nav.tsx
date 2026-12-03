"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { ChevronRight, Menu, Phone } from "lucide-react";
import { IconBadge, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { services } from "@/lib/content";
import { industries } from "@/lib/industries";
import { site, tel, whatsappLink } from "@/lib/site";
import { mainNav } from "./nav-links";
import { ThemeToggleRow } from "./theme-toggle";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  // Routes stay mounted (hidden) after navigation; make sure the menu is closed when we come back.
  useLayoutEffect(() => () => setOpen(false), []);

  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon-lg" className="size-10 rounded-xl min-[360px]:size-11 lg:hidden" aria-label="Open menu">
          <Menu className="size-5" strokeWidth={1.75} />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto p-0 sm:max-w-sm">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="text-left text-lg">{site.name}</SheetTitle>
          <SheetDescription className="text-left">Industrial insulation, Kolhapur</SheetDescription>
        </SheetHeader>

        <nav aria-label="Mobile" className="flex flex-col">
          <Link
            href="/services"
            onClick={close}
            className="flex h-15 items-center justify-between border-b px-5 text-lg font-semibold"
          >
            Services <ChevronRight className="size-5 text-primary" />
          </Link>
          <ul className="grid gap-0.5 border-b bg-surface-alt px-5 py-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  onClick={close}
                  className="flex h-12 items-center gap-3 text-[15px] font-medium"
                >
                  <IconBadge icon={s.icon} tone={s.tone} size="sm" className="size-8.5 rounded-lg" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/industries"
            onClick={close}
            className="flex h-15 items-center justify-between border-b px-5 text-lg font-semibold"
          >
            Industries <ChevronRight className="size-5 text-primary" />
          </Link>
          <ul className="grid grid-cols-2 gap-x-3 border-b bg-surface-alt px-5 py-2">
            {industries.map((ind) => (
              <li key={ind.slug} className="min-w-0">
                <Link
                  href={`/industries/${ind.slug}`}
                  onClick={close}
                  className="flex min-h-11 items-center gap-2 py-1.5 text-[14px] leading-tight font-medium"
                >
                  <ind.icon className="size-4 shrink-0 text-amber-ink" strokeWidth={1.75} aria-hidden="true" />
                  {ind.name}
                </Link>
              </li>
            ))}
          </ul>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="flex h-15 items-center justify-between border-b px-5 text-lg font-semibold"
            >
              {item.label} <ChevronRight className="size-5 text-primary" />
            </Link>
          ))}
        </nav>

        <div className="mt-auto grid gap-2.5 p-5">
          <ThemeToggleRow />
          <Button asChild size="xl">
            <Link href="/contact" onClick={close}>
              Request a site survey
            </Link>
          </Button>
          <div className="grid grid-cols-2 gap-2.5">
            <Button asChild size="xl" variant="outline">
              <a href={tel}>
                <Phone /> Call
              </a>
            </Button>
            <Button asChild size="xl" variant="whatsapp">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

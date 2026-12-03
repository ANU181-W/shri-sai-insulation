"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { IconBadge } from "@/components/icons";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { services } from "@/lib/content";
import { industries } from "@/lib/industries";
import { cn } from "@/lib/utils";
import { mainNav } from "./nav-links";

const linkClass =
  "inline-flex h-11 items-center rounded-lg px-3 text-[15px] font-medium text-foreground transition-colors hover:bg-muted hover:text-primary focus-visible:bg-muted xl:px-3.5";

export function DesktopNav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <NavigationMenu className="hidden lg:flex" aria-label="Main">
      <NavigationMenuList className="gap-0.5">
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "h-11 bg-transparent px-3 text-[15px] font-medium hover:text-primary xl:px-3.5",
              isActive("/services") && "text-primary",
            )}
          >
            Services
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[600px] gap-4 p-3 xl:w-[880px] xl:grid-cols-[minmax(0,1fr)_300px]">
              <ul className="grid grid-cols-2 gap-1">
                {services.map((s) => (
                  <li key={s.slug}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={`/services/${s.slug}`}
                        className="flex items-start gap-3.5 rounded-xl p-3.5 hover:bg-muted"
                      >
                        <IconBadge icon={s.icon} tone={s.tone} size="sm" />
                        <span className="grid gap-1">
                          <span className="text-[15px] font-semibold text-foreground">{s.title}</span>
                          <span className="text-[13px] leading-snug text-muted-foreground">{s.summary}</span>
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
              <div className="hidden flex-col gap-3 rounded-2xl bg-navy p-6 text-navy-foreground xl:flex">
                <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">Not sure what you need?</p>
                <p className="text-xl font-semibold tracking-tight">Book a free site survey</p>
                <p className="text-sm leading-relaxed text-white/75">
                  An engineer measures surface temperatures and recommends material and thickness.
                </p>
                <NavigationMenuLink asChild>
                  <Link
                    href="/contact"
                    className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#1f5fd6] px-5 text-sm font-semibold text-white hover:bg-[#1849a8]"
                  >
                    Request a site survey <ArrowRight className="size-4" />
                  </Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/services" className="text-center text-sm font-medium text-white/80 hover:text-white">
                    View all services
                  </Link>
                </NavigationMenuLink>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "h-11 bg-transparent px-3 text-[15px] font-medium hover:text-primary xl:px-3.5",
              isActive("/industries") && "text-primary",
            )}
          >
            Industries
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="w-[560px] p-3 xl:w-[640px]">
              <ul className="grid grid-cols-2 gap-1">
                {industries.map((ind) => (
                  <li key={ind.slug}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={`/industries/${ind.slug}`}
                        className="flex items-start gap-3 rounded-xl p-3 hover:bg-muted"
                      >
                        <IconBadge icon={ind.icon} tone="amber" size="sm" />
                        <span className="grid gap-0.5">
                          <span className="text-[15px] font-semibold text-foreground">{ind.name}</span>
                          <span className="text-[13px] leading-snug text-muted-foreground">{ind.card}</span>
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
              <NavigationMenuLink asChild>
                <Link
                  href="/industries"
                  className="mt-2 flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm font-semibold text-primary hover:bg-secondary"
                >
                  All industries we serve <ArrowRight className="size-4" />
                </Link>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {mainNav.map((item) => (
          <NavigationMenuItem key={item.href} className={"wideOnly" in item ? "hidden 2xl:block" : undefined}>
            <NavigationMenuLink asChild active={isActive(item.href)}>
              <Link
                href={item.href}
                className={cn(linkClass, isActive(item.href) && "text-primary")}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {"short" in item ? (
                  <>
                    <span className="xl:hidden">{item.short}</span>
                    <span className="hidden xl:inline">{item.label}</span>
                  </>
                ) : (
                  item.label
                )}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

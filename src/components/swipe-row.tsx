"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Phones: a horizontal, snap-scrolling row of cards with dots (as in the mobile design).
 * From `sm` up: an ordinary grid, laid out by `gridClassName`.
 */
export function SwipeRow({
  items,
  label,
  gridClassName,
  as: List = "ul",
}: {
  items: React.ReactNode[];
  /** Accessible name for the group, e.g. "Reasons to choose us". */
  label: string;
  gridClassName: string;
  as?: "ul" | "ol";
}) {
  const ref = useRef<HTMLUListElement & HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const el = ref.current;
    if (!el?.firstElementChild) return;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 16;
    setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
  }

  function goTo(i: number) {
    const el = ref.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft - 20, behavior: "smooth" });
  }

  return (
    <div>
      <List
        ref={ref}
        onScroll={onScroll}
        aria-label={label}
        className={cn(
          // phones: swipe row that bleeds to the screen edge
          "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 pt-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          // sm and up: grid
          "sm:mx-0 sm:grid sm:snap-none sm:overflow-visible sm:p-0",
          gridClassName,
        )}
      >
        {items.map((item, i) => (
          <li key={i} className="w-[min(84%,320px)] shrink-0 snap-start sm:w-auto">
            {item}
          </li>
        ))}
      </List>
      <div className="mt-4 flex justify-center gap-1.5 sm:hidden" aria-hidden="true">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            tabIndex={-1}
            onClick={() => goTo(i)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === active ? "w-6 bg-primary" : "w-2 bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { site, tel, whatsappLink } from "@/lib/site";

const waText = `Hello ${site.name}, I would like a quote for insulation work.`;

/** Fixed bottom bar on phones: the three things a plant engineer wants. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid h-[68px] grid-cols-[1fr_1fr_1.4fr] border-t bg-background/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgb(15_31_61/0.06)] backdrop-blur-md lg:hidden"
    >
      <a href={tel} className="flex flex-col items-center justify-center gap-1 text-xs font-semibold">
        <Phone className="size-5.5 text-primary" strokeWidth={1.75} aria-hidden="true" />
        Call
      </a>
      <a
        href={whatsappLink(waText)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 text-xs font-semibold"
      >
        <WhatsAppIcon className="size-5.5 text-whatsapp" />
        WhatsApp
      </a>
      <Link
        href="/contact"
        className="m-2.5 ml-1 flex items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground"
      >
        Get a quote <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </nav>
  );
}

/** Floating WhatsApp button on larger screens. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink(waText)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-6 bottom-6 z-40 hidden size-16 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_28px_rgb(11_122_110/0.35)] transition-transform hover:scale-105 focus-visible:scale-105 lg:grid"
    >
      <WhatsAppIcon className="size-7" />
      <span className="pointer-events-none absolute right-full mr-3 rounded-lg bg-navy px-3 py-2 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
}

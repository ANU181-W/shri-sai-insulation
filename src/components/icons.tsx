import { createLucideIcon, type LucideIcon, type LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

/** Custom lucide-style icon: a pipe wrapped in insulation with cladding bands. */
export const InsulatedPipe = createLucideIcon("insulated-pipe", [
  ["rect", { x: "2", y: "6", width: "20", height: "12", rx: "3", key: "jacket" }],
  ["path", { d: "M2 10h20", key: "pipe-top" }],
  ["path", { d: "M2 14h20", key: "pipe-bottom" }],
  ["path", { d: "M8 6v4", key: "band-1a" }],
  ["path", { d: "M8 14v4", key: "band-1b" }],
  ["path", { d: "M16 6v4", key: "band-2a" }],
  ["path", { d: "M16 14v4", key: "band-2b" }],
]);

/** WhatsApp glyph (Simple Icons, CC0). Lucide does not ship brand icons. */
export function WhatsAppIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn("size-5", className)} {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** Brand mark: a pipe in cross-section, wrapped in insulation and cladding. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("size-10", className)}>
      <rect width="40" height="40" rx="10" fill="#0f1f3d" />
      <circle cx="20" cy="20" r="13" fill="none" stroke="#f2a83a" strokeWidth="5" />
      <circle cx="20" cy="20" r="15.5" fill="none" stroke="#b7c3d1" strokeWidth="1.2" />
      <circle cx="20" cy="20" r="6.5" fill="#1f5fd6" />
      <circle cx="20" cy="20" r="3" fill="#0f1f3d" />
    </svg>
  );
}

const badgeTones = {
  amber: "bg-amber-soft text-amber-ink",
  blue: "bg-secondary text-primary dark:text-secondary-foreground",
  navy: "bg-white/10 text-amber",
} as const;

const badgeSizes = {
  sm: { box: "size-10 rounded-[10px]", icon: "size-[18px]" },
  md: { box: "size-12 rounded-xl", icon: "size-[22px]" },
  lg: { box: "size-14 rounded-2xl", icon: "size-6" },
} as const;

/** A lucide icon on a soft tinted tile, as used throughout the design. */
export function IconBadge({
  icon: Icon,
  tone = "blue",
  size = "md",
  className,
  ...iconProps
}: {
  icon: LucideIcon;
  tone?: keyof typeof badgeTones;
  size?: keyof typeof badgeSizes;
  className?: string;
} & LucideProps) {
  return (
    <span
      className={cn("inline-grid shrink-0 place-items-center", badgeTones[tone], badgeSizes[size].box, className)}
      aria-hidden="true"
    >
      <Icon className={badgeSizes[size].icon} strokeWidth={1.75} {...iconProps} />
    </span>
  );
}

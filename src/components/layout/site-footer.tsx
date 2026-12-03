import Link from "next/link";
import { BadgeCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { Container } from "@/components/section";
import { services } from "@/lib/content";
import { buildYear, fullAddress, mailto, site, tel, whatsappLink } from "@/lib/site";
import { BrandLink } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="bg-navy pb-20 text-[15px] text-white/75 lg:pb-0" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <Container>
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 py-12 sm:gap-10 sm:py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-12 lg:py-16">
          <div className="col-span-2 sm:col-span-1">
            <BrandLink inverse />
            <p className="mt-5 max-w-[36ch] leading-relaxed">
              {site.name} is an industrial insulation contractor and material supplier in {site.address.locality},
              serving process plants across Maharashtra.
            </p>
            {site.facts.certifications.map((c) => (
              <span
                key={c}
                className="mt-5 mr-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm font-medium text-white"
              >
                <BadgeCheck className="size-4.5 text-amber" strokeWidth={1.75} /> {c}
              </span>
            ))}
          </div>

          <nav aria-label="Services" className="min-w-0">
            <h3 className="mb-4 text-base font-semibold text-white">Services</h3>
            <ul className="grid gap-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="min-w-0">
            <h3 className="mb-4 text-base font-semibold text-white">Company</h3>
            <ul className="grid gap-3">
              <li><Link href="/about" className="hover:text-white">About us</Link></li>
              <li><Link href="/industries" className="hover:text-white">Industries we serve</Link></li>
              <li><Link href="/heat-loss-calculator" className="hover:text-white">Heat-loss calculator</Link></li>
              <li><Link href="/locations/kolhapur" className="hover:text-white">Insulation in Kolhapur</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            </ul>
          </nav>

          {/* NAP: must match the Google Business Profile exactly */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-4 text-base font-semibold text-white">Contact</h3>
            <address className="grid gap-3.5 not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-amber" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  <span className="font-semibold text-white">{site.name}</span>
                  <br />
                  {fullAddress}
                </span>
              </p>
              <a href={tel} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 size-5 shrink-0 text-amber" strokeWidth={1.75} aria-hidden="true" />
                {site.phone}
              </a>
              <a href={whatsappLink()} className="flex gap-3 hover:text-white" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="mt-0.5 size-5 shrink-0 text-amber" />
                WhatsApp us
              </a>
              <a href={mailto} className="flex gap-3 break-all hover:text-white">
                <Mail className="mt-0.5 size-5 shrink-0 text-amber" strokeWidth={1.75} aria-hidden="true" />
                {site.email}
              </a>
              <p className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-amber" strokeWidth={1.75} aria-hidden="true" />
                {site.hours.label}
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/12 py-6 text-sm sm:flex-row sm:justify-between">
          <p>
            © {buildYear} {site.name}, {site.address.locality}. All rights reserved.
          </p>
          {site.facts.gstin && <p>GSTIN {site.facts.gstin}</p>}
        </div>
      </Container>
    </footer>
  );
}

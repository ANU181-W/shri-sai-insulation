import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { IconBadge, WhatsAppIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, mailto, site, tel, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: `Contact ${site.name}, Kolhapur | Get a Quote`,
  absoluteTitle: true,
  description: `Contact ${site.name}, Kolhapur, for a free site survey and insulation quote. Call ${site.phone}, WhatsApp, or email ${site.email}.`,
  path: "/contact",
});

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(`${site.name}, ${fullAddress}`)}&z=15&output=embed`;

export default function ContactPage() {
  const methods = [
    { href: tel, icon: Phone, label: "Talk to an engineer", value: site.phone, external: false },
    { href: whatsappLink(), icon: WhatsAppIcon, label: "WhatsApp drawings or photos", value: "Chat on WhatsApp", external: true },
    { href: mailto, icon: Mail, label: "Email a BOQ or enquiry", value: site.email, external: false },
  ];

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        eyebrow="Get a quote"
        title="Share your scope. We’ll survey and quote it."
        lead={`Call, WhatsApp or send the form. ${site.name} is based in ${site.address.locality} and visits plants across Maharashtra.`}
      />

      <Section>
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_600px] xl:gap-16">
          <div className="grid min-w-0 grid-cols-1 content-start gap-3 sm:gap-4">
            {methods.map((m) => (
              <a
                key={m.label}
                href={m.href}
                {...(m.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex min-w-0 items-center gap-4 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 sm:p-5"
              >
                <span className="inline-grid size-12 shrink-0 place-items-center rounded-2xl sm:size-14 bg-secondary text-primary dark:text-secondary-foreground" aria-hidden="true">
                  <m.icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">{m.label}</span>
                  <span className="block text-base font-semibold [overflow-wrap:anywhere] sm:text-lg">{m.value}</span>
                </span>
              </a>
            ))}

            {/* NAP block: keep identical to the Google Business Profile */}
            <address className="mt-2 grid gap-4 rounded-2xl border bg-card p-5 not-italic sm:mt-4 sm:p-6">
              <p className="text-lg font-semibold">{site.name}</p>
              <p className="flex gap-3">
                <IconBadge icon={MapPin} tone="amber" size="sm" />
                <span className="pt-2">{fullAddress}</span>
              </p>
              <p className="flex gap-3">
                <IconBadge icon={Clock} tone="amber" size="sm" />
                <span className="pt-2">{site.hours.label}</span>
              </p>
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
              >
                Get directions on Google Maps <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </address>
          </div>

          <div className="order-first min-w-0 lg:order-none">
            <ContactForm />
          </div>
        </div>
      </Section>

      <section aria-label="Map" className="border-t">
        <iframe
          title={`Map showing ${site.name}, ${site.address.locality}`}
          src={mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[380px] w-full border-0 sm:h-[440px] dark:opacity-90 dark:invert-[0.9] dark:hue-rotate-180"
        />
      </section>
    </>
  );
}

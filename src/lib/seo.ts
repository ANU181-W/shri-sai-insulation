import type { Metadata } from "next";
import { services, type Service } from "./content";
import type { Industry } from "./industries";
import { fullAddress, sameAsLinks, site, siteUrl } from "./site";

export const businessId = `${siteUrl}/#business`;
export const websiteId = `${siteUrl}/#website`;

const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}, Kolhapur: industrial hot and cold insulation contractor`,
};

/**
 * Per-page metadata with a self-referencing canonical URL.
 * `title` is put into the root template: "<title> | Shri Sai Insulation, Kolhapur".
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
}: {
  title: string;
  description: string;
  path: string;
  /** Use as-is instead of the title template (home page). */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      // A page that sets openGraph replaces the parent's, so the share image is repeated here.
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
      images: [shareImage.url],
    },
  };
}

/* ---------------- Structured data (schema.org JSON-LD) ---------------- */

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

/** The business itself. Google matches this to the Google Business Profile. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "GeneralContractor"],
    "@id": businessId,
    name: site.name,
    alternateName: site.alternateNames,
    description: site.shortDescription,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    image: `${siteUrl}/opengraph-image`,
    telephone: site.phoneE164,
    email: site.email,
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    hasMap: site.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days.map((d) => `https://schema.org/${d}`),
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    areaServed: [
      ...site.areasServed.map((name) => ({ "@type": "City", name })),
      { "@type": "State", name: "Maharashtra" },
    ],
    ...(site.facts.foundedYear ? { foundingDate: String(site.facts.foundedYear) } : {}),
    ...(sameAsLinks.length ? { sameAs: sameAsLinks } : {}),
    knowsAbout: [
      "Industrial insulation",
      "Hot insulation",
      "Cold insulation",
      "Acoustic insulation",
      "Thermal insulation cladding",
      "Insulation materials",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Insulation services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${siteUrl}/services/${s.slug}` },
      })),
    },
  };
}

/** Tells Google the site's name, which it shows above the result. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    alternateName: site.alternateNames,
    url: siteUrl,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${siteUrl}/services/${service.slug}`,
    provider: { "@id": businessId },
    areaServed: site.areasServed.map((name) => ({ "@type": "City", name })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export { fullAddress };

export function industrySchema(industry: Industry) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: industry.heading,
    serviceType: "Industrial insulation",
    description: industry.metaDescription,
    url: `${siteUrl}/industries/${industry.slug}`,
    provider: { "@id": businessId },
    audience: { "@type": "BusinessAudience", name: industry.name },
    areaServed: site.areasServed.map((name) => ({ "@type": "City", name })),
  };
}

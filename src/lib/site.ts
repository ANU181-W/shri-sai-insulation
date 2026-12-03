/**
 * Every business fact on the website lives here.
 *
 * Google ranks a local business on its name, address and phone ("NAP") being
 * IDENTICAL everywhere: this file, the Google Business Profile, Justdial,
 * IndiaMART, invoices. Copy the exact spelling from the Google Business Profile.
 *
 * Fields with a to-do comment must be confirmed with the client before launch.
 * Run `npm run check:content` to list what is still missing.
 */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "Shri Sai Insulation",
  /** Other spellings people type into Google. Used only in structured data. */
  alternateNames: ["Shree Sai Insulation", "Shri Sai Insulation Kolhapur"],
  tagline: "Industrial insulation contractor, Kolhapur",
  shortDescription:
    "Hot and cold insulation, acoustic cladding and insulation material supply for process plants in Kolhapur and across Maharashtra.",

  // TODO: confirm with client (exact text as on Google Business Profile)
  phone: "+91 00000 00000",
  /** Digits only with country code, used for tel: and WhatsApp links. */
  phoneE164: "+910000000000",
  whatsapp: "910000000000",
  email: "info@shrisaiinsulation.com", // TODO: confirm real email address

  address: {
    // TODO: confirm with client
    street: "TODO: Plot / Shop no., Street, MIDC or area",
    locality: "Kolhapur",
    region: "Maharashtra",
    regionCode: "MH",
    postalCode: "416000", // TODO: exact PIN code
    country: "IN",
  },

  /** TODO: right-click the pin on Google Maps to copy exact coordinates. */
  geo: { latitude: 16.705, longitude: 74.2433 },

  /** TODO: paste the "Share" link from the Google Business Profile. */
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Shri+Sai+Insulation+Kolhapur",

  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const,
    opens: "09:00",
    closes: "18:30",
    label: "Mon–Sat, 9:00 am – 6:30 pm",
  },

  /** Places the business travels to. Shown on the location page and in schema. */
  areasServed: [
    "Kolhapur",
    "Ichalkaranji",
    "Kagal",
    "Sangli",
    "Satara",
    "Karad",
    "Belagavi",
    "Ratnagiri",
  ],
  /** Industrial estates near Kolhapur, shown on the location page. */
  industrialAreas: [
    "Shiroli MIDC",
    "Gokul Shirgaon MIDC",
    "Kagal 5-Star MIDC",
    "Ichalkaranji textile cluster",
    "Shiye & Nagaon",
    "Udyamnagar",
  ],

  /**
   * Profiles that prove this business is the same entity everywhere.
   * Fill in as they are created; empty strings are ignored.
   */
  sameAs: {
    googleBusinessProfile: "", // TODO
    indiamart: "", // TODO
    justdial: "", // TODO
    linkedin: "", // TODO
    facebook: "", // TODO
    instagram: "", // TODO
  },

  /** Link that opens the "Write a review" box on Google. TODO */
  googleReviewUrl: "",

  /**
   * Facts that need proof. Leave null until the client confirms them:
   * sections that need them stay hidden, so nothing unverified goes live.
   */
  facts: {
    foundedYear: null as number | null, // e.g. 2008
    projectsCompleted: null as number | null, // e.g. 300
    gstin: null as string | null,
    certifications: [] as string[], // e.g. ["ISO 9001:2015"]
  },

  /**
   * Real client quotes, with permission. Hidden while empty.
   * Example: { quote: "…", name: "R. Patil", role: "Chief Engineer", company: "Sugar mill, Kagal" }
   */
  testimonials: [] as { quote: string; name: string; role: string; company: string }[],

  /**
   * Owner or founder, shown on the About page once confirmed. Hidden while null.
   * photo: a file in public/images/, e.g. "/images/owner.jpg".
   */
  owner: null as null | { name: string; role: string; photo?: string; quote?: string },

  /**
   * Completed jobs with real site photos (put the images in public/images/projects/).
   * The projects section stays hidden while this is empty.
   * Example: { title: "Evaporator set re-insulation", industry: "Sugar mill", place: "Kagal", year: 2025,
   *            scope: "4 FFE bodies, 38 mm LRB, aluminium cladding", image: "/images/projects/evaporator.jpg" }
   */
  projects: [] as { title: string; industry: string; place: string; year?: number; scope: string; image: string }[],

  /** Free site-survey radius used in copy. TODO: confirm. */
  surveyRadiusKm: 150,
} as const;

export const tel = `tel:${site.phoneE164}`;
export const mailto = `mailto:${site.email}`;
export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const fullAddress = [
  site.address.street,
  site.address.locality,
  `${site.address.region} ${site.address.postalCode}`,
].join(", ");

export const sameAsLinks = Object.values(site.sameAs).filter(Boolean);

/** Set once at build time in next.config.ts (reading the clock during render is not allowed). */
export const buildYear = Number(process.env.NEXT_PUBLIC_BUILD_YEAR);
export const buildDate = process.env.NEXT_PUBLIC_BUILD_DATE as string;

export const yearsInBusiness = site.facts.foundedYear ? buildYear - site.facts.foundedYear : null;

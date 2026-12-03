# Shri Sai Insulation: website

Static marketing site for **Shri Sai Insulation, Kolhapur**, an industrial insulation contractor. It is built from
the "Option A · Signature" design and deployed on Vercel.

**Stack:** Next.js 16 (App Router, every page prerendered as static HTML), TypeScript, Tailwind CSS v4,
shadcn/ui (Radix), lucide-react icons, next-themes (light / dark / system).

## Run it

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # production build
npm run check:content  # lists business details still to confirm
```

## Where things live

| What | File |
| --- | --- |
| **Every business fact** (name, phone, address, hours, areas, profiles) | `src/lib/site.ts` |
| Services, equipment, material specs, why-choose, commitment, trust, FAQs | `src/lib/content.ts` |
| Industry pages (equipment, temperatures, systems, FAQs) | `src/lib/industries.ts` |
| Equipment illustrations (boiler, turbine, ESP, evaporator…) | `src/components/equipment-art.tsx` |
| SEO metadata helpers and schema.org structured data | `src/lib/seo.ts` |
| Heat-loss calculator maths | `src/lib/heat-loss.ts` |
| Colours, fonts, light/dark tokens | `src/app/globals.css` |
| Pages | `src/app/**/page.tsx` |

### Pages

`/` home · `/services` · `/services/[slug]` (6 services) · `/industries` · `/industries/[slug]` (8 industries) ·
`/about` · `/heat-loss-calculator` ·
`/locations/kolhapur` · `/contact` · `/privacy` · plus `/sitemap.xml`, `/robots.txt`, `/opengraph-image`,
`/manifest.webmanifest`.

The home page covers the client's five points in order: **Why choose us**, **Services**, **Our expertise**,
**Our commitment**, **Trust us**. The About page repeats the why-choose, commitment and trust sections.

### Things that show only once real data exists

To avoid publishing claims nobody has checked, these stay hidden until you fill them in `src/lib/site.ts`:
years in business (`facts.foundedYear`), projects completed, certifications (such as ISO), GSTIN, client
testimonials, the Google reviews link, the owner's profile on the About page (`owner`) and the recent-projects
section with real site photos (`projects`, images in `public/images/projects/`).

### Contact form

The site has no backend. The form checks the name and mobile number, then opens **WhatsApp**, or the visitor's
email app, with the enquiry already written. Nothing is stored. If the client later wants enquiries emailed
automatically, add a Route Handler with an email service such as Resend.

## Before launch: confirm with the client

Run `npm run check:content`. It lists every placeholder. As of now these are:

- [ ] Phone, WhatsApp number, email
- [ ] Full street address and PIN code, **copied exactly from the Google Business Profile**
- [ ] Map coordinates (right-click the pin in Google Maps)
- [ ] Google Maps share link and "write a review" link
- [ ] Profile links: Google Business Profile, IndiaMART, Justdial, LinkedIn, Facebook, Instagram
- [ ] Office hours, free-survey radius (150 km), and the "call back within one working day" promise
- [ ] The service range (−40 to 650 °C) and the materials list
- [ ] Optional: year founded, project count, certifications, testimonials (only with written permission)
- [ ] Optional: owner name, role, photo and a short quote; 3–6 recent projects with real site photos

## Deploy on Vercel

1. Push this folder to a GitHub repository and import it at vercel.com/new. The framework is detected
   automatically, and no build settings need changing.
2. In **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` (for example
   `https://www.shrisaiinsulation.com`) and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. See `.env.example`.
3. Under **Settings → Domains**, add the custom domain. Pick either the `www` or the bare domain as primary and
   let Vercel redirect the other one to it.
4. Preview deployments send `Disallow: /` in robots.txt, so only the production site gets indexed.

## Ranking #1 for "Shri Sai Insulation Kolhapur"

The site already does the on-page work:

- The brand name and "Kolhapur" appear in the home page title, the H1, the meta description and the footer
  NAP block.
- Structured data: `LocalBusiness` (address, geo, hours, areas served, services, `sameAs`), `WebSite` (sets
  the site name Google shows), `Service`, `BreadcrumbList` and `FAQPage`.
- One H1 per page, a self-referencing canonical on every page, sitemap, robots.txt, Open Graph share image,
  geo meta tags.
- Pages are static, use self-hosted fonts and no tracking scripts, so they load fast on mobile data and score
  well on Core Web Vitals.
- A Kolhapur location page and "in Kolhapur" service pages target non-brand searches such as "insulation
  contractor Kolhapur".

For a branded local search, the biggest factors are **off-site**. Nobody can guarantee position #1, but these
steps make it very likely for a unique business name:

1. **Google Business Profile.** This matters most. Create or claim it, verify it, choose the category
   "Insulation contractor", set the website to the production URL, and add photos, hours and services. Ask
   happy clients for reviews.
2. **Google Search Console.** Verify the domain (use the env var above), submit `/sitemap.xml`, then use
   "Request indexing" on the home page.
3. **Identical NAP everywhere.** List the business on IndiaMART, Justdial, TradeIndia, Sulekha and LinkedIn with
   exactly the same name, address and phone as the site, then add those URLs to `sameAs` in `site.ts`.
4. **Domain.** A domain containing the name (such as `shrisaiinsulation.com` or `.in`) helps a branded search.
5. **Real photos.** Swap the hero illustration for real site photos with descriptive file names and `alt` text.
6. **Bing Webmaster Tools** (optional). Import the property from Search Console.

New domains usually start appearing for the exact brand name within a few days to a few weeks of indexing.

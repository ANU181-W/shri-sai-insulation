import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { MobileActionBar, WhatsAppFab } from "@/components/layout/quick-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { localBusinessSchema, websiteSchema } from "@/lib/seo";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const defaultTitle = `${site.name}, Kolhapur | Industrial Hot & Cold Insulation Contractor`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}, Kolhapur`,
  },
  description: `${site.name}, Kolhapur: industrial insulation contractor for hot insulation, cold insulation, acoustic insulation, cladding and insulation material supply across Maharashtra.`,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "Industrial insulation",
  keywords: [
    "Shri Sai Insulation",
    "Shri Sai Insulation Kolhapur",
    "insulation contractor Kolhapur",
    "industrial insulation Kolhapur",
    "hot insulation Kolhapur",
    "cold insulation Kolhapur",
    "insulation material supplier Kolhapur",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: defaultTitle,
    description: site.shortDescription,
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: site.shortDescription },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  verification: {
    // Add the token from Google Search Console as an env var on Vercel.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  other: {
    "geo.region": `IN-${site.address.regionCode}`,
    "geo.placename": site.address.locality,
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={poppins.variable} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-lg bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileActionBar />
          <WhatsAppFab />
        </ThemeProvider>
        <JsonLd data={[localBusinessSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}

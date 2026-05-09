import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { SITE_CONFIG } from "@/lib/constants";

const GA_MEASUREMENT_ID = "G-11H0DQ3PCT";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE_CONFIG.domain}`),
  title: {
    default: `${SITE_CONFIG.companyName} | Residential Construction, Roofing & Renovations in ${SITE_CONFIG.serviceAreas}`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description: `${SITE_CONFIG.companyName} is a family-owned residential construction company with ${SITE_CONFIG.yearsInBusiness}+ years of experience. Licensed & insured specialists in roofing, siding, masonry, chimneys, and home renovations serving ${SITE_CONFIG.serviceAreas}.`,
  keywords: [
    "residential construction",
    "construction company",
    "roofing contractor",
    "masonry contractor",
    "siding installation",
    "home renovation",
    "chimney repair",
    "deck building",
    "general contractor",
    SITE_CONFIG.city,
    SITE_CONFIG.state,
    "NJ contractor",
    "licensed contractor",
    "Build Pro Solutions",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.companyName,
    title: `${SITE_CONFIG.companyName} | Professional Residential Construction`,
    description: `Family-owned construction company with ${SITE_CONFIG.yearsInBusiness}+ years of experience in roofing, masonry, siding, and renovations serving ${SITE_CONFIG.serviceAreas}.`,
    images: [{ url: SITE_CONFIG.logo, width: 800, height: 800, alt: `${SITE_CONFIG.companyName} Logo` }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.companyName,
    description: `Licensed & insured construction company serving ${SITE_CONFIG.serviceAreas} since ${SITE_CONFIG.foundedYear}.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

// JSON-LD structured data for SEO
function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: SITE_CONFIG.companyName,
    url: `https://${SITE_CONFIG.domain}`,
    logo: `https://${SITE_CONFIG.domain}${SITE_CONFIG.logo}`,
    image: `https://${SITE_CONFIG.domain}${SITE_CONFIG.logo}`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    foundingDate: String(SITE_CONFIG.foundedYear),
    description: `Family-owned residential construction company specializing in roofing, masonry, siding, and home renovations. Serving ${SITE_CONFIG.serviceAreas} since ${SITE_CONFIG.foundedYear}.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address,
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.state,
      postalCode: SITE_CONFIG.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "40.7357",
      longitude: "-74.1724",
    },
    areaServed: [
      { "@type": "State", name: "New Jersey" },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(SITE_CONFIG.googleRating),
      reviewCount: String(SITE_CONFIG.googleReviews),
      bestRating: "5",
      worstRating: "1",
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "15:00",
      },
    ],
    sameAs: [
      SITE_CONFIG.socialLinks.facebook,
      SITE_CONFIG.socialLinks.instagram,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Construction Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Roofing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Siding" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Masonry" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Chimney Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home Renovations" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Decks" } },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
      </head>
      <body className={`${inter.variable} antialiased`}>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}

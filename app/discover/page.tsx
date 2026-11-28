import type { Metadata } from "next";
import DiscoverPageClient from "./DiscoverPageClient";

const SITE_URL = "https://ifcbizgrowth.africa";

export const metadata: Metadata = {
  title: "Discover African Businesses, Products and Services",
  description:
    "Discover businesses, products and services across Africa. Explore business categories, find local companies, compare businesses and connect with brands.",
  alternates: {
    canonical: `${SITE_URL}/discover`,
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: `${SITE_URL}/discover`,
    siteName: "IFC BIZGROWTH",
    title: "Discover African Businesses | IFC BIZGROWTH",
    description:
      "Explore businesses, products and services across Africa. Find companies, discover local brands and connect with businesses.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@ifcbizgrowth",
    title: "Discover African Businesses | IFC BIZGROWTH",
    description:
      "Find businesses, products and services across Africa with IFC BIZGROWTH.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/discover#webpage`,
  url: `${SITE_URL}/discover`,
  name: "Discover African Businesses",
  description:
    "Discover businesses, products and services across Africa.",
  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },
  about: {
    "@id": `${SITE_URL}/#brand`,
  },
  inLanguage: "en-NG",
  publisher: {
    "@type": "Organization",
    name: "IFC Bridge Lab",
    url: "https://ifcbridgelab.com",
  },
};

export default function DiscoverPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <DiscoverPageClient />
    </>
  );
  }

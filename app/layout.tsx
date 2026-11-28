import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";


// ======================================================
// FONT CONFIGURATION
// ======================================================

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});


// ======================================================
// OFFICIAL WEBSITE INFORMATION
// ======================================================

const siteUrl = "https://ifcbizgrowth.africa";

const parentUrl = "https://ifcbridgelab.com";

const siteName = "IFC BIZGROWTH";


// ======================================================
// OFFICIAL SOCIAL MEDIA PROFILES
// ======================================================

const socialProfiles = [
  "https://www.facebook.com/ifcbizgrowth",
  "https://www.instagram.com/ifcbizgrowth",
  "https://www.tiktok.com/@ifcbizgrowth",
  "https://x.com/ifcbizgrowth",
  "https://www.youtube.com/@ifcbizgrowth",
  "https://www.linkedin.com/company/ifcbizgrowth/",
];


// ======================================================
// GLOBAL SEO METADATA
// ======================================================

export const metadata: Metadata = {

  metadataBase: new URL(siteUrl),

  title: {
    default: "IFC BIZGROWTH | Discover Businesses, Products & Services",

    template: "%s | IFC BIZGROWTH",
  },

  description:
    "IFC BIZGROWTH is a digital business discovery and growth platform that helps people discover businesses, explore products and services, and connect with businesses across different industries and locations.",

  applicationName: siteName,

  keywords: [
    "IFC BIZGROWTH",
    "African business directory",
    "business directory Africa",
    "African businesses",
    "business discovery platform",
    "discover businesses",
    "find businesses",
    "business listings",
    "African business listings",
    "Nigeria business directory",
    "small business directory",
    "business products and services",
    "business discovery",
    "business profiles",
    "online business visibility",
    "digital business growth",
    "African entrepreneurship",
    "business advertising",
    "business marketing",
  ],

  authors: [
    {
      name: "IFC Bridge Lab",
      url: parentUrl,
    },
  ],

  creator: "IFC Bridge Lab",

  publisher: "IFC Bridge Lab",


  // ====================================================
  // SEARCH ENGINE CRAWLING INSTRUCTIONS
  // ====================================================

  robots: {

    index: true,

    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview": "large",

      "max-snippet": -1,

      "max-video-preview": -1,
    },

  },


  // ====================================================
  // OPEN GRAPH
  // ====================================================

  openGraph: {

    type: "website",

    locale: "en_NG",

    siteName,

    url: `${siteUrl}/`,

    title:
      "IFC BIZGROWTH | Discover Businesses, Products & Services",

    description:
      "Discover businesses, explore products and services, and connect with businesses through IFC BIZGROWTH, a digital business discovery and growth platform.",

  },


  // ====================================================
  // TWITTER / X METADATA
  // ====================================================

  twitter: {

    card: "summary_large_image",

    site: "@ifcbizgrowth",

    creator: "@ifcbizgrowth",

    title:
      "IFC BIZGROWTH | Discover Businesses, Products & Services",

    description:
      "Discover businesses, explore products and services, and connect with businesses through IFC BIZGROWTH.",

  },


  // ====================================================
  // WEBSITE ICONS
  // ====================================================

  icons: {

    icon: "/favicon.ico",

  },


  // ====================================================
  // ADDITIONAL METADATA
  // ====================================================

  category: "business",

  referrer: "strict-origin-when-cross-origin",

  formatDetection: {

    telephone: true,

    email: true,

    address: true,

  },

};


// ======================================================
// GLOBAL STRUCTURED DATA — SCHEMA.ORG
// ======================================================

const structuredData = {

  "@context": "https://schema.org",

  "@graph": [


    // ==================================================
    // 1. PARENT ORGANIZATION — IFC BRIDGE LAB
    // ==================================================

    {

      "@type": "Organization",

      "@id": `${parentUrl}/#organization`,

      "name": "IFC Bridge Lab",

      "url": `${parentUrl}/`,

      "description":
        "IFC Bridge Lab is a digital technology organization building digital platforms and solutions.",

      "slogan": "Building Digital Bridges.",

      "email": "contactus@ifcbridgelab.com",

      "brand": {

        "@id": `${siteUrl}/#brand`,

      },

    },


    // ==================================================
    // 2. IFC BIZGROWTH ORGANIZATION
    // ==================================================

    {

      "@type": "Organization",

      "@id": `${siteUrl}/#organization`,

      "name": "IFC BIZGROWTH",

      "url": `${siteUrl}/`,

      "description":
        "IFC BIZGROWTH is a digital business discovery and growth platform operated under IFC Bridge Lab. It enables businesses to establish digital profiles, showcase their products and services, improve online visibility, and connect with potential customers.",

      "email": "contactus@ifcbizgrowth.africa",

      "parentOrganization": {

        "@id": `${parentUrl}/#organization`,

      },

      "brand": {

        "@id": `${siteUrl}/#brand`,

      },

      "sameAs": socialProfiles,

      "knowsAbout": [

        "Business Discovery",

        "Business Directories",

        "Business Listings",

        "Business Profiles",

        "Product Discovery",

        "Service Discovery",

        "Business Verification",

        "Digital Advertising",

        "Digital Marketing",

        "Business Growth",

        "Online Business Visibility",

        "African Businesses",

        "Small Business Development",

        "Digital Business Solutions",

        "Entrepreneurship",

      ],

      "contactPoint": {

        "@type": "ContactPoint",

        "contactType": "customer support",

        "email": "contactus@ifcbizgrowth.africa",

        "availableLanguage": [

          "English",

        ],

      },

    },


    // ==================================================
    // 3. IFC BIZGROWTH BRAND IDENTITY
    // ==================================================

    {

      "@type": "Brand",

      "@id": `${siteUrl}/#brand`,

      "name": "IFC BIZGROWTH",

      "alternateName": [

        "IFC BIZGROWTH Business Discovery Platform",

        "IFC BIZGROWTH Business Directory",

      ],

      "url": `${siteUrl}/`,

      "description":
        "IFC BIZGROWTH is a digital platform focused on business discovery, business visibility, product and service discovery, and business growth.",

      "sameAs": socialProfiles,

    },


    // ==================================================
    // 4. OFFICIAL WEBSITE IDENTITY
    // ==================================================

    {

      "@type": "WebSite",

      "@id": `${siteUrl}/#website`,

      "url": `${siteUrl}/`,

      "name": "IFC BIZGROWTH",

      "alternateName": [

        "IFC BIZGROWTH Business Platform",

        "IFC BIZGROWTH Business Directory",

      ],

      "description":
        "Discover businesses, products and services through IFC BIZGROWTH, a digital business discovery and growth platform.",

      "publisher": {

        "@id": `${siteUrl}/#organization`,

      },

      "about": {

        "@id": `${siteUrl}/#organization`,

      },

      "inLanguage": "en-NG",

    },


  ],

};


// ======================================================
// JSON-LD SECURITY SERIALIZATION
// ======================================================

const serializedStructuredData = JSON.stringify(
  structuredData
).replace(/</g, "\\u003c");


// ======================================================
// ROOT LAYOUT
// ======================================================

export default function RootLayout({

  children,

}: Readonly<{

  children: ReactNode;

}>) {

  return (

    <html

      lang="en-NG"

      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}

    >

      <body className="min-h-full flex flex-col">

        <script

          type="application/ld+json"

          dangerouslySetInnerHTML={{

            __html: serializedStructuredData,

          }}

        />

        {children}

      </body>

    </html>

  );

}

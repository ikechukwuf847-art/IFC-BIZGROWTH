import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import BusinessesDirectoryClient from "./BusinessesDirectoryClient";

const SITE_URL = "https://ifcbizgrowth.africa";
const PAGE_SIZE = 24;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Discover Businesses Across Africa",
  description:
    "Explore IFC BIZGROWTH's African business directory. Discover businesses, brands, products and services across Africa. Search by category, country and city, and connect with businesses.",

  alternates: {
    canonical: `${SITE_URL}/businesses`,
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: `${SITE_URL}/businesses`,
    siteName: "IFC BIZGROWTH",
    title: "Discover Businesses Across Africa | IFC BIZGROWTH",
    description:
      "Find and discover African businesses, brands, products and services. Explore businesses by category, country and city.",
  },

  twitter: {
    card: "summary_large_image",
    site: "@ifcbizgrowth",
    title: "Discover Businesses Across Africa | IFC BIZGROWTH",
    description:
      "Explore African businesses, brands, products and services with IFC BIZGROWTH.",
  },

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
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/businesses#webpage`,
  url: `${SITE_URL}/businesses`,
  name: "Discover Businesses Across Africa",
  description:
    "Explore African businesses, brands, products and services through the IFC BIZGROWTH business directory.",
  inLanguage: "en-NG",

  isPartOf: {
    "@id": `${SITE_URL}/#website`,
  },

  about: {
    "@id": `${SITE_URL}/#brand`,
  },

  publisher: {
    "@id": "https://ifcbridgelab.com/#organization",
  },
};

export default async function BusinessesPage() {
  const supabase = await createSupabaseServerClient();

  const [
    categoriesResult,
    locationsResult,
    businessesResult,
  ] = await Promise.all([
    supabase
      .from("business_categories")
      .select(
        "id, name, slug, description, is_active, sort_order"
      )
      .eq("is_active", true)
      .order("sort_order", {
        ascending: true,
        nullsFirst: false,
      })
      .order("name", {
        ascending: true,
      }),

    supabase.rpc(
      "get_public_business_locations"
    ),

    supabase.rpc(
      "get_public_business_directory",
      {
        p_search: null,
        p_country_code: null,
        p_city: null,
        p_category_id: null,
        p_subcategory_id: null,
        p_latitude: null,
        p_longitude: null,
        p_radius_km: null,
        p_featured_only: false,
        p_limit: PAGE_SIZE + 1,
        p_offset: 0,
      }
    ),
  ]);

  if (categoriesResult.error) {
    console.error(
      "Unable to load initial business categories:",
      categoriesResult.error
    );
  }

  if (locationsResult.error) {
    console.error(
      "Unable to load initial business locations:",
      locationsResult.error
    );
  }

  if (businessesResult.error) {
    console.error(
      "Unable to load initial public businesses:",
      businessesResult.error
    );
  }

  const categories =
    categoriesResult.data || [];

  const locations =
    locationsResult.data || [];

  const allBusinesses =
    businessesResult.data || [];

  const businesses =
    allBusinesses.slice(0, PAGE_SIZE);

  const hasMore =
    allBusinesses.length > PAGE_SIZE;

  const initialData = {
    categories,
    locations,
    businesses,
    hasMore,
    loadError: businessesResult.error
      ? "Unable to load businesses. Please try again."
      : "",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            structuredData
          ).replace(/</g, "\\u003c"),
        }}
      />

      <BusinessesDirectoryClient
        initialData={initialData}
      />
    </>
  );
    }

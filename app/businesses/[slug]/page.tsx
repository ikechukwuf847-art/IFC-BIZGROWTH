import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import BusinessProfileClient from "./BusinessProfileClient";

const siteUrl = "https://ifcbizgrowth.africa";
const parentUrl = "https://ifcbridgelab.com";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type Business = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  email: string | null;
  phone: string | null;
  website_url: string | null;
  logo_url: string | null;
  country_code: string | null;
  verification_status: string | null;
  is_featured: boolean | null;
  is_public: boolean;
  status: string;
  updated_at?: string | null;
};

type GenericRow = Record<string, unknown>;

type BusinessLocation = {
  city: string | null;
  state_region: string | null;
  country_id: string | null;
  country_code: string | null;
  address: string | null;
  address_line_1: string | null;
  address_line_2: string | null;
  postal_code: string | null;
  is_primary: boolean | null;
};

type SocialLink = {
  id: string;
  platform: string;
  url: string;
  is_active: boolean;
  is_public: boolean;
};

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
};

type Subcategory = {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
};

type BusinessProfileData = {
  business: Business;
  location: BusinessLocation | null;
  countryName: string | null;
  products: GenericRow[];
  services: GenericRow[];
  socialLinks: SocialLink[];
  categories: Category[];
  subcategories: Subcategory[];
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function cleanDescription(value: unknown): string {
  if (typeof value !== "string") return "";

  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function getLocationText(
  location: BusinessLocation | null,
  countryName: string | null
): string {
  if (!location) return "";

  return [
    location.city,
    location.state_region,
    countryName,
  ]
    .filter(Boolean)
    .join(", ");
}

function getAbsoluteUrl(value: string | null | undefined): string | null {
  if (!value || typeof value !== "string") return null;

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

function getExternalWebsiteUrl(
  value: string | null | undefined
): string | null {
  if (!value || typeof value !== "string") return null;

  const trimmed = value.trim();

  if (!trimmed) return null;

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(candidate);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    if (!url.hostname || !url.hostname.includes(".")) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

function getMetadataDescription(
  business: Business,
  locationText: string
): string {
  const description = cleanDescription(business.description);

  const baseDescription =
    description ||
    `Discover ${business.name} on IFC BIZGROWTH. Explore its business information, products, services and contact details.`;

  const combined = locationText
    ? `${baseDescription} Located in ${locationText}.`
    : baseDescription;

  return combined.length > 160
    ? `${combined.slice(0, 157).trimEnd()}...`
    : combined;
}

function getPublicImageUrl(
  value: string | null | undefined
): string | null {
  if (!value) return null;

  return getAbsoluteUrl(value);
}

function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/* -------------------------------------------------------------------------- */
/* Server-side business data                                                  */
/* -------------------------------------------------------------------------- */

const getBusinessProfile = cache(
  async (slug: string): Promise<BusinessProfileData | null> => {
    const supabase = await createSupabaseServerClient();

    const { data: business, error: businessError } = await supabase
      .from("businesses")
      .select(
        `
          id,
          name,
          slug,
          description,
          email,
          phone,
          website_url,
          logo_url,
          country_code,
          verification_status,
          is_featured,
          is_public,
          status,
          updated_at
        `
      )
      .eq("slug", slug)
      .eq("is_public", true)
      .eq("status", "active")
      .maybeSingle();

    if (businessError || !business) {
      return null;
    }

    const typedBusiness = business as Business;

    /* ---------------------------------------------------------------------- */
    /* Fetch public location                                                  */
    /* ---------------------------------------------------------------------- */

    const { data: locations } = await supabase
      .from("business_locations")
      .select(
        `
          city,
          state_region,
          country_id,
          country_code,
          address,
          address_line_1,
          address_line_2,
          postal_code,
          is_primary
        `
      )
      .eq("business_id", typedBusiness.id)
      .eq("is_public", true)
      .eq("is_active", true)
      .order("is_primary", { ascending: false })
      .limit(1);

    const location = (locations?.[0] ?? null) as BusinessLocation | null;

    /* ---------------------------------------------------------------------- */
    /* Fetch country name                                                     */
    /* ---------------------------------------------------------------------- */

    let countryName: string | null = null;

    if (location?.country_id) {
      const { data: country } = await supabase
        .from("countries")
        .select("name")
        .eq("id", location.country_id)
        .maybeSingle();

      countryName = country?.name ?? null;
    }

    /* ---------------------------------------------------------------------- */
    /* Fetch available products                                               */
    /* ---------------------------------------------------------------------- */

    const { data: products } = await supabase
      .from("business_products")
      .select(
        `
          id,
          business_id,
          name,
          slug,
          description,
          price,
          currency_code,
          image_path,
          is_available,
          is_featured,
          sort_order,
          created_at,
          updated_at
        `
      )
      .eq("business_id", typedBusiness.id)
      .eq("is_available", true)
      .order("sort_order", { ascending: true });

    /* ---------------------------------------------------------------------- */
    /* Fetch available services                                               */
    /* ---------------------------------------------------------------------- */

    const { data: services } = await supabase
      .from("business_services")
      .select(
        `
          id,
          business_id,
          name,
          slug,
          description,
          price,
          currency_code,
          image_path,
          is_available,
          is_featured,
          sort_order,
          created_at,
          updated_at
        `
      )
      .eq("business_id", typedBusiness.id)
      .eq("is_available", true)
      .order("sort_order", { ascending: true });

    /* ---------------------------------------------------------------------- */
    /* Fetch public social links                                              */
    /* ---------------------------------------------------------------------- */

    const { data: socialLinks } = await supabase
      .from("business_social_links")
      .select(
        `
          id,
          platform,
          url,
          is_active,
          is_public
        `
      )
      .eq("business_id", typedBusiness.id)
      .eq("is_active", true)
      .eq("is_public", true);

    /* ---------------------------------------------------------------------- */
    /* Fetch assigned categories                                              */
    /* ---------------------------------------------------------------------- */

    const { data: categoryAssignments } = await supabase
      .from("business_category_assignments")
      .select("category_id")
      .eq("business_id", typedBusiness.id);

    const categoryIds = [
      ...new Set(
        (categoryAssignments ?? [])
          .map((item) => item.category_id)
          .filter((id): id is string => typeof id === "string")
      ),
    ];

    let categories: Category[] = [];

    if (categoryIds.length > 0) {
      const { data: categoryData } = await supabase
        .from("business_categories")
        .select("id, name, slug, description")
        .in("id", categoryIds)
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      categories = (categoryData ?? []) as Category[];
    }

    /* ---------------------------------------------------------------------- */
    /* Fetch assigned subcategories                                           */
    /* ---------------------------------------------------------------------- */

    const { data: subcategoryAssignments } = await supabase
      .from("business_subcategory_assignments")
      .select("subcategory_id")
      .eq("business_id", typedBusiness.id);

    const subcategoryIds = [
      ...new Set(
        (subcategoryAssignments ?? [])
          .map((item) => item.subcategory_id)
          .filter((id): id is string => typeof id === "string")
      ),
    ];

    let subcategories: Subcategory[] = [];

    if (subcategoryIds.length > 0) {
      let subcategoryQuery = supabase
        .from("business_subcategories")
        .select("id, category_id, name, slug, description")
        .in("id", subcategoryIds)
        .eq("is_active", true);

      // Only include subcategories belonging to the business's assigned
      // active categories.
      if (categoryIds.length > 0) {
        subcategoryQuery = subcategoryQuery.in(
          "category_id",
          categories.map((category) => category.id)
        );
      } else {
        subcategoryQuery = subcategoryQuery.in("category_id", []);
      }

      const { data: subcategoryData } = await subcategoryQuery.order(
        "sort_order",
        { ascending: true }
      );

      subcategories = (subcategoryData ?? []) as Subcategory[];
    }

    return {
      business: typedBusiness,
      location,
      countryName,
      products: (products ?? []) as GenericRow[],
      services: (services ?? []) as GenericRow[],
      socialLinks: (socialLinks ?? []) as SocialLink[],
      categories,
      subcategories,
    };
  }
);

/* -------------------------------------------------------------------------- */
/* Metadata                                                                   */
/* -------------------------------------------------------------------------- */

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const profile = await getBusinessProfile(slug);

  if (!profile) {
    return {
      title: "Business Not Found | IFC BIZGROWTH",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { business, location, countryName } = profile;

  const locationText = getLocationText(location, countryName);

  const title = locationText
    ? `${business.name} in ${locationText} | IFC BIZGROWTH`
    : `${business.name} | IFC BIZGROWTH`;

  const description = getMetadataDescription(
    business,
    locationText
  );

  const canonicalUrl = `${siteUrl}/businesses/${encodeURIComponent(
    business.slug
  )}`;

  const logoUrl = getPublicImageUrl(business.logo_url);

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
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

    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "IFC BIZGROWTH",
      title,
      description,
      ...(logoUrl ? { images: [{ url: logoUrl }] } : {}),
    },

    twitter: {
      card: logoUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(logoUrl ? { images: [logoUrl] } : {}),
    },
  };
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export default async function BusinessProfilePage({
  params,
}: PageProps) {
  const { slug } = await params;

  const profile = await getBusinessProfile(slug);

  if (!profile) {
    notFound();
  }

  const {
    business,
    location,
    countryName,
    products,
    services,
    socialLinks,
    categories,
    subcategories,
  } = profile;

  const canonicalUrl = `${siteUrl}/businesses/${encodeURIComponent(
    business.slug
  )}`;

  const locationText = getLocationText(location, countryName);

  const logoUrl = getPublicImageUrl(business.logo_url);

  const websiteUrl = getExternalWebsiteUrl(business.website_url);

  const publicSocialUrls = socialLinks
    .map((item) => getExternalWebsiteUrl(item.url))
    .filter((url): url is string => Boolean(url));

  /* ---------------------------------------------------------------------- */
  /* Structured data                                                         */
  /* ---------------------------------------------------------------------- */

  const postalAddress =
    location && (location.city || location.address || location.address_line_1)
      ? {
          "@type": "PostalAddress",
          ...(location.address_line_1
            ? { streetAddress: location.address_line_1 }
            : location.address
              ? { streetAddress: location.address }
              : {}),
          ...(location.address_line_2
            ? { postOfficeBoxNumber: location.address_line_2 }
            : {}),
          ...(location.city ? { addressLocality: location.city } : {}),
          ...(location.state_region
            ? { addressRegion: location.state_region }
            : {}),
          ...(location.postal_code
            ? { postalCode: location.postal_code }
            : {}),
          ...(countryName ? { addressCountry: countryName } : {}),
        }
      : null;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${canonicalUrl}#business`,
        name: business.name,
        url: canonicalUrl,
        ...(business.description
          ? { description: cleanDescription(business.description) }
          : {}),
        ...(logoUrl
          ? {
              logo: {
                "@type": "ImageObject",
                url: logoUrl,
              },
              image: logoUrl,
            }
          : {}),
        ...(business.email ? { email: business.email } : {}),
        ...(business.phone ? { telephone: business.phone } : {}),
        ...(websiteUrl ? { sameAs: [websiteUrl, ...publicSocialUrls] } : {}),
        ...(!websiteUrl && publicSocialUrls.length > 0
          ? { sameAs: publicSocialUrls }
          : {}),
        ...(postalAddress ? { address: postalAddress } : {}),
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: business.name,
        description: getMetadataDescription(business, locationText),
        isPartOf: {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          name: "IFC BIZGROWTH",
          url: siteUrl,
        },
        about: {
          "@id": `${canonicalUrl}#business`,
        },
        publisher: {
          "@type": "Organization",
          name: "IFC Bridge Lab",
          url: parentUrl,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(structuredData),
        }}
      />

      <BusinessProfileClient
        initialBusiness={business}
        initialLocation={location}
        initialCountryName={countryName}
        initialProducts={products}
        initialServices={services}
        initialSocialLinks={socialLinks}
        initialCategories={categories}
        initialSubcategories={subcategories}
      />
    </>
  );
    }

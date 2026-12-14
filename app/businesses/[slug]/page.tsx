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
/* Schema.org business type mapping                                          */
/* -------------------------------------------------------------------------- */

function normalizeSchemaText(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getBusinessSchemaType(
  categories: Category[],
  subcategories: Subcategory[]
): string {
  /*
   * Specific subcategory matches take priority.
   * The first matching rule is used.
   */

  const schemaRules: Array<{
    pattern: RegExp;
    type: string;
  }> = [
    /* Food and restaurants */

    {
      pattern: /\brestaurant\b|\beatery\b|\bdining\b/,
      type: "Restaurant",
    },
    {
      pattern: /\bbakery\b|\bbakeries\b/,
      type: "Bakery",
    },
    {
      pattern: /\bcafe\b|\bcoffee shop\b|\bcoffee house\b/,
      type: "CafeOrCoffeeShop",
    },
    {
      pattern: /\bbar\b|\bpub\b/,
      type: "BarOrPub",
    },
    {
      pattern: /\bcaterer\b|\bcatering\b|\bfood vendor\b|\bfood service\b/,
      type: "FoodEstablishment",
    },

    /* Fashion and beauty */

    {
      pattern: /\bhair salon\b|\bhairdresser\b|\bbarber shop\b|\bbarbershop\b/,
      type: "HairSalon",
    },
    {
      pattern: /\bbeauty salon\b|\bbeauty spa\b|\bnail salon\b|\bspa\b/,
      type: "BeautySalon",
    },
    {
      pattern: /\bclothing store\b|\bfashion store\b|\bapparel store\b/,
      type: "ClothingStore",
    },
    {
      pattern: /\bjewelry store\b|\bjewellery store\b/,
      type: "JewelryStore",
    },

    /* Furniture and interior */

    {
      pattern: /\bfurniture store\b|\bfurniture showroom\b/,
      type: "FurnitureStore",
    },
    {
      pattern: /\bhome goods store\b|\bhome furnishing store\b/,
      type: "HomeGoodsStore",
    },

    /* Real estate */

    {
      pattern: /\breal estate agent\b|\breal estate agency\b|\bproperty agent\b/,
      type: "RealEstateAgent",
    },

    /* Construction and engineering */

    {
      pattern: /\bgeneral contractor\b|\bbuilding contractor\b|\bconstruction contractor\b/,
      type: "GeneralContractor",
    },

    /* Education */

    {
      pattern: /\buniversity\b|\bcollege\b/,
      type: "CollegeOrUniversity",
    },
    {
      pattern: /\bschool\b|\bacademy\b/,
      type: "School",
    },
    {
      pattern: /\btraining center\b|\btraining centre\b|\btutoring\b|\btutor\b/,
      type: "EducationalOrganization",
    },

    /* Health and wellness */

    {
      pattern: /\bpharmacy\b|\bchemist\b/,
      type: "Pharmacy",
    },
    {
      pattern: /\bdental clinic\b|\bdentist\b/,
      type: "Dentist",
    },
    {
      pattern: /\bhospital\b/,
      type: "Hospital",
    },
    {
      pattern: /\bmedical clinic\b|\bhealth clinic\b/,
      type: "MedicalClinic",
    },
    {
      pattern: /\bfitness center\b|\bfitness centre\b|\bgym\b/,
      type: "HealthClub",
    },

    /* Professional services */

    {
      pattern: /\blaw firm\b|\blawyer\b|\blegal service\b|\bsolicitor\b/,
      type: "LegalService",
    },
    {
      pattern: /\baccounting firm\b|\baccountant\b|\baccounting service\b/,
      type: "AccountingService",
    },

    /* Retail and shopping */

    {
      pattern: /\bsupermarket\b|\bgrocery store\b/,
      type: "GroceryStore",
    },
    {
      pattern: /\bbookstore\b|\bbook shop\b|\bbook store\b/,
      type: "BookStore",
    },
    {
      pattern: /\belectronics store\b|\belectronic shop\b/,
      type: "ElectronicsStore",
    },
    {
      pattern: /\bhardware store\b|\bbuilding materials store\b/,
      type: "HardwareStore",
    },

    /* Automotive */

    {
      pattern: /\bcar dealership\b|\bauto dealer\b|\bvehicle dealer\b/,
      type: "AutoDealer",
    },
    {
      pattern: /\bauto repair\b|\bcar repair\b|\bmechanic\b|\bvehicle repair\b/,
      type: "AutoRepair",
    },
    {
      pattern: /\bauto parts\b|\bcar parts\b/,
      type: "AutoPartsStore",
    },

    /* Finance */

    {
      pattern: /\bbank\b|\bcredit union\b/,
      type: "BankOrCreditUnion",
    },

    /* Hospitality and travel */

    {
      pattern: /\bhotel\b|\bhotels\b/,
      type: "Hotel",
    },
    {
      pattern: /\btravel agency\b|\btour operator\b/,
      type: "TravelAgency",
    },

    /* Events and recreation */

    {
      pattern: /\bevent venue\b|\bconference venue\b|\bbanquet hall\b/,
      type: "EventVenue",
    },

    /* Logistics and transportation */

    {
      pattern: /\btaxi service\b|\btaxi company\b/,
      type: "TaxiService",
    },
    {
      pattern: /\bmoving company\b|\brelocation service\b/,
      type: "MovingCompany",
    },

    /* Home and building */

    {
      pattern: /\bhome improvement\b|\bhome renovation\b/,
      type: "HomeAndConstructionBusiness",
    },
  ];

  /*
   * Match against actual assigned subcategory names and slugs.
   */

  const subcategoryTexts = subcategories.map((subcategory) =>
    normalizeSchemaText(
      `${subcategory.name} ${subcategory.slug} ${subcategory.description ?? ""}`
    )
  );

  for (const rule of schemaRules) {
    if (subcategoryTexts.some((text) => rule.pattern.test(text))) {
      return rule.type;
    }
  }

  /*
   * Conservative category-level fallbacks.
   * These are used only when no specific subcategory matched.
   */

  const categorySlugs = categories.map((category) =>
    normalizeSchemaText(category.slug)
  );

  if (categorySlugs.includes("food restaurants")) {
    return "FoodEstablishment";
  }

  if (categorySlugs.includes("education")) {
    return "EducationalOrganization";
  }

  if (categorySlugs.includes("retail shopping")) {
    return "Store";
  }

  if (categorySlugs.includes("automotive")) {
    return "AutomotiveBusiness";
  }

  if (categorySlugs.includes("finance business")) {
    return "FinancialService";
  }

  /*
   * Do not guess a specific type for ambiguous categories.
   */

  return "Organization";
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
      title: "Business Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { business, location, countryName } = profile;

  const locationText = getLocationText(location, countryName);

  const title = locationText
    ? `${business.name} in ${locationText}`
    : business.name;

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

  const schemaType = getBusinessSchemaType(
    categories,
    subcategories
  );

  const addressLines = [
    location?.address_line_1,
    location?.address_line_2,
  ]
    .filter(Boolean)
    .join(", ");

  const streetAddress =
    addressLines || location?.address || null;

  const postalAddress =
    location &&
    (
      streetAddress ||
      location.city ||
      location.state_region ||
      location.postal_code
    )
      ? {
          "@type": "PostalAddress",
          ...(streetAddress ? { streetAddress } : {}),
          ...(location.city
            ? { addressLocality: location.city }
            : {}),
          ...(location.state_region
            ? { addressRegion: location.state_region }
            : {}),
          ...(location.postal_code
            ? { postalCode: location.postal_code }
            : {}),
          ...(countryName
            ? { addressCountry: countryName }
            : location.country_code
              ? { addressCountry: location.country_code }
              : {}),
        }
      : null;

  const sameAsUrls = [
    websiteUrl,
    ...publicSocialUrls,
  ].filter((url): url is string => Boolean(url));

  const structuredData = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": schemaType,
        "@id": `${canonicalUrl}#business`,

        name: business.name,

        url: canonicalUrl,

        ...(business.description
          ? {
              description: cleanDescription(
                business.description
              ),
            }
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

        ...(business.email
          ? { email: business.email }
          : {}),

        ...(business.phone
          ? { telephone: business.phone }
          : {}),

        ...(sameAsUrls.length > 0
          ? { sameAs: [...new Set(sameAsUrls)] }
          : {}),

        ...(postalAddress
          ? { address: postalAddress }
          : {}),
      },

      {
        "@type": "WebPage",

        "@id": `${canonicalUrl}#webpage`,

        url: canonicalUrl,

        name: business.name,

        description: getMetadataDescription(
          business,
          locationText
        ),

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
          "@id": `${parentUrl}/#organization`,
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

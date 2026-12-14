import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import DiscoverPageClient from "./DiscoverPageClient";

const SITE_URL = "https://ifcbizgrowth.africa";

const FEATURED_PLACEMENT_ID =
  "2aee1c00-0701-47a6-bb9e-45803a91011c";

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

export const dynamic = "force-dynamic";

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

export default async function DiscoverPage() {
  const supabase = await createSupabaseServerClient();

  const directoryParams = {
    p_search: null,
    p_country_code: null,
    p_city: null,
    p_category_id: null,
    p_subcategory_id: null,
    p_latitude: null,
    p_longitude: null,
    p_radius_km: null,
    p_featured_only: false,
    p_limit: 100,
    p_offset: 0,
  };

  const [
    categoriesResult,
    locationsResult,
    businessesResult,
    featuredResult,
    advertisementsResult,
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

    supabase.rpc("get_public_business_locations"),

    supabase.rpc(
      "get_public_business_directory",
      directoryParams
    ),

    supabase.rpc(
      "get_public_business_directory",
      {
        ...directoryParams,
        p_featured_only: true,
        p_limit: 8,
      }
    ),

    supabase
      .from("advertisements")
      .select(`
        id,
        title,
        description,
        destination_url,
        campaign_id,
        ad_campaigns!inner (
          business_id,
          status,
          starts_at,
          ends_at
        )
      `)
      .eq("placement_id", FEATURED_PLACEMENT_ID)
      .eq("status", "active")
      .eq("ad_campaigns.status", "active"),
  ]);

  if (businessesResult.error) {
    console.error(
      "Unable to load initial public businesses:",
      businessesResult.error
    );
  }

  if (featuredResult.error) {
    console.error(
      "Unable to load initial featured businesses:",
      featuredResult.error
    );
  }

  if (categoriesResult.error) {
    console.error(
      "Unable to load business categories:",
      categoriesResult.error
    );
  }

  if (locationsResult.error) {
    console.error(
      "Unable to load business locations:",
      locationsResult.error
    );
  }

  if (advertisementsResult.error) {
    console.error(
      "Unable to load featured advertisements:",
      advertisementsResult.error
    );
  }

  const categories = categoriesResult.data || [];
  const locations = locationsResult.data || [];
  const businesses = businessesResult.data || [];
  const regularFeatured = featuredResult.data || [];

  /*
   * Only include advertisements whose campaigns
   * are currently active.
   */
  const now = Date.now();

  const eligibleAdvertisements = (
    advertisementsResult.data || []
  )
    .map((row: any) => {
      const campaign = Array.isArray(row.ad_campaigns)
        ? row.ad_campaigns[0]
        : row.ad_campaigns;

      if (!campaign?.business_id) {
        return null;
      }

      return {
        id: row.id,
        title: row.title ?? null,
        description: row.description ?? null,
        destination_url: row.destination_url ?? null,
        campaign_id: row.campaign_id,
        business_id: campaign.business_id,
        campaign_status: campaign.status,
        starts_at: campaign.starts_at ?? null,
        ends_at: campaign.ends_at ?? null,
      };
    })
    .filter(
      (
        advertisement
      ): advertisement is NonNullable<typeof advertisement> =>
        advertisement !== null
    )
    .filter((advertisement) => {
      if (
        advertisement.starts_at &&
        new Date(advertisement.starts_at).getTime() > now
      ) {
        return false;
      }

      if (
        advertisement.ends_at &&
        new Date(advertisement.ends_at).getTime() < now
      ) {
        return false;
      }

      return true;
    });

  /*
   * Match advertisements to businesses returned by
   * the existing public directory RPC.
   */
  const directoryById = new Map<string, any>();

  for (const business of regularFeatured) {
    directoryById.set(
      business.business_id,
      business
    );
  }

  for (const business of businesses) {
    directoryById.set(
      business.business_id,
      business
    );
  }

  /*
   * flatMap ensures that null values are excluded
   * and TypeScript infers a non-null result.
   */
  const featuredAdvertisements = eligibleAdvertisements.flatMap(
    (advertisement) => {
      const business = directoryById.get(
        advertisement.business_id
      );

      if (!business) {
        return [];
      }

      return [
        {
          advertisement,
          business,
        },
      ];
    }
  );

  const advertisedBusinessIds = new Set(
    featuredAdvertisements.map(
      (item) => item.business.business_id
    )
  );

  const featuredBusinesses = [
    ...featuredAdvertisements.map(
      (item) => item.business
    ),
    ...regularFeatured.filter(
      (business: any) =>
        !advertisedBusinessIds.has(
          business.business_id
        )
    ),
  ];

  /*
   * Fetch media for businesses displayed on the
   * initial page.
   */
  const businessIds = Array.from(
    new Set<string>([
      ...businesses.map(
        (business: any) => business.business_id
      ),
      ...featuredBusinesses.map(
        (business: any) => business.business_id
      ),
    ])
  );

  let media: any[] = [];

  if (businessIds.length > 0) {
    const {
      data: mediaData,
      error: mediaError,
    } = await supabase
      .from("business_media")
      .select(
        "id, business_id, storage_path, media_type, title, description, sort_order, is_featured, is_active"
      )
      .in("business_id", businessIds)
      .eq("is_active", true)
      .order("sort_order", {
        ascending: true,
        nullsFirst: false,
      });

    if (mediaError) {
      console.error(
        "Unable to load initial business media:",
        mediaError
      );
    } else {
      media = mediaData || [];
    }
  }

  const initialData = {
    categories,
    locations,
    businesses,
    featuredBusinesses,
    featuredAdvertisements,
    media,
  };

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

      <DiscoverPageClient initialData={initialData} />
    </>
  );
    }

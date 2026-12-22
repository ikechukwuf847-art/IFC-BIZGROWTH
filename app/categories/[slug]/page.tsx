import type { Metadata } from "next";
import { cache, Suspense } from "react";
import { notFound } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import CategoryDirectoryClient from "./CategoryDirectoryClient";

const SITE_URL = "https://ifcbizgrowth.africa";
const PAGE_SIZE = 24;

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
};

type Subcategory = {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  sort_order: number;
};

type Business = {
  business_id: string;
  business_name: string;
  business_slug: string;
  description: string | null;
  logo_url: string | null;
  website_url: string | null;
  email: string | null;
  phone: string | null;
  country_code: string | null;
  city: string | null;
  state_region: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  category_id: string | null;
  category_name: string | null;
  category_slug: string | null;
  subcategory_id: string | null;
  subcategory_name: string | null;
  subcategory_slug: string | null;
  average_rating: number | null;
  review_count: number | null;
  is_featured: boolean;
  verification_status: string | null;
  distance_km: number | null;
};

const getCategory = cache(
  async (slug: string): Promise<Category | null> => {
    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
      .from("business_categories")
      .select("id, name, slug, description, is_active")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error) {
      throw new Error(
        `Unable to retrieve category: ${error.message}`
      );
    }

    return data as Category | null;
  }
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);

  if (!category) {
    return {
      title: "Category Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl =
    `${SITE_URL}/categories/${encodeURIComponent(category.slug)}`;

  const description =
    category.description?.trim() ||
    `Discover businesses, products and services in the ${category.name} category across Africa. Explore relevant businesses on IFC BIZGROWTH.`;

  const title = `${category.name} Businesses Across Africa`;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type: "website",
      locale: "en_NG",
      url: canonicalUrl,
      siteName: "IFC BIZGROWTH",
      title: `${title} | IFC BIZGROWTH`,
      description,
    },

    twitter: {
      card: "summary",
      site: "@ifcbizgrowth",
      title: `${title} | IFC BIZGROWTH`,
      description,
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
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ subcategory?: string | string[] }>;
}) {
  const [{ slug }, query] = await Promise.all([
    params,
    searchParams,
  ]);

  const category = await getCategory(slug);

  if (!category) {
    notFound();
  }

  const canonicalUrl =
    `${SITE_URL}/categories/${encodeURIComponent(category.slug)}`;

  const description =
    category.description?.trim() ||
    `Discover businesses, products and services in the ${category.name} category across Africa.`;

  const supabase = await createSupabaseServerClient();

  const selectedSubcategorySlug = Array.isArray(query.subcategory)
    ? query.subcategory[0]
    : query.subcategory ?? null;

  /*
   * Fetch subcategories on the server.
   */
  const { data: subcategoryData, error: subcategoryError } =
    await supabase
      .from("business_subcategories")
      .select(
        "id,category_id,name,slug,description,is_active,sort_order"
      )
      .eq("category_id", category.id)
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true });

  const subcategories: Subcategory[] =
    (subcategoryData ?? []) as Subcategory[];

  const selectedSubcategory = selectedSubcategorySlug
    ? subcategories.find(
        (item) => item.slug === selectedSubcategorySlug
      ) ?? null
    : null;

  const invalidSubcategory =
    Boolean(selectedSubcategorySlug) &&
    !selectedSubcategory;

  let initialBusinesses: Business[] = [];
  let initialHasMore = false;
  let initialError: string | null = null;

  if (subcategoryError) {
    console.error(
      "Category subcategory loading error:",
      subcategoryError
    );

    initialError = "Unable to load category information.";
  } else if (invalidSubcategory) {
    initialError = null;
  } else {
    /*
     * Fetch the first business page on the server.
     * The existing RPC and its parameters are preserved.
     */
    const { data, error: businessError } =
      await supabase.rpc(
        "get_public_business_directory",
        {
          p_search: null,
          p_country_code: null,
          p_city: null,
          p_category_id: category.id,
          p_subcategory_id: selectedSubcategory?.id ?? null,
          p_latitude: null,
          p_longitude: null,
          p_radius_km: null,
          p_featured_only: false,
          p_limit: PAGE_SIZE + 1,
          p_offset: 0,
        }
      );

    if (businessError) {
      console.error(
        "Category business loading error:",
        businessError
      );

      initialError =
        "Unable to load businesses in this category.";
    } else {
      const rows = (data ?? []) as Business[];

      initialHasMore = rows.length > PAGE_SIZE;

      const visibleRows = rows.slice(0, PAGE_SIZE);

      initialBusinesses = Array.from(
        new Map(
          visibleRows.map((business) => [
            business.business_id,
            business,
          ])
        ).values()
      );
    }
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: `${category.name} Businesses Across Africa`,
    description,
    inLanguage: "en-NG",

    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },

    about: {
      "@type": "DefinedTerm",
      "@id": `${canonicalUrl}#category`,
      name: category.name,
      description,
      url: canonicalUrl,
    },

    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/discover`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Categories",
          item: `${SITE_URL}/categories`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: category.name,
          item: canonicalUrl,
        },
      ],
    },

    publisher: {
      "@id": "https://ifcbridgelab.com/#organization",
    },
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

      <Suspense
        fallback={
          <main className="category-page">
            <div className="category-loading">
              <div className="loading-spinner" />
              <p>Loading category...</p>
            </div>
          </main>
        }
      >
        <CategoryDirectoryClient
          initialCategory={category}
          initialSubcategories={subcategories}
          initialBusinesses={initialBusinesses}
          initialHasMore={initialHasMore}
          initialError={initialError}
        />
      </Suspense>
    </>
  );
}

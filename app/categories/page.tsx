import type { Metadata } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import CategoriesDirectoryClient from "./CategoriesDirectoryClient";

const SITE_URL = "https://ifcbizgrowth.africa";

export const metadata: Metadata = {
title: "Explore Business Categories Across Africa",
description:
"Explore business categories on IFC BIZGROWTH. Discover African businesses, products and services across different industries, and find businesses by category.",

alternates: {
canonical: "${SITE_URL}/categories",
},

openGraph: {
type: "website",
locale: "en_NG",
url: "${SITE_URL}/categories",
siteName: "IFC BIZGROWTH",
title: "Explore Business Categories Across Africa | IFC BIZGROWTH",
description:
"Browse business categories and discover African businesses, products and services across different industries.",
},

twitter: {
card: "summary_large_image",
site: "@ifcbizgrowth",
title: "Explore Business Categories Across Africa | IFC BIZGROWTH",
description:
"Discover businesses, products and services across African industries with IFC BIZGROWTH.",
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

type Category = {
id: string;
name: string;
slug: string;
description: string | null;
is_active: boolean;
sort_order: number;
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

export default async function CategoriesPage() {
const supabase = await createSupabaseServerClient();

const [categoriesResult, subcategoriesResult] = await Promise.all([
supabase
.from("business_categories")
.select("id,name,slug,description,is_active,sort_order")
.eq("is_active", true)
.order("sort_order", { ascending: true })
.order("name", { ascending: true }),

supabase
  .from("business_subcategories")
  .select(
    "id,category_id,name,slug,description,is_active,sort_order"
  )
  .eq("is_active", true)
  .order("sort_order", { ascending: true })
  .order("name", { ascending: true }),

]);

const categoriesError = categoriesResult.error;
const subcategoriesError = subcategoriesResult.error;

const categories: Category[] = categoriesResult.data ?? [];
const subcategories: Subcategory[] =
subcategoriesResult.data ?? [];

const structuredData = {
"@context": "https://schema.org",
"@type": "CollectionPage",
"@id": "${SITE_URL}/categories#webpage",
url: "${SITE_URL}/categories",
name: "Explore Business Categories Across Africa",
description:
"Browse business categories and discover African businesses, products and services across different industries.",
inLanguage: "en-NG",

isPartOf: {
  "@id": `${SITE_URL}/#website`,
},

about: {
  "@id": `${SITE_URL}/#brand`,
},

mainEntity: {
  "@type": "ItemList",
  itemListOrder: "https://schema.org/ItemListOrderAscending",
  numberOfItems: categories.length,
  itemListElement: categories.map((category, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: category.name,
    url: `${SITE_URL}/categories/${encodeURIComponent(category.slug)}`,
  })),
},

publisher: {
  "@id": "https://ifcbridgelab.com/#organization",
},

};

const loadingError = categoriesError || subcategoriesError;

return (
<>
<script
type="application/ld+json"
dangerouslySetInnerHTML={{
__html: JSON.stringify(structuredData).replace(
/</g,
"\u003c"
),
}}
/>

  <CategoriesDirectoryClient
    initialCategories={categories}
    initialSubcategories={subcategories}
    initialError={
      loadingError
        ? "Unable to load categories. Please try again later."
        : null
    }
  />
</>

);
}

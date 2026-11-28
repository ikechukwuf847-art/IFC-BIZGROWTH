const BASE_URL = "https://ifcbizgrowth.africa";

const PARENT_URL = "https://ifcbridgelab.com";

export const socialProfiles = [
  "https://www.facebook.com/ifcbizgrowth",
  "https://www.instagram.com/ifcbizgrowth",
  "https://www.tiktok.com/@ifcbizgrowth",
  "https://x.com/ifcbizgrowth",
  "https://www.youtube.com/@ifcbizgrowth",
];

export const ifcBizgrowthSchema = {
  "@context": "https://schema.org",

  "@graph": [

    // ==========================================
    // PARENT ORGANIZATION
    // ==========================================

    {
      "@type": "Organization",

      "@id": `${PARENT_URL}/#organization`,

      "name": "IFC Bridge Lab",

      "url": `${PARENT_URL}/`,

      "description":
        "IFC Bridge Lab is a digital technology organization building digital platforms and solutions.",

      "slogan": "Building Digital Bridges.",

      "email": "contactus@ifcbridgelab.com",

      "brand": {
        "@id": `${BASE_URL}/#organization`
      }
    },

    // ==========================================
    // IFC BIZGROWTH ORGANIZATION
    // ==========================================

    {
      "@type": "Organization",

      "@id": `${BASE_URL}/#organization`,

      "name": "IFC BIZGROWTH",

      "url": `${BASE_URL}/`,

      "description":
        "IFC BIZGROWTH is a digital business discovery and growth platform operated under IFC Bridge Lab. It enables businesses to establish digital profiles, showcase their products and services, improve online visibility, and connect with potential customers.",

      "email": "contactus@ifcbizgrowth.africa",

      "parentOrganization": {
        "@id": `${PARENT_URL}/#organization`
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
        "Digital Business Solutions"
      ],

      "contactPoint": {
        "@type": "ContactPoint",

        "contactType": "customer support",

        "email": "contactus@ifcbizgrowth.africa",

        "availableLanguage": [
          "English"
        ],

        "url": `${BASE_URL}/contact`
      }
    },

    // ==========================================
    // WEBSITE IDENTITY
    // ==========================================

    {
      "@type": "WebSite",

      "@id": `${BASE_URL}/#website`,

      "url": `${BASE_URL}/`,

      "name": "IFC BIZGROWTH",

      "alternateName": [
        "IFC BIZGROWTH Business Platform",
        "IFC BIZGROWTH Business Directory"
      ],

      "description":
        "Discover businesses, products and services through IFC BIZGROWTH, a digital business discovery and growth platform.",

      "publisher": {
        "@id": `${BASE_URL}/#organization`
      },

      "inLanguage": "en-NG"
    },

    // ==========================================
    // HOMEPAGE IDENTITY
    // ==========================================

    {
      "@type": "WebPage",

      "@id": `${BASE_URL}/#webpage`,

      "url": `${BASE_URL}/`,

      "name": "IFC BIZGROWTH | Discover Businesses, Products and Services",

      "description":
        "Explore businesses, discover products and services, and connect with businesses through IFC BIZGROWTH.",

      "isPartOf": {
        "@id": `${BASE_URL}/#website`
      },

      "about": {
        "@id": `${BASE_URL}/#organization`
      },

      "mainEntity": {
        "@id": `${BASE_URL}/#organization`
      },

      "inLanguage": "en-NG"
    }

  ]
};

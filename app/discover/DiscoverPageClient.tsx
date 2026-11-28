"use client";

import {
  FormEvent,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import "./discover.css";

const supabase = createSupabaseBrowserClient();

/*
 * Existing Supabase placement:
 * ad_placements.name = "Featured Businesses"
 */
const FEATURED_PLACEMENT_ID =
  "2aee1c00-0701-47a6-bb9e-45803a91011c";

const FEATURED_PLACEMENT_NAME = "Featured Businesses";

type DirectoryBusiness = {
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

type BusinessMedia = {
  id: string;
  business_id: string;
  storage_path: string;
  media_type: string | null;
  title: string | null;
  description: string | null;
  sort_order: number | null;
  is_featured: boolean | null;
  is_active: boolean | null;
};

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  is_active: boolean;
  sort_order: number | null;
};

type BusinessLocation = {
  country_code: string;
  city: string | null;
  state_region: string | null;
  business_count: number;
};

type Advertisement = {
  id: string;
  title: string | null;
  description: string | null;
  destination_url: string | null;
  campaign_id: string;
  business_id: string;
  campaign_status: string;
  starts_at: string | null;
  ends_at: string | null;
};

type FeaturedAdvertisement = {
  advertisement: Advertisement;
  business: DirectoryBusiness;
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

function isDirectUrl(value: string | null) {
  if (!value) return false;

  return (
    value.startsWith("http://") ||
    value.startsWith("https://")
  );
}

/*
 * Returns a business logo URL.
 */
function getLogoUrl(path: string | null) {
  if (!path) return null;

  if (isDirectUrl(path)) {
    return path;
  }

  return `https://iluczxsqdpohzgbknldh.supabase.co/storage/v1/object/public/business-logos/${path}`;
}

const BusinessLogo = memo(function BusinessLogo({
  business,
  logoUrl,
}: {
  business: DirectoryBusiness;
  logoUrl?: string | null;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [logoUrl]);

  if (!logoUrl || failed) {
    return (
      <div className="business-logo-fallback">
        {getInitials(business.business_name)}
      </div>
    );
  }

  return (
    <img
      src={logoUrl}
      alt={`${business.business_name} logo`}
      className="business-logo"
      onError={() => setFailed(true)}
    />
  );
});

function BusinessCard({
  business,
  media,
  advertisement,
  onAdvertisementClick,
}: {
  business: DirectoryBusiness;
  media?: BusinessMedia;
  advertisement?: Advertisement;
  onAdvertisementClick?: (
    advertisement: Advertisement
  ) => void;
}) {
  const coverUrl = media?.storage_path
    ? isDirectUrl(media.storage_path)
      ? media.storage_path
      : null
    : null;

  const logoUrl = getLogoUrl(business.logo_url);

  const destination =
    advertisement?.destination_url?.trim() ||
    `/businesses/${business.business_slug}`;

  const externalDestination =
    Boolean(advertisement?.destination_url) &&
    isDirectUrl(destination);

  return (
    <Link
      href={destination}
      className="business-card"
      onClick={() => {
        if (advertisement) {
          void onAdvertisementClick?.(advertisement);
        }
      }}
      target={
        externalDestination ? "_blank" : undefined
      }
      rel={
        externalDestination
          ? "noopener noreferrer"
          : undefined
      }
    >
      <div className="business-card-cover">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt=""
            className="business-cover-image"
          />
        ) : (
          <div className="business-cover-placeholder">
            <BusinessLogo
              business={business}
              logoUrl={logoUrl}
            />
          </div>
        )}

        {advertisement ? (
          <span className="featured-label">
            Sponsored
          </span>
        ) : (
          business.is_featured && (
            <span className="featured-label">
              Featured
            </span>
          )
        )}

        <div className="business-card-logo">
          <BusinessLogo
            business={business}
            logoUrl={logoUrl}
          />
        </div>
      </div>

      <div className="business-card-content">
        <div className="business-title-row">
          <h3>{business.business_name}</h3>

          {business.verification_status ===
            "approved" && (
            <span
              className="verification-badge"
              title="Verified business"
              aria-label="Verified business"
            >
              ✓
            </span>
          )}
        </div>

        {business.category_name && (
          <p className="business-category">
            {business.category_name}
          </p>
        )}

        <div className="business-location">
          <span>📍</span>

          <span>
            {[
              business.city,
              business.state_region,
              business.country_code,
            ]
              .filter(Boolean)
              .join(", ")}
          </span>
        </div>

        <div className="business-rating-row">
          <span>⭐</span>

          <span>
            {business.average_rating !== null
              ? Number(
                  business.average_rating
                ).toFixed(1)
              : "New"}
          </span>

          {business.review_count &&
          Number(business.review_count) > 0 ? (
            <span className="review-count">
              ({business.review_count})
            </span>
          ) : null}

          {business.distance_km !== null && (
            <span className="distance">
              •{" "}
              {Number(
                business.distance_km
              ).toFixed(1)}{" "}
              km
            </span>
          )}
        </div>

        {advertisement?.description ? (
          <p className="business-description">
            {advertisement.description}
          </p>
        ) : (
          business.description && (
            <p className="business-description">
              {business.description}
            </p>
          )
        )}

        <span className="view-business">
          {advertisement
            ? "Discover business →"
            : "View business →"}
        </span>
      </div>
    </Link>
  );
}

function BusinessCardSkeleton() {
  return (
    <div className="business-card skeleton-card">
      <div className="skeleton-cover" />

      <div className="skeleton-card-content">
        <div className="skeleton-line skeleton-title" />
        <div className="skeleton-line skeleton-small" />
        <div className="skeleton-line skeleton-medium" />
        <div className="skeleton-line skeleton-long" />
      </div>
    </div>
  );
}

export default function DiscoverPage() {
  const [businesses, setBusinesses] = useState<
    DirectoryBusiness[]
  >([]);

  const [featuredBusinesses, setFeaturedBusinesses] =
    useState<DirectoryBusiness[]>([]);

  const [featuredAdvertisements, setFeaturedAdvertisements] =
    useState<FeaturedAdvertisement[]>([]);

  const [categories, setCategories] = useState<Category[]>(
    []
  );

  const [locations, setLocations] = useState<
    BusinessLocation[]
  >([]);

  const [media, setMedia] = useState<BusinessMedia[]>([]);

  const [search, setSearch] = useState("");

  const [submittedSearch, setSubmittedSearch] =
    useState("");

  const [selectedLocation, setSelectedLocation] =
    useState("");

  const [locationMode, setLocationMode] = useState<
    "backend" | "nearby"
  >("backend");

  const [loading, setLoading] = useState(true);

  const [featuredLoading, setFeaturedLoading] =
    useState(true);

  const [locationLoading, setLocationLoading] =
    useState(false);

  const [error, setError] = useState("");

  const [userCoordinates, setUserCoordinates] =
    useState<{
      latitude: number;
      longitude: number;
    } | null>(null);

  /*
   * Prevent repeated impression events for the same
   * advertisement during this page visit.
   */
  const recordedImpressions = useRef<Set<string>>(
    new Set()
  );

  const loadCategories = useCallback(async () => {
    const { data, error: categoriesError } =
      await supabase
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
        });

    if (categoriesError) {
      console.error(
        "Unable to load categories:",
        categoriesError
      );

      return;
    }

    setCategories((data || []) as Category[]);
  }, []);

  const loadLocations = useCallback(async () => {
    const { data, error: locationsError } =
      await supabase.rpc(
        "get_public_business_locations"
      );

    if (locationsError) {
      console.error(
        "Unable to load locations:",
        locationsError
      );

      return;
    }

    setLocations(
      (data || []) as BusinessLocation[]
    );
  }, []);

  /*
   * Unified business search.
   *
   * Search matching is handled by:
   * get_public_business_directory
   *
   * The updated database function searches:
   * - Business names
   * - Business descriptions
   * - Available products
   * - Available services
   * - Active promotions
   * - Cities and states
   * - Categories and subcategories
   *
   * Do not apply a second frontend filter here.
   */
  const loadBusinesses = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const locationParts =
        locationMode === "backend" && selectedLocation
          ? selectedLocation.split("|")
          : null;

      const isNearby =
        locationMode === "nearby" &&
        userCoordinates !== null;

      const params = {
        p_search: submittedSearch.trim() || null,

        p_country_code: locationParts?.[0] || null,

        p_city: locationParts?.[1] || null,

        p_category_id: null,

        p_subcategory_id: null,

        p_latitude: isNearby
          ? userCoordinates.latitude
          : null,

        p_longitude: isNearby
          ? userCoordinates.longitude
          : null,

        p_radius_km: isNearby ? 25 : null,

        p_featured_only: false,

        p_limit: 100,

        p_offset: 0,
      };

      const {
        data: directoryData,
        error: directoryError,
      } = await supabase.rpc(
        "get_public_business_directory",
        params
      );

      if (directoryError) {
        throw directoryError;
      }

      setBusinesses(
        (directoryData || []) as DirectoryBusiness[]
      );
    } catch (err) {
      console.error(
        "Unable to search businesses:",
        err
      );

      setError(
        "Unable to load businesses. Please try again."
      );

      setBusinesses([]);
    } finally {
      setLoading(false);
    }
  }, [
    submittedSearch,
    selectedLocation,
    locationMode,
    userCoordinates,
  ]);

  /*
   * Load regular featured businesses and paid
   * advertisements into the SAME Featured Businesses
   * section.
   *
   * Relationship:
   * advertisements.campaign_id
   *   -> ad_campaigns.id
   *
   * ad_campaigns.business_id
   *   -> businesses.id
   *
   * No additional database tables are created.
   */
  const loadFeaturedBusinesses = useCallback(
    async () => {
      setFeaturedLoading(true);

      try {
        const locationParts =
          locationMode === "backend" &&
          selectedLocation
            ? selectedLocation.split("|")
            : null;

        const selectedCountry =
          locationParts?.[0] || null;

        const selectedCity =
          locationParts?.[1] || null;

        const isNearby =
          locationMode === "nearby" &&
          userCoordinates !== null;

        const directoryParams = {
          p_search: null,

          p_country_code: selectedCountry,

          p_city: selectedCity,

          p_category_id: null,

          p_subcategory_id: null,

          p_latitude: isNearby
            ? userCoordinates.latitude
            : null,

          p_longitude: isNearby
            ? userCoordinates.longitude
            : null,

          p_radius_km: isNearby ? 25 : null,

          p_featured_only: false,

          p_limit: 100,

          p_offset: 0,
        };

        /*
         * Load ordinary featured businesses.
         */
        const {
          data: regularFeaturedData,
          error: regularFeaturedError,
        } = await supabase.rpc(
          "get_public_business_directory",
          {
            ...directoryParams,
            p_featured_only: true,
            p_limit: 8,
          }
        );

        if (regularFeaturedError) {
          console.error(
            "Unable to load featured businesses:",
            regularFeaturedError
          );
        }

        const regularFeatured =
          (regularFeaturedData ||
            []) as DirectoryBusiness[];

        /*
         * Load active advertisements assigned to
         * the existing Featured Businesses placement.
         */
        const {
          data: advertisementRows,
          error: advertisementsError,
        } = await supabase
          .from("advertisements")
          .select(
            `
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
          `
          )
          .eq(
            "placement_id",
            FEATURED_PLACEMENT_ID
          )
          .eq("status", "active")
          .eq("ad_campaigns.status", "active");

        if (advertisementsError) {
          console.error(
            "Unable to load featured advertisements:",
            advertisementsError
          );
        }

        /*
         * Convert the Supabase joined rows into
         * a predictable structure.
         */
        const now = Date.now();

        const eligibleAdvertisements: Advertisement[] =
          (advertisementRows || [])
            .map((row: any) => {
              const campaign = Array.isArray(
                row.ad_campaigns
              )
                ? row.ad_campaigns[0]
                : row.ad_campaigns;

              if (!campaign?.business_id) {
                return null;
              }

              return {
                id: row.id,
                title: row.title ?? null,
                description: row.description ?? null,
                destination_url:
                  row.destination_url ?? null,
                campaign_id: row.campaign_id,
                business_id: campaign.business_id,
                campaign_status: campaign.status,
                starts_at: campaign.starts_at ?? null,
                ends_at: campaign.ends_at ?? null,
              } satisfies Advertisement;
            })
            .filter(
              (
                advertisement
              ): advertisement is Advertisement =>
                advertisement !== null
            )
            .filter((advertisement) => {
              if (
                advertisement.starts_at &&
                new Date(
                  advertisement.starts_at
                ).getTime() > now
              ) {
                return false;
              }

              if (
                advertisement.ends_at &&
                new Date(
                  advertisement.ends_at
                ).getTime() < now
              ) {
                return false;
              }

              return true;
            });

        /*
         * Retrieve public directory records so we can
         * match each campaign to its business.
         */
        let directoryForAds: DirectoryBusiness[] =
          [];

        if (eligibleAdvertisements.length > 0) {
          const {
            data: directoryData,
            error: directoryError,
          } = await supabase.rpc(
            "get_public_business_directory",
            directoryParams
          );

          if (directoryError) {
            console.error(
              "Unable to match advertisements to businesses:",
              directoryError
            );
          } else {
            directoryForAds =
              (directoryData ||
                []) as DirectoryBusiness[];
          }
        }

        const directoryById = new Map<
          string,
          DirectoryBusiness
        >();

        /*
         * Add ordinary featured businesses as a fallback
         * for matching campaigns.
         */
        for (const business of regularFeatured) {
          directoryById.set(
            business.business_id,
            business
          );
        }

        for (const business of directoryForAds) {
          directoryById.set(
            business.business_id,
            business
          );
        }

        const matchedAdvertisements: FeaturedAdvertisement[] =
          eligibleAdvertisements
            .map((advertisement) => {
              const business = directoryById.get(
                advertisement.business_id
              );

              if (!business) {
                return null;
              }

              return {
                advertisement,
                business,
              };
            })
            .filter(
              (
                item
              ): item is FeaturedAdvertisement =>
                item !== null
            );

        /*
         * Paid advertisements appear first.
         * A business already shown as an advertisement
         * is not duplicated as an ordinary featured card.
         */
        const advertisedBusinessIds = new Set(
          matchedAdvertisements.map(
            (item) => item.business.business_id
          )
        );

        const remainingFeatured =
          regularFeatured.filter(
            (business) =>
              !advertisedBusinessIds.has(
                business.business_id
              )
          );

        const combinedFeatured = [
          ...matchedAdvertisements.map(
            (item) => item.business
          ),
          ...remainingFeatured,
        ];

        setFeaturedAdvertisements(
          matchedAdvertisements
        );

        setFeaturedBusinesses(
          combinedFeatured
        );
      } catch (err) {
        console.error(
          "Unable to load featured businesses:",
          err
        );

        setFeaturedAdvertisements([]);
        setFeaturedBusinesses([]);
      } finally {
        setFeaturedLoading(false);
      }
    },
    [
      selectedLocation,
      locationMode,
      userCoordinates,
    ]
  );

  const loadMedia = useCallback(
    async (businessIds: string[]) => {
      if (!businessIds.length) {
        setMedia([]);
        return;
      }

      const {
        data,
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
          "Unable to load business media:",
          mediaError
        );

        setMedia([]);

        return;
      }

      setMedia(
        (data || []) as BusinessMedia[]
      );
    },
    []
  );

  /*
   * Record an advertising impression.
   *
   * The database RPC is responsible for recording
   * the event and updating advertising statistics.
   */
  const recordAdvertisementImpression =
    useCallback(
      async (advertisementId: string) => {
        const { error: eventError } =
          await supabase.rpc(
            "record_advertising_event",
            {
              p_advertisement_id:
                advertisementId,

              p_event_type: "impression",

              p_visitor_id: null,

              p_session_id: null,

              p_placement:
                FEATURED_PLACEMENT_NAME,

              p_page_url:
                typeof window !== "undefined"
                  ? window.location.href
                  : null,

              p_referrer:
                typeof document !== "undefined"
                  ? document.referrer || null
                  : null,
            }
          );

        if (eventError) {
          console.error(
            "Unable to record advertising impression:",
            eventError
          );
        }
      },
      []
    );

  /*
   * Production advertising click tracking.
   *
   * Analytics failures must not disrupt navigation
   * or display errors to visitors.
   */
  const recordAdvertisementClick = useCallback(
    async (
      advertisement: Advertisement
    ): Promise<void> => {
      if (
        typeof window === "undefined" ||
        !advertisement?.id
      ) {
        return;
      }

      try {
        const { error } = await supabase.rpc(
          "record_advertising_event",
          {
            p_advertisement_id: advertisement.id,

            p_event_type: "click",

            p_visitor_id: null,

            p_session_id: null,

            p_placement:
              FEATURED_PLACEMENT_NAME,

            p_page_url: window.location.href,

            p_referrer:
              document.referrer || null,
          }
        );

        if (error) {
          console.error(
            "Unable to record advertising click:",
            error
          );
        }
      } catch {
        // Tracking failures must not disrupt navigation.
      }
    },
    []
  );

  /*
   * Initial page data.
   */
  useEffect(() => {
    loadCategories();
    loadLocations();
  }, [
    loadCategories,
    loadLocations,
  ]);

  /*
   * Request the visitor's location only after
   * they explicitly click the location button.
   */
  const handleUseLocation =
    useCallback(() => {
      if (
        typeof navigator === "undefined" ||
        !navigator.geolocation
      ) {
        setError(
          "Location is not supported on this device."
        );

        return;
      }

      setLocationLoading(true);
      setError("");

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latitude =
            position.coords.latitude;

          const longitude =
            position.coords.longitude;

          setUserCoordinates({
            latitude,
            longitude,
          });

          setLocationMode("nearby");

          setSelectedLocation("");

          setLocationLoading(false);
        },

        (positionError) => {
          console.error(
            "Unable to get device location:",
            positionError
          );

          if (
            positionError.code ===
            positionError.PERMISSION_DENIED
          ) {
            setError(
              "Location permission was denied. Please allow location access or select a location instead."
            );
          } else if (
            positionError.code ===
            positionError.POSITION_UNAVAILABLE
          ) {
            setError(
              "Your device could not determine your location. Please select a location instead."
            );
          } else if (
            positionError.code ===
            positionError.TIMEOUT
          ) {
            setError(
              "Location request timed out. Please select a location or try again."
            );
          } else {
            setError(
              "Unable to get your location. Please select a location instead."
            );
          }

          setLocationLoading(false);
        },

        {
          enableHighAccuracy: false,
          timeout: 30000,
          maximumAge: 300000,
        }
      );
    }, []);

  /*
   * Load businesses whenever search or location
   * parameters change.
   */
  useEffect(() => {
    loadBusinesses();
  }, [loadBusinesses]);

  /*
   * Load featured businesses whenever the selected
   * location changes.
   */
  useEffect(() => {
    loadFeaturedBusinesses();
  }, [loadFeaturedBusinesses]);

  /*
   * Record impressions when advertisements are
   * displayed in the existing Featured Businesses
   * section.
   *
   * The ref prevents duplicate events during
   * repeated renders.
   */
  useEffect(() => {
    for (const item of featuredAdvertisements) {
      const advertisementId =
        item.advertisement.id;

      if (
        recordedImpressions.current.has(
          advertisementId
        )
      ) {
        continue;
      }

      recordedImpressions.current.add(
        advertisementId
      );

      void recordAdvertisementImpression(
        advertisementId
      );
    }
  }, [
    featuredAdvertisements,
    recordAdvertisementImpression,
  ]);

  /*
   * Load media for businesses displayed on the page.
   */
  useEffect(() => {
    const allIds = [
      ...businesses.map(
        (business) => business.business_id
      ),

      ...featuredBusinesses.map(
        (business) => business.business_id
      ),
    ];

    const uniqueIds = Array.from(
      new Set(allIds)
    );

    loadMedia(uniqueIds);
  }, [
    businesses,
    featuredBusinesses,
    loadMedia,
  ]);

  /*
   * Create a lookup for business media.
   */
  const mediaByBusiness = useMemo(() => {
    const map = new Map<string, BusinessMedia>();

    media.forEach((item) => {
      if (!map.has(item.business_id)) {
        map.set(item.business_id, item);
      }
    });

    return map;
  }, [media]);

  /*
   * Create a lookup for advertisements.
   */
  const advertisementByBusiness = useMemo(() => {
    const map = new Map<
      string,
      Advertisement
    >();

    for (const item of featuredAdvertisements) {
      map.set(
        item.business.business_id,
        item.advertisement
      );
    }

    return map;
  }, [featuredAdvertisements]);

  /*
   * Businesses within the selected nearby radius.
   */
  const nearbyBusinesses = useMemo(() => {
    if (!userCoordinates) {
      return [];
    }

    return [...businesses]
      .filter(
        (business) =>
          business.distance_km !== null
      )
      .sort(
        (a, b) =>
          Number(a.distance_km ?? 999999) -
          Number(b.distance_km ?? 999999)
      )
      .slice(0, 8);
  }, [
    businesses,
    userCoordinates,
  ]);

  /*
   * Popular Businesses is ranked using ratings
   * and review counts.
   */
  const popularBusinesses = useMemo(() => {
    return [...businesses]
      .sort((a, b) => {
        const ratingA = Number(
          a.average_rating || 0
        );

        const ratingB = Number(
          b.average_rating || 0
        );

        if (ratingB !== ratingA) {
          return ratingB - ratingA;
        }

        return (
          Number(b.review_count || 0) -
          Number(a.review_count || 0)
        );
      })
      .slice(0, 8);
  }, [businesses]);

  /*
   * Search submission.
   */
  const handleSearch = (
    event: FormEvent
  ) => {
    event.preventDefault();

    setSubmittedSearch(search.trim());
  };

  /*
   * Location selection.
   */
  const handleLocationChange = (
    value: string
  ) => {
    setLocationMode("backend");

    setUserCoordinates(null);

    setSelectedLocation(value);

    setError("");
  };

  /*
   * Display the currently selected location.
   */
  const selectedLocationLabel =
    useMemo(() => {
      if (locationMode === "nearby") {
        return "Near me";
      }

      if (!selectedLocation) {
        return "Select location";
      }

      const parts = selectedLocation.split("|");

      const country = parts[0];

      const city = parts[1];

      return [city, country]
        .filter(Boolean)
        .join(", ");
    }, [
      selectedLocation,
      locationMode,
    ]);

  return (
    <main className="discover-page">
      <header className="discover-header">
        <div className="discover-header-inner">
          <Link
            href="/"
            className="discover-brand"
          >
            <span className="brand-mark">
              IFC
            </span>

            <span className="brand-text">
              <strong>BIZGROWTH</strong>

              <small>
                African Business Growth
              </small>
            </span>
          </Link>

          <nav className="desktop-nav">
            <Link
              href="/discover"
              className="active"
            >
              Discover
            </Link>

            <Link href="/categories">
              Categories
            </Link>

            <Link href="/about">
              About
            </Link>

            <Link href="/contact">
              Contact
            </Link>
          </nav>

          <div className="header-actions">
            <Link
              href="/business/register"
              className="header-business-link"
            >
              List your business
            </Link>

            <Link
              href="/login"
              className="header-login-button"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      <section className="discover-hero">
        <div className="discover-container hero-content">
          <span className="hero-eyebrow">
            Discover businesses across Africa
          </span>

          <h1>
            Discover businesses.
            <br />
            <span>Grow with Africa.</span>
          </h1>

          <p className="hero-description">
            Find businesses, services and brands
            around you and across Africa.
          </p>

          <form
            className="discover-search"
            onSubmit={handleSearch}
          >
            <div className="search-main">
              <span className="search-icon">
                ⌕
              </span>

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search businesses, services..."
              />
            </div>

            <div className="search-divider" />

            <select
              className="discover-search-location"
              value={
                locationMode === "nearby"
                  ? ""
                  : selectedLocation
              }
              onChange={(event) =>
                handleLocationChange(
                  event.target.value
                )
              }
              disabled={locationLoading}
            >
              <option value="">
                {selectedLocationLabel}
              </option>

              {locations.map(
                (location, index) => {
                  const value = `${
                    location.country_code
                  }|${location.city || ""}`;

                  const countryName =
                    location.country_code === "NG"
                      ? "Nigeria"
                      : location.country_code;

                  const label = [
                    location.city ||
                      location.state_region,
                    countryName,
                  ]
                    .filter(Boolean)
                    .join(", ");

                  return (
                    <option
                      value={value}
                      key={`${value}-${index}`}
                    >
                      {label}
                    </option>
                  );
                }
              )}
            </select>

            <button
              type="button"
              className="location-nearby-button"
              onClick={handleUseLocation}
              disabled={locationLoading}
              title="Use my current location"
            >
              {locationLoading ? "..." : "📍"}
            </button>

            <button
              type="submit"
              className="search-button"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <div className="discover-container discover-main">
        {error && (
          <div className="discover-error">
            {error}
          </div>
        )}

        {/* Browse by category */}
        <section className="discover-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">
                Explore
              </span>

              <h2>Browse by category</h2>
            </div>

            <Link
              href="/categories"
              className="view-all"
            >
              View all →
            </Link>
          </div>

          <div className="category-scroll">
            {categories
              .slice(0, 8)
              .map((category) => (
                <Link
                  href={`/categories/${category.slug}`}
                  key={category.id}
                  className="category-chip"
                >
                  {category.name}
                </Link>
              ))}
          </div>
        </section>

        {/* Featured Businesses — existing advertising placement */}
        <section className="discover-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">
                Featured
              </span>

              <h2>Featured Businesses</h2>
            </div>
          </div>

          {featuredLoading ? (
            <div className="business-grid">
              {Array.from({ length: 4 }).map(
                (_, index) => (
                  <BusinessCardSkeleton
                    key={index}
                  />
                )
              )}
            </div>
          ) : featuredBusinesses.length === 0 ? (
            <div className="empty-section">
              No featured businesses available yet.
            </div>
          ) : (
            <div className="business-grid">
              {featuredBusinesses.map(
                (business) => {
                  const advertisement =
                    advertisementByBusiness.get(
                      business.business_id
                    );

                  return (
                    <BusinessCard
                      key={business.business_id}
                      business={business}
                      media={mediaByBusiness.get(
                        business.business_id
                      )}
                      advertisement={advertisement}
                      onAdvertisementClick={
                        recordAdvertisementClick
                      }
                    />
                  );
                }
              )}
            </div>
          )}
        </section>

        {/* Businesses Near You */}
        <section className="discover-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">
                Around you
              </span>

              <h2>Businesses Near You</h2>
            </div>

            <button
              type="button"
              className="view-all location-button"
              onClick={handleUseLocation}
              disabled={locationLoading}
            >
              📍{" "}
              {locationLoading
                ? "Locating..."
                : locationMode === "nearby"
                  ? "Near me"
                  : "Find nearby"}
            </button>
          </div>

          {!userCoordinates ? (
            <div className="empty-section">
              Use your location to discover
              businesses near you.
            </div>
          ) : nearbyBusinesses.length === 0 ? (
            <div className="empty-section">
              No businesses found within 25 km
              of your location.
            </div>
          ) : (
            <div className="business-grid">
              {nearbyBusinesses.map(
                (business) => (
                  <BusinessCard
                    key={business.business_id}
                    business={business}
                    media={mediaByBusiness.get(
                      business.business_id
                    )}
                  />
                )
              )}
            </div>
          )}
        </section>

        {/* Popular Businesses */}
        <section className="discover-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">
                Popular
              </span>

              <h2>Popular Businesses</h2>
            </div>

            <Link
              href="/businesses"
              className="view-all"
            >
              View all →
            </Link>
          </div>

          {loading ? (
            <div className="business-grid">
              {Array.from({ length: 4 }).map(
                (_, index) => (
                  <BusinessCardSkeleton
                    key={index}
                  />
                )
              )}
            </div>
          ) : popularBusinesses.length === 0 ? (
            <div className="empty-section">
              No businesses found.
            </div>
          ) : (
            <div className="business-grid">
              {popularBusinesses.map(
                (business) => (
                  <BusinessCard
                    key={business.business_id}
                    business={business}
                    media={mediaByBusiness.get(
                      business.business_id
                    )}
                  />
                )
              )}
            </div>
          )}
        </section>

        {/* Popular Categories */}
        <section className="discover-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">
                Explore more
              </span>

              <h2>Popular Categories</h2>
            </div>
          </div>

          <div className="popular-category-grid">
            {categories
              .slice(0, 6)
              .map((category) => (
                <Link
                  href={`/categories/${category.slug}`}
                  key={category.id}
                  className="popular-category-card"
                >
                  <strong>
                    {category.name}
                  </strong>

                  <span>Explore →</span>
                </Link>
              ))}
          </div>
        </section>

        {/* Business CTA */}
        <section className="business-cta">
          <div>
            <span className="section-kicker">
              Grow your business
            </span>

            <h2>
              Put your business in front
              of more customers.
            </h2>

            <p>
              Create your business profile and
              let customers discover your brand.
            </p>

            <Link
              href="/business/register"
              className="cta-button"
            >
              List your business →
            </Link>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="discover-footer">
        <div className="discover-container footer-inner">
          <div className="footer-brand">
            <Link
              href="/"
              className="discover-brand"
            >
              <span className="brand-mark">
                IFC
              </span>

              <span className="brand-text">
                <strong>BIZGROWTH</strong>

                <small>
                  African Business Growth
                </small>
              </span>
            </Link>

            <p>
              Helping African businesses become
              more visible, discoverable and
              connected to customers.
            </p>
          </div>

          <div className="footer-links">
            <Link href="/discover">
              Discover
            </Link>

            <Link href="/categories">
              Categories
            </Link>

            <Link href="/about">
              About
            </Link>

            <Link href="/contact">
              Contact
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        className="mobile-bottom-nav"
        aria-label="Mobile navigation"
      >
        {/* Home */}
        <Link
          href="/discover"
          className="active"
        >
          <span
            className="mobile-nav-icon"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V21h14V9.5" />
              <path d="M9 21v-6h6v6" />
            </svg>
          </span>

          <span>Home</span>
        </Link>

        {/* Search */}
        <Link href="/businesses">
          <span
            className="mobile-nav-icon"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </span>

          <span>Search</span>
        </Link>

        {/* Categories */}
        <Link href="/categories">
          <span
            className="mobile-nav-icon"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect
                x="4"
                y="4"
                width="6"
                height="6"
                rx="1"
              />

              <rect
                x="14"
                y="4"
                width="6"
                height="6"
                rx="1"
              />

              <rect
                x="4"
                y="14"
                width="6"
                height="6"
                rx="1"
              />

              <rect
                x="14"
                y="14"
                width="6"
                height="6"
                rx="1"
              />
            </svg>
          </span>

          <span>Categories</span>
        </Link>

        {/* Nearby */}
        <Link href="/businesses?nearby=true">
          <span
            className="mobile-nav-icon"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
          </span>

          <span>Nearby</span>
        </Link>

        {/* More */}
        <Link href="/more">
          <span
            className="mobile-nav-icon mobile-nav-more"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
            >
              <circle cx="5" cy="12" r="1.7" />
              <circle cx="12" cy="12" r="1.7" />
              <circle cx="19" cy="12" r="1.7" />
            </svg>
          </span>

          <span>More</span>
        </Link>
      </nav>
    </main>
  );
}

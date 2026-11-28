import type { Metadata } from "next";
import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import "./blog.css";

export const dynamic = "force-dynamic";

const SITE_URL = "https://ifcbizgrowth.africa";
const BLOG_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: "Business Growth Blog | IFC BIZGROWTH",
  description:
    "Explore business growth strategies, entrepreneurship insights, marketing ideas and practical guidance for businesses across Africa.",
  alternates: {
    canonical: BLOG_URL,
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
    url: BLOG_URL,
    siteName: "IFC BIZGROWTH",
    title: "Business Growth Blog | IFC BIZGROWTH",
    description:
      "Business insights, entrepreneurship lessons, marketing strategies and practical growth ideas for businesses across Africa.",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Business Growth Blog | IFC BIZGROWTH",
    description:
      "Explore business insights, marketing strategies and practical growth ideas for businesses across Africa.",
  },
};

type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  category: string | null;
  cover_image_url: string | null;
  author_name: string | null;
  published_at: string | null;
};

function formatDate(date: string | null) {
  if (!date) return null;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "Africa/Lagos",
  }).format(parsedDate);
}

function getArticleUrl(slug: string) {
  return `${BLOG_URL}/${encodeURIComponent(slug)}`;
}

function getAuthorName(author: string | null) {
  return author?.trim() || "IFC BIZGROWTH Editorial Team";
}

function getCategory(category: string | null) {
  return category?.trim() || "Business Insights";
}

/**
 * Safely serializes JSON-LD.
 *
 * Escaping HTML-sensitive characters prevents user-controlled
 * database content from breaking out of the JSON-LD script element.
 */
function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export default async function BlogPage() {
  const supabase = await createSupabaseServerClient();

  const { data: posts, error } = await supabase
    .from("blog")
    .select(`
      id,
      title,
      slug,
      excerpt,
      category,
      cover_image_url,
      author_name,
      published_at
    `)
    .eq("is_published", true)
    .order("published_at", {
      ascending: false,
      nullsFirst: false,
    });

  if (error) {
    console.error("Blog fetch error:", error.message);
  }

  const articles = (posts || []) as BlogPost[];

  const featured = articles[0];
  const latest = articles.slice(1);

  const categories = Array.from(
    new Set(
      articles
        .map((post) => post.category?.trim())
        .filter((category): category is string => Boolean(category))
    )
  ).sort((a, b) => a.localeCompare(b));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BLOG_URL}#webpage`,
    url: BLOG_URL,
    name: "Business Growth Journal | IFC BIZGROWTH",
    description:
      "Business insights, growth strategies, marketing ideas and stories for businesses building, marketing and growing in Africa.",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "IFC BIZGROWTH",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "IFC BIZGROWTH",
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: articles.length,
      itemListElement: articles.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: getArticleUrl(post.slug),
        name: post.title,
      })),
    },
  };

  return (
    <main className="blog-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLd),
        }}
      />

      {/* TOP INTRO */}
      <section className="blog-intro">
        <div className="blog-container">
          <div className="blog-brand-row">
            <div>
              <span className="blog-overline">
                IFC BIZGROWTH
              </span>

              <h1>The Business Growth Journal</h1>
            </div>

            <p>
              Practical ideas, insights and stories for businesses
              building, marketing and growing in Africa.
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORY NAVIGATION */}
      <nav
        className="blog-category-nav"
        aria-label="Blog categories"
      >
        <div className="blog-container">
          <div className="blog-category-scroll">
            <Link
              href="/blog"
              className="blog-category active"
              aria-current="page"
            >
              All
            </Link>

            {categories.map((category) => (
              <span
                className="blog-category"
                key={category}
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <section className="blog-main">
        <div className="blog-container">
          {error ? (
            <div className="blog-empty" role="status">
              <h2>Something went wrong</h2>

              <p>
                We couldn&apos;t load the blog right now.
                Please try again later.
              </p>
            </div>
          ) : !featured ? (
            <div className="blog-empty">
              <div
                className="blog-empty-icon"
                aria-hidden="true"
              >
                ✦
              </div>

              <h2>Articles are coming soon</h2>

              <p>
                IFC BIZGROWTH hasn&apos;t published any articles yet.
              </p>
            </div>
          ) : (
            <>
              {/* FEATURED STORY */}
              <section
                className="featured-story"
                aria-labelledby="featured-article-title"
              >
                <div className="featured-image">
                  {featured.cover_image_url ? (
                    <img
                      src={featured.cover_image_url}
                      alt={`Cover image for ${featured.title}`}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  ) : (
                    <div
                      className="article-placeholder"
                      aria-label="IFC BIZGROWTH article placeholder"
                    >
                      <span>IFC</span>
                      <small>BIZGROWTH</small>
                    </div>
                  )}
                </div>

                <div className="featured-content">
                  <div className="article-category">
                    {getCategory(featured.category)}
                  </div>

                  <h2 id="featured-article-title">
                    {featured.title}
                  </h2>

                  {featured.excerpt && (
                    <p className="featured-excerpt">
                      {featured.excerpt}
                    </p>
                  )}

                  <div className="article-info">
                    <span>
                      By {getAuthorName(featured.author_name)}
                    </span>

                    {formatDate(featured.published_at) && (
                      <>
                        <i aria-hidden="true" />

                        <time
                          dateTime={featured.published_at || undefined}
                        >
                          {formatDate(featured.published_at)}
                        </time>
                      </>
                    )}
                  </div>

                  <Link
                    href={getArticleUrl(featured.slug)}
                    className="read-story"
                    aria-label={`Read ${featured.title}`}
                  >
                    Read story
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </section>

              {/* LATEST */}
              {latest.length > 0 && (
                <section
                  className="latest-section"
                  aria-labelledby="latest-articles-title"
                >
                  <div className="section-heading">
                    <div>
                      <span>
                        FROM THE JOURNAL
                      </span>

                      <h2 id="latest-articles-title">
                        Latest articles
                      </h2>
                    </div>

                    <p>
                      New ideas and useful perspectives from
                      IFC BIZGROWTH.
                    </p>
                  </div>

                  <div className="article-grid">
                    {latest.map((post) => (
                      <article
                        className="article-card"
                        key={post.id}
                      >
                        <Link
                          href={getArticleUrl(post.slug)}
                          className="article-image"
                          aria-label={`Read ${post.title}`}
                        >
                          {post.cover_image_url ? (
                            <img
                              src={post.cover_image_url}
                              alt={`Cover image for ${post.title}`}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <div
                              className="article-placeholder"
                              aria-label="IFC BIZGROWTH article placeholder"
                            >
                              <span>IFC</span>
                              <small>BIZGROWTH</small>
                            </div>
                          )}
                        </Link>

                        <div className="article-body">
                          <div className="article-category">
                            {getCategory(post.category)}
                          </div>

                          <h3>
                            <Link
                              href={getArticleUrl(post.slug)}
                            >
                              {post.title}
                            </Link>
                          </h3>

                          {post.excerpt && (
                            <p>
                              {post.excerpt}
                            </p>
                          )}

                          <div className="article-info">
                            <span>
                              By {getAuthorName(post.author_name)}
                            </span>

                            {formatDate(post.published_at) && (
                              <>
                                <i aria-hidden="true" />

                                <time
                                  dateTime={post.published_at || undefined}
                                >
                                  {formatDate(post.published_at)}
                                </time>
                              </>
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* NEWSLETTER / CTA */}
              <section className="blog-subscribe">
                <div className="subscribe-content">
                  <span className="blog-overline">
                    IFC BIZGROWTH
                  </span>

                  <h2>
                    Keep learning. Keep growing.
                  </h2>

                  <p>
                    Explore practical ideas for building stronger
                    businesses and reaching more customers.
                  </p>
                </div>

                <Link
                  href="/"
                  className="subscribe-link"
                >
                  Explore IFC BIZGROWTH
                  <span aria-hidden="true">→</span>
                </Link>
              </section>
            </>
          )}
        </div>
      </section>
    </main>
  );
      }

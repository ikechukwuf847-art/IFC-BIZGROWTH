import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import "./docs.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Documentation | IFC BIZGROWTH",
  description:
    "Official IFC BIZGROWTH guides, instructions and information for businesses and customers.",
};

const sections = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Learn the basics of using IFC BIZGROWTH.",
  },
  {
    id: "for-businesses",
    title: "For Businesses",
    description: "Manage your business and explore platform features.",
  },
  {
    id: "for-customers",
    title: "For Customers",
    description: "Discover businesses and connect with them.",
  },
  {
    id: "payments-and-services",
    title: "Payments and Services",
    description: "Understand payments and available services.",
  },
  {
    id: "account-and-support",
    title: "Account and Support",
    description: "Find account information and support guidance.",
  },
];

export default async function DocsPage() {
  const supabase = await createSupabaseServerClient();

  const { data: docs, error } = await supabase
    .from("doc")
    .select(`
      id,
      title,
      slug,
      excerpt,
      category,
      section,
      cover_image_url,
      cover_image_alt,
      published_at,
      sort_order
    `)
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("published_at", {
      ascending: false,
      nullsFirst: false,
    });

  if (error) {
    console.error("Documentation fetch error:", error);
  }

  return (
    <main className="docs-page">

      <section className="docs-hero">
        <div className="docs-container">
          <div className="docs-hero-content">
            <span className="docs-eyebrow">
              IFC BIZGROWTH • DOCUMENTATION
            </span>

            <h1>
              Information for businesses,
              <span> customers and partners.</span>
            </h1>

            <p>
              Explore official guides and instructions to help
              you understand and use IFC BIZGROWTH.
            </p>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-container">

          <div className="docs-section-heading">
            <div>
              <span className="docs-small-label">
                KNOWLEDGE CENTRE
              </span>

              <h2>Documentation</h2>
            </div>

            <p>
              Find guides and helpful information organised
              into five sections.
            </p>
          </div>

          {error ? (
            <div className="docs-state docs-error">
              <div className="docs-state-icon">!</div>
              <h3>Documentation is temporarily unavailable</h3>
              <p>Please try again later.</p>
            </div>
          ) : !docs || docs.length === 0 ? (
            <div className="docs-state">
              <div className="docs-state-icon">◫</div>
              <h3>No documentation published yet</h3>
              <p>
                Documentation will appear here when it is published.
              </p>
            </div>
          ) : (
            <div className="docs-groups">

              {sections.map((section) => {
                const sectionDocs = docs.filter(
                  (doc) => doc.section === section.id
                );

                if (sectionDocs.length === 0) {
                  return null;
                }

                return (
                  <section
                    className="docs-group"
                    key={section.id}
                  >
                    <div className="docs-group-heading">
                      <div>
                        <span className="docs-small-label">
                          DOCUMENTATION SECTION
                        </span>

                        <h2>{section.title}</h2>

                        <p>{section.description}</p>
                      </div>

                      <span className="docs-group-count">
                        {sectionDocs.length}{" "}
                        {sectionDocs.length === 1
                          ? "article"
                          : "articles"}
                      </span>
                    </div>

                    <div className="docs-grid">
                      {sectionDocs.map((doc) => (
                        <article
                          className="doc-card"
                          key={doc.id}
                        >
                          {doc.cover_image_url ? (
                            <div className="doc-card-image">
                              <img
                                src={doc.cover_image_url}
                                alt={
                                  doc.cover_image_alt ||
                                  doc.title
                                }
                                loading="lazy"
                              />
                            </div>
                          ) : (
                            <div className="doc-card-placeholder">
                              <span>IFC</span>
                              <strong>BIZGROWTH</strong>
                            </div>
                          )}

                          <div className="doc-card-body">
                            <div className="doc-card-meta">
                              <span>{section.title}</span>

                              {doc.published_at && (
                                <time
                                  dateTime={doc.published_at}
                                >
                                  {new Date(
                                    doc.published_at
                                  ).toLocaleDateString("en-NG", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })}
                                </time>
                              )}
                            </div>

                            <h3>{doc.title}</h3>

                            {doc.excerpt && (
                              <p>{doc.excerpt}</p>
                            )}

                            <Link
                              href={`/docs/${doc.slug}`}
                              className="doc-read-link"
                            >
                              Read documentation
                              <span>→</span>
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}

            </div>
          )}
        </div>
      </section>

      <section className="docs-info">
        <div className="docs-container">
          <div className="docs-info-card">
            <div>
              <span className="docs-small-label">
                OFFICIAL INFORMATION
              </span>

              <h2>
                Documentation published by IFC BIZGROWTH.
              </h2>

              <p>
                Information published here provides guidance
                on using IFC BIZGROWTH and its services.
                Documentation may be updated as the platform develops.
              </p>
            </div>

            <div className="docs-info-mark">
              IFC
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

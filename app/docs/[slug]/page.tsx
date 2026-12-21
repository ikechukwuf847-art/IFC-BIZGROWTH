import Link from "next/link";
import { notFound } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import "./doc-detail.css";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function renderInline(
  text: string,
  keyPrefix: string
): React.ReactNode[] {
  const regex =
    /!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\*\*(.*?)\*\*|`([^`]+)`/g;

  const elements: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      elements.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      elements.push(
        <img
          key={`${keyPrefix}-${index++}`}
          src={match[2]}
          alt={match[1]}
          loading="lazy"
        />
      );
    } else if (match[3] !== undefined) {
      elements.push(
        <a
          key={`${keyPrefix}-${index++}`}
          href={match[4]}
          target="_blank"
          rel="noopener noreferrer"
        >
          {match[3]}
        </a>
      );
    } else if (match[5] !== undefined) {
      elements.push(
        <strong key={`${keyPrefix}-${index++}`}>
          {match[5]}
        </strong>
      );
    } else if (match[6] !== undefined) {
      elements.push(
        <code key={`${keyPrefix}-${index++}`}>
          {match[6]}
        </code>
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    elements.push(text.slice(lastIndex));
  }

  return elements;
}

function MarkdownContent({
  content,
}: {
  content: string;
}) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");

  const blocks: React.ReactNode[] = [];

  let paragraph: string[] = [];
  let list: string[] = [];
  let listType: "ul" | "ol" | null = null;

  function flushParagraph() {
    if (paragraph.length === 0) return;

    blocks.push(
      <p key={`p-${blocks.length}`}>
        {renderInline(
          paragraph.join(" "),
          `paragraph-${blocks.length}`
        )}
      </p>
    );

    paragraph = [];
  }

  function flushList() {
    if (!listType || list.length === 0) return;

    const ListTag = listType;

    blocks.push(
      <ListTag key={`list-${blocks.length}`}>
        {list.map((item: string, index: number) => (
          <li key={index}>
            {renderInline(
              item,
              `list-${blocks.length}-${index}`
            )}
          </li>
        ))}
      </ListTag>
    );

    list = [];
    listType = null;
  }

  lines.forEach((rawLine: string) => {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);

    if (heading) {
      flushParagraph();
      flushList();

      const level = heading[1].length;
      const text = heading[2];

      if (level === 1) {
        blocks.push(
          <h2 key={`h-${blocks.length}`}>
            {renderInline(text, `heading-${blocks.length}`)}
          </h2>
        );
      } else if (level === 2) {
        blocks.push(
          <h3 key={`h-${blocks.length}`}>
            {renderInline(text, `heading-${blocks.length}`)}
          </h3>
        );
      } else {
        blocks.push(
          <h4 key={`h-${blocks.length}`}>
            {renderInline(text, `heading-${blocks.length}`)}
          </h4>
        );
      }

      return;
    }

    const unordered = line.match(/^[-*]\s+(.+)$/);
    const ordered = line.match(/^\d+\.\s+(.+)$/);

    if (unordered || ordered) {
      flushParagraph();

      const nextType = unordered ? "ul" : "ol";

      if (listType && listType !== nextType) {
        flushList();
      }

      listType = nextType;
      list.push(unordered ? unordered[1] : ordered![1]);

      return;
    }

    const image = line.match(
      /^!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)$/
    );

    if (image) {
      flushParagraph();
      flushList();

      blocks.push(
        <figure key={`image-${blocks.length}`}>
          <img
            src={image[2]}
            alt={image[1]}
            loading="lazy"
          />
          {image[1] && (
            <figcaption>{image[1]}</figcaption>
          )}
        </figure>
      );

      return;
    }

    paragraph.push(line);
  });

  flushParagraph();
  flushList();

  return <div className="doc-markdown">{blocks}</div>;
}

export async function generateMetadata({
  params,
}: PageProps) {
  const { slug } = await params;

  const supabase = await createSupabaseServerClient();

  const { data: doc } = await supabase
    .from("doc")
    .select("title, excerpt, meta_title, meta_description")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (!doc) {
    return {
      title: "Documentation | IFC BIZGROWTH",
    };
  }

  return {
    title:
      doc.meta_title ||
      `${doc.title} | IFC BIZGROWTH`,

    description:
      doc.meta_description ||
      doc.excerpt ||
      `Official IFC BIZGROWTH documentation: ${doc.title}`,
  };
}

export default async function DocumentationDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const supabase = await createSupabaseServerClient();

  const { data: doc, error } = await supabase
    .from("doc")
    .select(`
      id,
      title,
      slug,
      excerpt,
      content,
      content_format,
      category,
      section,
      cover_image_url,
      cover_image_alt,
      published_at,
      updated_at
    `)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("Documentation detail error:", error);
  }

  if (!doc) {
    notFound();
  }

  return (
    <main className="doc-detail-page">

      <section className="doc-detail-hero">
        <div className="doc-detail-container">

          <Link
            href="/docs"
            className="doc-back-link"
          >
            ← Back to documentation
          </Link>

          <div className="doc-detail-meta">
            <span>{doc.category}</span>

            {doc.published_at && (
              <time dateTime={doc.published_at}>
                Published{" "}
                {new Date(
                  doc.published_at
                ).toLocaleDateString("en-NG", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            )}
          </div>

          <h1>{doc.title}</h1>

          {doc.excerpt && (
            <p className="doc-detail-excerpt">
              {doc.excerpt}
            </p>
          )}

        </div>
      </section>

      <section className="doc-detail-content-section">
        <div className="doc-detail-container">

          {doc.cover_image_url && (
            <div className="doc-detail-cover">
              <img
                src={doc.cover_image_url}
                alt={doc.cover_image_alt || doc.title}
              />
            </div>
          )}

          <article className="doc-content">
            {doc.content_format === "markdown" ? (
              <MarkdownContent content={doc.content || ""} />
            ) : (
              <div className="doc-markdown">
                {(doc.content || "")
                  .split(/\n{2,}/)
                  .filter(Boolean)
                  .map(
                    (paragraph: string, index: number) => (
                      <p key={index}>{paragraph}</p>
                    )
                  )}
              </div>
            )}
          </article>

          <div className="doc-last-updated">
            Last updated{" "}
            {new Date(
              doc.updated_at
            ).toLocaleDateString("en-NG", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>

        </div>
      </section>

    </main>
  );
}

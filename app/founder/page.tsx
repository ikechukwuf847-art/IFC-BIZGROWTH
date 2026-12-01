import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./founder.css";

const founderImage =
  "/images/ikechukwu-favour-chidindu.jpg";

export const metadata: Metadata = {
  title: "Meet Our Founder | Ikechukwu Favour Chidindu | IFC BIZGROWTH",

  description:
    "Meet Ikechukwu Favour Chidindu, founder of IFC BIZGROWTH. Discover the vision, ideas and technology-driven ambition behind an African business discovery and growth platform.",

  keywords: [
    "Ikechukwu Favour Chidindu",
    "IFC BIZGROWTH founder",
    "Founder of IFC BIZGROWTH",
    "IFC Bridge Lab",
    "African technology entrepreneur",
    "Nigerian technology builder",
    "African technology innovation",
    "African business discovery platform",
    "Technology and entrepreneurship",
    "Business growth in Africa",
  ],

  alternates: {
    canonical: "https://ifcbizgrowth.africa/founder",
  },

  openGraph: {
    title: "Meet Ikechukwu Favour Chidindu | Founder of IFC BIZGROWTH",
    description:
      "Discover the vision and thinking behind IFC BIZGROWTH and meet its founder, Ikechukwu Favour Chidindu, a Nigerian technology builder focused on solving practical problems through technology.",
    url: "https://ifcbizgrowth.africa/founder",
    siteName: "IFC BIZGROWTH",
    type: "profile",
    images: [
      {
        url: founderImage,
        width: 1200,
        height: 1200,
        alt: "Ikechukwu Favour Chidindu, Founder of IFC BIZGROWTH",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Meet Our Founder | IFC BIZGROWTH",
    description:
      "Meet Ikechukwu Favour Chidindu and discover the vision behind IFC BIZGROWTH.",
    images: [founderImage],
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

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ikechukwu Favour Chidindu",
  jobTitle: "Founder of IFC BIZGROWTH",
  image: `https://ifcbizgrowth.africa${founderImage}`,
  url: "https://ikechukwufavour.name.ng",
  description:
    "Ikechukwu Favour Chidindu is the founder of IFC BIZGROWTH, an Africa-focused business discovery and growth platform. He is interested in software development, entrepreneurship and using technology to address practical challenges.",
  affiliation: {
    "@type": "Organization",
    name: "IFC Bridge Lab",
    url: "https://ifcbridgelab.com",
  },
  founder: {
    "@type": "Organization",
    name: "IFC BIZGROWTH",
    url: "https://ifcbizgrowth.africa",
  },
};

const principles = [
  {
    number: "01",
    title: "Problem-solving",
    description:
      "Identifying practical challenges before developing solutions.",
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "Exploring how technology can improve existing processes and create new opportunities.",
  },
  {
    number: "03",
    title: "Accessibility",
    description:
      "Building digital experiences that are useful and accessible to different people and businesses.",
  },
  {
    number: "04",
    title: "Continuous Learning",
    description:
      "Recognising that building meaningful technology requires curiosity, discipline and continuous improvement.",
  },
  {
    number: "05",
    title: "Long-term Thinking",
    description:
      "Focusing on sustainable solutions rather than short-term attention.",
  },
];

export default function FounderPage() {
  return (
    <main className="founder-page">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(founderSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO SECTION */}
      <section className="founder-hero">
        <div className="founder-container">

          <div className="founder-hero-grid">

            <div className="founder-hero-content">

              <div className="founder-eyebrow">
                <span className="founder-eyebrow-line" />
                MEET OUR FOUNDER
              </div>

              <h1>
                Building Technology to Create
                <span> Meaningful Opportunities.</span>
              </h1>

              <p className="founder-hero-description">
                Behind IFC BIZGROWTH is a belief that technology should do
                more than make things digital. It should solve real problems,
                create opportunities and make everyday activities easier.
              </p>

              <div className="founder-hero-actions">
                <a href="#founder-story" className="founder-primary-button">
                  Discover the Story
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="founder-hero-caption">
                <span className="founder-caption-dot" />
                The vision behind IFC BIZGROWTH
              </div>

            </div>

            <div className="founder-hero-image-wrapper">

              <div className="founder-image-background" />

              <div className="founder-image-frame">
                <Image
                  src={founderImage}
                  alt="Ikechukwu Favour Chidindu, founder of IFC BIZGROWTH"
                  width={700}
                  height={850}
                  priority
                  className="founder-portrait"
                  sizes="(max-width: 768px) 90vw, 45vw"
                />
              </div>

              <div className="founder-image-label">
                <span>FOUNDER</span>
                <strong>Ikechukwu Favour Chidindu</strong>
              </div>

              <div className="founder-image-decoration" />

            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="founder-section" id="founder-story">
        <div className="founder-container">

          <div className="founder-section-heading">
            <span className="founder-section-label">THE PERSON BEHIND THE PLATFORM</span>
            <h2>Meet the Mind Behind the Mission</h2>
          </div>

          <div className="founder-text-content">

            <p>
              IFC BIZGROWTH was founded by Ikechukwu Favour Chidindu, a young
              Nigerian technology builder with a strong interest in software
              development, entrepreneurship and using technology to address
              practical challenges.
            </p>

            <p>
              His interest in technology goes beyond building software. It is
              driven by a desire to understand problems, develop practical
              solutions and create digital products that can make a meaningful
              difference.
            </p>

          </div>

        </div>
      </section>

      {/* VISION */}
      <section className="founder-vision-section">
        <div className="founder-container">

          <div className="founder-vision-grid">

            <div className="founder-vision-heading">
              <span className="founder-section-label">
                THE ORIGINAL IDEA
              </span>

              <h2>The Vision Behind IFC BIZGROWTH</h2>
            </div>

            <div className="founder-vision-content">

              <p>
                The idea behind IFC BIZGROWTH comes from recognising a
                challenge within Africa&apos;s business environment.
              </p>

              <p>
                Many businesses have valuable products and services but
                struggle to reach the people who need them. Meanwhile,
                customers often face difficulties discovering businesses and
                finding relevant products and services.
              </p>

              <p>
                He saw an opportunity to use technology to help bridge this
                gap.
              </p>

              <div className="founder-highlight-box">
                <span className="founder-highlight-mark">“</span>

                <p>
                  This vision became the foundation of IFC BIZGROWTH: an
                  Africa-focused platform designed to improve business
                  discovery, visibility and access to growth opportunities.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="founder-section">
        <div className="founder-container">

          <div className="founder-section-heading">
            <span className="founder-section-label">
              PRINCIPLES AND THINKING
            </span>

            <h2>A Builder&apos;s Approach to Technology</h2>

            <p>
              Ikechukwu believes meaningful technology begins with
              understanding real-world problems.
            </p>
          </div>

          <div className="founder-principles-grid">

            {principles.map((principle) => (
              <article
                className="founder-principle-card"
                key={principle.number}
              >
                <span className="founder-principle-number">
                  {principle.number}
                </span>

                <h3>{principle.title}</h3>

                <p>{principle.description}</p>

                <span className="founder-principle-arrow">↗</span>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* LOOKING AHEAD */}
      <section className="founder-looking-section">
        <div className="founder-container">

          <div className="founder-looking-content">

            <span className="founder-section-label">
              THE JOURNEY AHEAD
            </span>

            <h2>Looking Ahead</h2>

            <p>
              The ambition behind IFC BIZGROWTH is to contribute to a more
              connected African business ecosystem.
            </p>

            <p>
              The journey involves continuous learning, development,
              improvement and collaboration with businesses and people who
              believe in the opportunities technology can create.
            </p>

            <p>
              The goal is not simply to build another digital platform, but
              to develop something useful that can grow alongside the
              businesses and communities it serves.
            </p>

          </div>

        </div>
      </section>

      {/* PERSONAL WEBSITE CTA */}
      <section className="founder-personal-section">
        <div className="founder-container">

          <div className="founder-personal-card">

            <div className="founder-personal-content">

              <span className="founder-section-label">
                BEYOND IFC BIZGROWTH
              </span>

              <h2>Get to Know Our Founder</h2>

              <p>
                Beyond his work with IFC BIZGROWTH, Ikechukwu shares more
                about his background, interests, ideas, philosophy and
                technology journey on his personal website.
              </p>

              <h3>Interested in learning more about our founder?</h3>

              <a
                href="https://ikechukwufavour.name.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="founder-personal-button"
              >
                Explore His Personal Website
                <span aria-hidden="true">↗</span>
              </a>

            </div>

            <div className="founder-personal-decoration">
              <span>IFC</span>
            </div>

          </div>

        </div>
      </section>

      {/* SIGNATURE */}
      <section className="founder-signature-section">
        <div className="founder-container">

          <div className="founder-signature">

            <div>
              <h2>Ikechukwu Favour Chidindu</h2>
              <p>Founder, IFC BIZGROWTH</p>
              <span>IFC Bridge Lab</span>
            </div>

            <div className="founder-signature-brand">
              <span>IFC</span>
              <strong>BIZGROWTH</strong>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
    }

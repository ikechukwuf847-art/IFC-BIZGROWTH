import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./contact.css";

const CONTACT_EMAIL = "contactus@ifcbizgrowth.africa";
const CONTACT_PHONE = "+234 708 692 2028";
const PHONE_LINK = "+2347086922028";

const WEBSITE_URL = "https://ifcbizgrowth.africa";

export const metadata: Metadata = {
  title: "Contact Us | IFC BIZGROWTH",
  description:
    "Contact IFC BIZGROWTH for general enquiries, customer support, business promotion, marketing services and partnership opportunities across Africa.",
  keywords: [
    "Contact IFC BIZGROWTH",
    "IFC BIZGROWTH customer support",
    "African business platform",
    "Business promotion Africa",
    "Business marketing services",
    "IFC BIZGROWTH contact information",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact IFC BIZGROWTH | Get in Touch",
    description:
      "Have questions about business discovery, promotion, marketing services or partnerships? Get in touch with IFC BIZGROWTH.",
    url: `${WEBSITE_URL}/contact`,
    siteName: "IFC BIZGROWTH",
    type: "website",
    images: [
      {
        url: "/ifc-biz-growth.png",
        width: 1200,
        height: 630,
        alt: "IFC BIZGROWTH",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact IFC BIZGROWTH",
    description:
      "Get in touch with IFC BIZGROWTH for enquiries, support and business opportunities.",
    images: ["/ifc-biz-growth.png"],
  },
};

export default function ContactPage() {
  return (
    <main className="contact-page">

      {/* HEADER */}
      <header className="contact-header">
        <div className="contact-header-inner">

          <Link href="/" className="contact-logo">
            <Image
              src="/ifc-biz-growth.png"
              alt="IFC BIZGROWTH"
              width={170}
              height={55}
              priority
            />
          </Link>

          <nav className="contact-nav" aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/businesses">Businesses</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
            <Link href="/contact" className="active" aria-current="page">
              Contact
            </Link>
          </nav>

          <Link href="/login" className="contact-business-btn">
            Business Login
          </Link>

        </div>
      </header>

      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero-inner">

          <div className="contact-hero-content">
            <span className="contact-eyebrow">
              CONTACT IFC BIZGROWTH
            </span>

            <h1>
              We're here to help
              <span> your business grow.</span>
            </h1>

            <p>
              Have a question about IFC BIZGROWTH, business promotion,
              marketing services, or partnerships? Reach out to our team
              through any of the channels below.
            </p>
          </div>

          <div className="contact-hero-image">
            <Image
              src="/ifc-biz-growth.png"
              alt="IFC BIZGROWTH business platform"
              width={320}
              height={110}
              priority
            />
          </div>

        </div>
      </section>

      {/* CONTACT OPTIONS */}
      <section className="contact-options-section">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span>GET IN TOUCH</span>
            <h2>How can we help?</h2>
            <p>
              Choose the contact channel that best matches your enquiry.
            </p>
          </div>

          <div className="contact-options-grid">

            {/* GENERAL ENQUIRIES */}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact-card"
            >
              <div className="contact-card-icon">✉</div>

              <div>
                <span className="contact-card-label">
                  General Enquiries
                </span>

                <h3>{CONTACT_EMAIL}</h3>

                <p>
                  For general questions and information about IFC BIZGROWTH.
                </p>
              </div>

              <span className="contact-arrow">→</span>
            </a>

            {/* CUSTOMER SUPPORT */}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact-card"
            >
              <div className="contact-card-icon">?</div>

              <div>
                <span className="contact-card-label">
                  Customer Support
                </span>

                <h3>{CONTACT_EMAIL}</h3>

                <p>
                  For assistance relating to your IFC BIZGROWTH experience.
                </p>
              </div>

              <span className="contact-arrow">→</span>
            </a>

            {/* PARTNERSHIPS */}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact-card"
            >
              <div className="contact-card-icon">↗</div>

              <div>
                <span className="contact-card-label">
                  Partnerships
                </span>

                <h3>{CONTACT_EMAIL}</h3>

                <p>
                  For partnership, collaboration and business enquiries.
                </p>
              </div>

              <span className="contact-arrow">→</span>
            </a>

            {/* PHONE */}
            <a
              href={`tel:${PHONE_LINK}`}
              className="contact-card"
            >
              <div className="contact-card-icon">☎</div>

              <div>
                <span className="contact-card-label">
                  Phone
                </span>

                <h3>{CONTACT_PHONE}</h3>

                <p>
                  Speak with the IFC BIZGROWTH team directly.
                </p>
              </div>

              <span className="contact-arrow">→</span>
            </a>

          </div>
        </div>
      </section>

      {/* WHATSAPP */}
      <section className="contact-whatsapp-section">
        <div className="contact-container">

          <div className="contact-whatsapp-card">

            <div className="whatsapp-content">

              <span className="whatsapp-label">
                QUICK SUPPORT
              </span>

              <h2>Chat with us on WhatsApp</h2>

              <p>
                For quick enquiries, you can contact the IFC BIZGROWTH
                team directly on WhatsApp.
              </p>

              <a
                href={`https://wa.me/${PHONE_LINK.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-button"
              >
                Chat on WhatsApp
                <span>→</span>
              </a>

            </div>

            <div className="whatsapp-number">
              <span>WhatsApp</span>
              <strong>{CONTACT_PHONE}</strong>
            </div>

          </div>
        </div>
      </section>

      {/* BUSINESS ENQUIRIES */}
      <section className="contact-business-section">
        <div className="contact-container">

          <div className="business-contact-grid">

            <div>
              <span className="contact-eyebrow">
                FOR BUSINESSES
              </span>

              <h2>
                Looking to grow your business?
              </h2>

              <p>
                IFC BIZGROWTH helps businesses build visibility,
                reach customers and promote their products and services.
              </p>

              <Link
                href="/business/create"
                className="business-contact-button"
              >
                Get Started
                <span>→</span>
              </Link>
            </div>

            <div className="business-info-box">

              <div className="business-info-item">
                <span>Business enquiries</span>
                <strong>{CONTACT_EMAIL}</strong>
              </div>

              <div className="business-info-item">
                <span>Partnerships</span>
                <strong>{CONTACT_EMAIL}</strong>
              </div>

              <div className="business-info-item">
                <span>Customer support</span>
                <strong>{CONTACT_EMAIL}</strong>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* OFFICE HOURS */}
      <section className="contact-hours-section">
        <div className="contact-container">

          <div className="hours-card">

            <div className="hours-icon">
              ◷
            </div>

            <div className="hours-content">
              <span>OFFICE HOURS</span>

              <h2>Monday – Friday</h2>

              <p>
                8:00 AM – 6:00 PM
              </p>
            </div>

            <div className="hours-status">
              <span className="status-dot"></span>
              <span>Available during business hours</span>
            </div>

          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="contact-social-section">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span>STAY CONNECTED</span>

            <h2>Follow IFC BIZGROWTH</h2>

            <p>
              Follow us for business opportunities, updates, and growth resources.
            </p>
          </div>

          <div className="social-placeholder-grid">

            {/* FACEBOOK */}
            <a
              href="https://www.facebook.com/share/1CAxzZJvEe/"
              className="social-placeholder"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow IFC BIZGROWTH on Facebook"
            >
              <img
                src="https://cdn.simpleicons.org/facebook/1877F2"
                alt=""
                width="32"
                height="32"
              />

              <div>
                <strong>Facebook</strong>
                <span>Follow us</span>
              </div>
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/ifc.bizgrowth/"
              className="social-placeholder"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow IFC BIZGROWTH on Instagram"
            >
              <img
                src="https://cdn.simpleicons.org/instagram/E4405F"
                alt=""
                width="32"
                height="32"
              />

              <div>
                <strong>Instagram</strong>
                <span>@ifc.bizgrowth</span>
              </div>
            </a>

            {/* TIKTOK */}
            <a
              href="https://www.tiktok.com/@ifcbizgrowth"
              className="social-placeholder"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow IFC BIZGROWTH on TikTok"
            >
              <img
                src="https://cdn.simpleicons.org/tiktok/000000"
                alt=""
                width="32"
                height="32"
              />

              <div>
                <strong>TikTok</strong>
                <span>@ifcbizgrowth</span>
              </div>
            </a>

            {/* X */}
            <a
              href="https://x.com/ifcbizgrowth"
              className="social-placeholder"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow IFC BIZGROWTH on X"
            >
              <img
                src="https://cdn.simpleicons.org/x/000000"
                alt=""
                width="32"
                height="32"
              />

              <div>
                <strong>X</strong>
                <span>@ifcbizgrowth</span>
              </div>
            </a>

            {/* YOUTUBE */}
            <a
              href="https://www.youtube.com/@ifcbizgrowth"
              className="social-placeholder"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe to IFC BIZGROWTH on YouTube"
            >
              <img
                src="https://cdn.simpleicons.org/youtube/FF0000"
                alt=""
                width="32"
                height="32"
              />

              <div>
                <strong>YouTube</strong>
                <span>@ifcbizgrowth</span>
              </div>
            </a>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="contact-footer">
        <div className="contact-container">

          <div className="footer-main">

            <div className="footer-brand">

              <Image
                src="/ifc-biz-growth.png"
                alt="IFC BIZGROWTH"
                width={160}
                height={52}
              />

              <p>
                Building opportunities for African businesses
                to grow, connect and reach more customers.
              </p>

              <span className="parent-company">
                An IFC Bridge Lab company
              </span>

            </div>

            <div className="footer-column">
              <h3>Company</h3>

              <Link href="/about">About Us</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/contact">Contact Us</Link>
              <Link href="/how-it-works">How It Works</Link>
            </div>

            <div className="footer-column">
              <h3>Businesses</h3>

              <Link href="/businesses">Find Businesses</Link>
              <Link href="/business/create">Register Business</Link>
              <Link href="/login">Business Login</Link>
            </div>

            <div className="footer-column">
              <h3>Contact</h3>

              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>

              <a href={`tel:${PHONE_LINK}`}>
                {CONTACT_PHONE}
              </a>

              <a
                href={`https://wa.me/${PHONE_LINK.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>

          </div>

          <div className="footer-bottom">

            <span>
              © {new Date().getFullYear()} IFC BIZGROWTH. All rights reserved.
            </span>

            <div>
              <Link href="/privacy">Privacy Policy</Link>

              <Link href="/terms">Terms &amp; Conditions</Link>

              <Link href="/cookies">Cookie Policy</Link>

              <Link href="/payments-refunds-cancellation">
                Payments, Refunds &amp; Cancellation
              </Link>

              <Link href="/acceptable-use">
                Acceptable Use
              </Link>

              <Link href="/account-deletion-policy">
                Account Deletion
              </Link>

              <Link href="/advertising-policy">
                Advertising Policy
              </Link>

              <Link href="/business-listing-policy">
                Business Listing Policy
              </Link>

              <Link href="/intellectual-property-policy">
                Intellectual Property
              </Link>
            </div>

          </div>

        </div>
      </footer>

    </main>
  );
  }

import type { Metadata } from "next";
import Link from "next/link";
import "./download.css";

export const metadata: Metadata = {
  title: "Download IFC BIZGROWTH App",
  description:
    "Download the IFC BIZGROWTH Android app. Discover businesses, explore products and services, and connect with businesses across Africa.",
  alternates: {
    canonical: "https://ifcbizgrowth.africa/download",
  },
  openGraph: {
    title: "Download IFC BIZGROWTH",
    description:
      "Discover. Connect. Grow. Get the IFC BIZGROWTH Android app.",
    url: "https://ifcbizgrowth.africa/download",
    siteName: "IFC BIZGROWTH",
    type: "website",
  },
};

const features = [
  {
    icon: "◈",
    title: "Discover businesses",
    description:
      "Find businesses around you and explore different categories, locations and industries.",
    color: "green",
  },
  {
    icon: "⌕",
    title: "Find products and services",
    description:
      "Explore products and services offered by businesses and discover what you need.",
    color: "yellow",
  },
  {
    icon: "↗",
    title: "Connect with businesses",
    description:
      "Access business contact information and connect directly with service providers.",
    color: "green",
  },
  {
    icon: "✓",
    title: "Explore verified businesses",
    description:
      "See business verification information and make more informed discovery decisions.",
    color: "yellow",
  },
];

function GooglePlayIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      width="34"
      height="34"
      aria-hidden="true"
    >
      <path
        fill="#00D7FE"
        d="M5 3.5 27 24 5 44.5z"
      />
      <path
        fill="#00F076"
        d="m5 3.5 26 15-4 5.5z"
      />
      <path
        fill="#FFCE00"
        d="m27 18.5 13 7.5-13 7.5-13-9.5z"
      />
      <path
        fill="#FF3A44"
        d="m5 44.5 26-15-4-5.5z"
      />
    </svg>
  );
}

function GooglePlayBadge() {
  return (
    <a
      href="#"
      className="google-play-badge"
      aria-label="Get IFC BIZGROWTH on Google Play"
    >
      <GooglePlayIcon />

      <span>
        <small>GET IT ON</small>
        <strong>Google Play</strong>
      </span>
    </a>
  );
}

export default function DownloadPage() {
  return (
    <main className="ifc-download">

      {/* HEADER */}

      <header className="download-header">
        <div className="download-header-inner">

          <Link href="/" className="download-logo">
            <span className="logo-symbol">IFC</span>

            <span>
              IFC <strong>BIZGROWTH</strong>
            </span>
          </Link>

          <a href="#download" className="header-download">
            <span>▯</span>
            Get the app
          </a>

          <details className="download-menu">
            <summary aria-label="Open navigation menu">
              <span></span>
              <span></span>
              <span></span>
            </summary>

            <nav>
              <Link href="/">Home</Link>
              <Link href="/businesses">Discover businesses</Link>
              <Link href="/about">About us</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/privacy">Privacy policy</Link>
            </nav>
          </details>

        </div>
      </header>


      {/* INTRODUCTION */}

      <section className="download-intro">

        <span className="section-tag">
          DISCOVER. CONNECT. GROW.
        </span>

        <h1>
          Your world of
          <span> businesses,</span>
          all in one place.
        </h1>

        <p>
          Discover businesses, explore products and services,
          and connect with businesses across Africa.
          Everything you need to discover more is right
          at your fingertips.
        </p>

        <a href="#download" className="intro-button">
          Get the IFC BIZGROWTH app
          <span>→</span>
        </a>

      </section>


      {/* FEATURES */}

      <section className="download-benefits">

        <div className="benefits-heading">
          <span className="section-tag">
            BUILT FOR DISCOVERY
          </span>

          <h2>
            Everything you need
            <br />
            to discover more.
          </h2>

          <p>
            A simpler way to find businesses and connect
            with the services you need.
          </p>
        </div>

        <div className="benefits-list">

          {features.map((feature, index) => (
            <article className="benefit-card" key={feature.title}>

              <div className={`benefit-icon ${feature.color}`}>
                {feature.icon}
              </div>

              <div className="benefit-content">
                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>

            </article>
          ))}

        </div>

      </section>


      {/* APP DOWNLOAD SECTION */}

      <section className="download-app-section" id="download">

        <div className="download-app-content">

          <span className="section-tag light-tag">
            TAKE IFC BIZGROWTH WITH YOU
          </span>

          <h2>
            Download the
            <span> IFC BIZGROWTH </span>
            app.
          </h2>

          <p>
            Your next discovery is just a tap away.
            Download the Android app and start exploring
            businesses, products and services.
          </p>

          <div className="download-buttons">

            <GooglePlayBadge />

            <a
              href="#"
              className="apk-download-button"
            >
              <span className="apk-icon">↓</span>

              <span>
                <small>ANDROID INSTALLATION</small>
                <strong>Download APK</strong>
              </span>
            </a>

          </div>

          <p className="download-note">
            Android only. APK installation may require
            permission to install apps from this source.
          </p>

        </div>

        {/* PHONE MOCKUPS */}

        <div className="download-phone-visual">

          <div className="phone phone-one">

            <div className="phone-speaker"></div>

            <div className="phone-screen">

              <div className="mock-status">
                9:41
                <span>● ● ▰</span>
              </div>

              <div className="mock-header">
                <strong>IFC BIZGROWTH</strong>
                <span>☰</span>
              </div>

              <div className="mock-welcome">
                <small>WELCOME</small>
                <h3>
                  Discover businesses
                  around you.
                </h3>
              </div>

              <div className="mock-search">
                ⌕ Search businesses...
              </div>

              <h4>Explore categories</h4>

              <div className="mock-categories">
                <span>Fashion</span>
                <span>Food</span>
                <span>Services</span>
                <span>More</span>
              </div>

              <h4>Discover businesses</h4>

              <div className="mock-business">
                <div className="mock-business-image">
                  IFC
                </div>

                <div>
                  <strong>Business profile</strong>
                  <small>Products & services</small>
                  <small>Business information</small>
                </div>
              </div>

              <div className="mock-bottom">
                <span>⌂</span>
                <span>⌕</span>
                <span>♡</span>
                <span>◉</span>
              </div>

            </div>

          </div>


          <div className="phone phone-two">

            <div className="phone-speaker"></div>

            <div className="phone-screen">

              <div className="mock-status">
                9:41
                <span>● ● ▰</span>
              </div>

              <div className="mock-header">
                <strong>IFC BIZGROWTH</strong>
                <span>☰</span>
              </div>

              <div className="mock-second-welcome">
                <small>EXPLORE MORE</small>

                <h3>
                  Find what
                  you need.
                </h3>
              </div>

              <h4>Products and services</h4>

              <div className="mock-product">
                <div className="mock-product-image"></div>

                <div>
                  <strong>Explore products</strong>
                  <small>Discover more options</small>
                </div>
              </div>

              <div className="mock-product">
                <div className="mock-product-image second"></div>

                <div>
                  <strong>Explore services</strong>
                  <small>Connect with businesses</small>
                </div>
              </div>

              <div className="mock-bottom">
                <span>⌂</span>
                <span>⌕</span>
                <span>♡</span>
                <span>◉</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* FINAL SECTION */}

      <section className="download-final">

        <span className="section-tag">
          YOUR NEXT DISCOVERY STARTS HERE
        </span>

        <h2>
          Discover.
          <span> Connect.</span>
          Grow.
        </h2>

        <p>
          Get started with IFC BIZGROWTH today.
        </p>

        <GooglePlayBadge />

        <a href="#" className="final-apk-link">
          Prefer installing manually? Download APK →
        </a>

      </section>


      {/* FOOTER */}

      <footer className="download-footer">

        <div className="footer-brand">
          IFC <strong>BIZGROWTH</strong>
        </div>

        <p>
          Building connections between businesses
          and the people who need them.
        </p>

        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>

        <small>
          © {new Date().getFullYear()} IFC BIZGROWTH.
          All rights reserved.
        </small>

      </footer>

    </main>
  );
    }

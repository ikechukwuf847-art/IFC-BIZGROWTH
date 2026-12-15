import type { Metadata } from "next";
import Link from "next/link";
import "./cookie.css";

const siteUrl = "https://ifcbizgrowth.africa";
const officialEmail = "contactus@ifcbizgrowth.africa";
const officialPhone = "+234 708 692 2028";
const phoneLink = "+234708692028";

export const metadata: Metadata = {
  title: "Cookie Policy | IFC BIZGROWTH",

  description:
    "Learn how IFC BIZGROWTH uses cookies and similar technologies for authentication, website functionality, security and user experience.",

  alternates: {
    canonical: `${siteUrl}/cookies`,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "IFC BIZGROWTH",
    title: "Cookie Policy | IFC BIZGROWTH",
    description:
      "Understand how IFC BIZGROWTH uses cookies and similar technologies to support authentication, security and website functionality.",
    url: `${siteUrl}/cookies`,
  },

  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy | IFC BIZGROWTH",
    description:
      "Learn about cookies and similar technologies used by IFC BIZGROWTH.",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "cookies", title: "2. What Are Cookies?" },
  { id: "usage", title: "3. How We Use Cookies" },
  { id: "categories", title: "4. Cookie Categories" },
  { id: "third-party", title: "5. Third-Party Technologies" },
  { id: "management", title: "6. Managing Cookies" },
  { id: "retention", title: "7. Cookie Retention" },
  { id: "personal-data", title: "8. Cookies and Personal Information" },
  { id: "changes", title: "9. Changes to This Policy" },
  { id: "contact", title: "10. Contact Us" },
];

export default function CookiePolicyPage() {
  return (
    <main className="cookie-page">

      <header className="cookie-hero">
        <div className="cookie-container">

          <span className="cookie-label">
            LEGAL INFORMATION
          </span>

          <h1>Cookie Policy</h1>

          <p className="cookie-hero-description">
            This policy explains how IFC BIZGROWTH uses cookies
            and similar technologies to support website
            functionality, authentication, security and user
            experience.
          </p>

          <div className="cookie-meta">
            <span>Operated by: IFC Bridge Lab</span>
            <span>Effective Date: 1 December 2026</span>
            <span>Last Updated: 1 December 2026</span>
          </div>

        </div>
      </header>

      <div className="cookie-container cookie-layout">

        <aside className="cookie-sidebar">
          <div className="cookie-sidebar-inner">

            <h2>On this page</h2>

            <nav aria-label="Cookie Policy navigation">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                >
                  {section.title}
                </a>
              ))}
            </nav>

          </div>
        </aside>

        <article className="cookie-content">

          <section id="introduction">
            <h2>1. Introduction</h2>

            <p>
              This Cookie Policy explains how IFC BIZGROWTH
              uses cookies and similar technologies when
              visitors access our website.
            </p>

            <p>
              IFC BIZGROWTH is operated under IFC Bridge Lab.
            </p>

            <p>
              We use cookies and similar technologies where
              necessary to support website functionality,
              authentication, security and other purposes
              described in this policy.
            </p>

            <p>
              This policy should be read alongside our{" "}
              <Link href="/privacy">Privacy Policy</Link> and{" "}
              <Link href="/terms">Terms and Conditions</Link>.
            </p>
          </section>

          <section id="cookies">
            <h2>2. What Are Cookies?</h2>

            <p>
              Cookies are small text files stored on a user's
              device when they visit a website.
            </p>

            <p>
              They help websites recognize browsers, maintain
              sessions, remember preferences and support
              certain website functions.
            </p>

            <p>
              Similar technologies may include:
            </p>

            <ul>
              <li>Browser storage.</li>
              <li>Session storage.</li>
              <li>Local storage.</li>
              <li>Tracking pixels.</li>
              <li>
                Other technologies used to store or access
                information on a device.
              </li>
            </ul>
          </section>

          <section id="usage">
            <h2>3. How We Use Cookies and Similar Technologies</h2>

            <p>
              IFC BIZGROWTH uses or may use cookies and similar
              technologies for the following purposes,
              depending on the features and services implemented.
            </p>

            <h3>3.1 Authentication and Account Sessions</h3>

            <p>
              Our website uses Supabase authentication
              infrastructure to support account access and
              authenticated sessions.
            </p>

            <p>
              Authentication cookies may help:
            </p>

            <ul>
              <li>Maintain authenticated user sessions.</li>
              <li>Support login and account access.</li>
              <li>Maintain session information between requests.</li>
              <li>Support access to protected business dashboard areas.</li>
              <li>Help manage authentication and session renewal.</li>
            </ul>

            <h3>3.2 Essential Website Functionality</h3>

            <p>
              Certain cookies and similar technologies may
              support essential website operations, including:
            </p>

            <ul>
              <li>Website navigation.</li>
              <li>Authentication and session management.</li>
              <li>Access to protected website features.</li>
              <li>Security-related functionality.</li>
            </ul>

            <h3>3.3 Security and Reliability</h3>

            <p>
              Technologies used by our website infrastructure
              may support security, service reliability and
              the identification of technical problems.
            </p>

            <h3>3.4 User Preferences</h3>

            <p>
              Where implemented, browser storage or similar
              technologies may remember user preferences and
              settings.
            </p>

            <h3>3.5 Analytics and Advertising</h3>

            <p>
              If analytics or advertising technologies are
              introduced, they may be used to measure website
              usage, understand visitor interactions, deliver
              advertisements or measure advertising performance.
            </p>

            <p>
              Such technologies will be used subject to
              applicable privacy and consent requirements.
            </p>
          </section>

          <section id="categories">
            <h2>4. Cookie Categories</h2>

            <p>
              Depending on the technologies implemented on
              IFC BIZGROWTH, cookies and similar technologies
              may fall into the following categories:
            </p>

            <div className="cookie-table-wrapper">
              <table className="cookie-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Purpose</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Strictly Necessary</td>
                    <td>
                      Supports essential website functionality,
                      authentication and account sessions.
                    </td>
                  </tr>

                  <tr>
                    <td>Functional</td>
                    <td>
                      Supports user preferences and additional
                      website functionality where implemented.
                    </td>
                  </tr>

                  <tr>
                    <td>Analytics</td>
                    <td>
                      May help measure website usage and
                      performance if analytics technologies
                      are implemented.
                    </td>
                  </tr>

                  <tr>
                    <td>Advertising</td>
                    <td>
                      May support advertising delivery and
                      measurement if advertising technologies
                      are implemented.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              Not all categories are necessarily active on
              the website at all times.
            </p>
          </section>

          <section id="third-party">
            <h2>5. Third-Party Technologies</h2>

            <p>
              IFC BIZGROWTH relies on third-party infrastructure
              and services to operate certain website functions.
            </p>

            <h3>5.1 Supabase</h3>

            <p>
              Supabase provides backend and authentication
              infrastructure used by IFC BIZGROWTH.
            </p>

            <p>
              Our Supabase SSR implementation uses browser
              cookies to support authentication and session
              management.
            </p>

            <h3>5.2 Cloudflare</h3>

            <p>
              Cloudflare provides website hosting and
              infrastructure services.
            </p>

            <p>
              Depending on the services and configurations
              used, Cloudflare technologies may support
              website delivery, security and performance.
            </p>

            <h3>5.3 Other Service Providers</h3>

            <p>
              Additional providers may be integrated where
              necessary to support platform functionality,
              analytics, advertising, security or related
              services.
            </p>

            <p>
              Third-party technologies may operate under
              their respective privacy policies and terms.
            </p>
          </section>

          <section id="management">
            <h2>6. Managing Cookies</h2>

            <p>
              Users can manage or restrict cookies through
              their browser settings.
            </p>

            <p>
              Depending on the browser, users may be able to:
            </p>

            <ul>
              <li>View stored cookies.</li>
              <li>Delete existing cookies.</li>
              <li>Block cookies from specific websites.</li>
              <li>Block third-party cookies.</li>
              <li>Receive notifications about stored cookies.</li>
            </ul>

            <p>
              Blocking or deleting essential authentication
              cookies may prevent users from remaining logged
              in or accessing certain account features.
            </p>

            <p>
              Where applicable law requires consent before
              non-essential cookies or similar technologies
              are used, IFC BIZGROWTH will provide an
              appropriate consent mechanism.
            </p>
          </section>

          <section id="retention">
            <h2>7. Cookie Retention</h2>

            <p>
              Cookies may be stored for different periods
              depending on their purpose and configuration.
            </p>

            <h3>7.1 Session Cookies</h3>

            <p>
              Session cookies are generally removed when
              the browser session ends.
            </p>

            <h3>7.2 Persistent Cookies</h3>

            <p>
              Persistent cookies remain stored for a defined
              period or until deleted by the user.
            </p>

            <p>
              Authentication cookie duration and renewal
              behaviour may depend on the relevant
              authentication configuration.
            </p>

            <p>
              The actual duration of individual cookies
              depends on the service and technology using them.
            </p>
          </section>

          <section id="personal-data">
            <h2>8. Cookies and Personal Information</h2>

            <p>
              Some cookies and similar technologies may
              process information associated with an
              identifiable individual or device.
            </p>

            <p>
              Where this occurs, the processing is also
              governed by our Privacy Policy and applicable
              data protection laws.
            </p>

            <p>
              For more information about personal information
              collected, processed, stored or shared through
              IFC BIZGROWTH, please read our{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </section>

          <section id="changes">
            <h2>9. Changes to This Cookie Policy</h2>

            <p>
              We may update this Cookie Policy when our
              website technologies, services or legal
              obligations change.
            </p>

            <p>
              Any updated version will be published on our
              website with a revised Last Updated date.
            </p>

            <p>
              Users are encouraged to review this page
              periodically to remain informed about our
              use of cookies and similar technologies.
            </p>
          </section>

          <section id="contact">
            <h2>10. Contact Us</h2>

            <p>
              For questions, concerns or requests relating
              to this Cookie Policy, please contact:
            </p>

            <div className="cookie-contact-card">
              <h3>IFC Bridge Lab</h3>

              <p>
                <strong>Platform:</strong> IFC BIZGROWTH
              </p>

              <p>
                <strong>Website:</strong>{" "}
                <a
                  href={siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ifcbizgrowth.africa
                </a>
              </p>

              <p>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${officialEmail}`}>
                  {officialEmail}
                </a>
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                <a href={`tel:${phoneLink}`}>
                  {officialPhone}
                </a>
              </p>

            </div>
          </section>

          <footer className="cookie-footer">
            <p>End of Cookie Policy</p>
            <span>
              © 2026 IFC BIZGROWTH. All rights reserved.
            </span>
          </footer>

        </article>
      </div>
    </main>
  );
  }

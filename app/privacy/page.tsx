import type { Metadata } from "next";
import "./privacy.css";

const siteUrl = "https://ifcbizgrowth.africa";

export const metadata: Metadata = {
  title: "Privacy Policy | IFC BIZGROWTH",

  description:
    "Read the IFC BIZGROWTH Privacy Policy to understand how IFC Bridge Lab collects, uses, stores, protects and shares personal information across its website and mobile application.",

  alternates: {
    canonical: `${siteUrl}/privacy`,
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
    url: `${siteUrl}/privacy`,
    siteName: "IFC BIZGROWTH",
    title: "Privacy Policy | IFC BIZGROWTH",
    description:
      "Learn how IFC BIZGROWTH handles personal information, protects user data and respects privacy across its digital services.",
  },

  twitter: {
    card: "summary",
    title: "Privacy Policy | IFC BIZGROWTH",
    description:
      "Understand how IFC BIZGROWTH collects, uses and protects personal information.",
  },
};

const sections = [
  ["introduction", "Introduction"],
  ["who-we-are", "Who We Are"],
  ["information-we-collect", "Information We Collect"],
  ["how-we-use-information", "How We Use Information"],
  ["legal-bases", "Legal Bases for Processing"],
  ["public-information", "Public Business Information"],
  ["sharing-information", "How We Share Information"],
  ["security", "Data Storage and Security"],
  ["retention", "Data Retention"],
  ["account-deletion", "Account and Personal Data Deletion"],
  ["user-rights", "User Rights"],
  ["cookies", "Cookies and Similar Technologies"],
  ["international-processing", "International Data Processing"],
  ["childrens-privacy", "Children's Privacy"],
  ["third-party-services", "Third-Party Websites and Services"],
  ["policy-changes", "Changes to This Privacy Policy"],
  ["contact", "Contact Us"],
];

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">

        {/* HEADER */}

        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Privacy Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            LEGAL & PRIVACY
          </div>

          <h1>Privacy Policy</h1>

          <p className="privacy-intro">
            Your privacy matters to us. Learn how IFC BIZGROWTH
            collects, uses, stores, protects and manages your
            personal information when you use our website,
            mobile application and related services.
          </p>

          <div className="privacy-meta">
            <div>
              <span>Effective Date</span>
              <strong>29 November 2026</strong>
            </div>

            <div>
              <span>Last Updated</span>
              <strong>29 November 2026</strong>
            </div>
          </div>
        </header>

        {/* CONTENT LAYOUT */}

        <div className="privacy-layout">

          {/* TABLE OF CONTENTS */}

          <aside className="privacy-sidebar">
            <div className="privacy-sidebar-inner">
              <h2>On This Page</h2>

              <nav aria-label="Privacy policy sections">
                {sections.map(([id, title], index) => (
                  <a key={id} href={`#${id}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {title}
                  </a>
                ))}
              </nav>

              <div className="privacy-sidebar-contact">
                <strong>Have a privacy question?</strong>
                <p>Our team is available to receive your enquiries.</p>

                <a href="mailto:contactus@ifcbizgrowth.africa">
                  Contact Us
                </a>
              </div>
            </div>
          </aside>

          {/* POLICY CONTENT */}

          <article className="privacy-content">

            <section id="introduction">
              <h2>1. Introduction</h2>

              <p>
                Welcome to IFC BIZGROWTH.
              </p>

              <p>
                IFC BIZGROWTH is a business discovery and
                digital business-growth platform operated
                under IFC Bridge Lab.
              </p>

              <p>
                The platform helps users discover businesses,
                products and services, connect with businesses,
                manage business listings, and access advertising
                and marketing-related services.
              </p>

              <p>
                This Privacy Policy explains how IFC Bridge Lab
                collects, uses, stores, processes, protects and
                shares personal information when users access
                IFC BIZGROWTH through its website, mobile
                application and related services.
              </p>

              <p>
                We are committed to handling personal
                information responsibly and in accordance
                with applicable data protection laws,
                including the Nigeria Data Protection Act 2023
                where applicable.
              </p>

              <p>
                By using IFC BIZGROWTH, you acknowledge that
                you have read this Privacy Policy.
              </p>
            </section>

            <section id="who-we-are">
              <h2>2. Who We Are</h2>

              <div className="privacy-info-box">
                <p><strong>Operating Organization:</strong> IFC Bridge Lab</p>
                <p><strong>Platform:</strong> IFC BIZGROWTH</p>
                <p>
                  <strong>Website:</strong>{" "}
                  <a href={siteUrl}>https://ifcbizgrowth.africa</a>
                </p>
                <p>
                  <strong>Privacy Contact:</strong>{" "}
                  <a href="mailto:contactus@ifcbizgrowth.africa">
                    contactus@ifcbizgrowth.africa
                  </a>
                </p>
              </div>

              <p>
                IFC BIZGROWTH operates under IFC Bridge Lab,
                which is responsible for the operation and
                administration of the platform.
              </p>

              <p>
                For privacy-related questions, requests or
                complaints, contact us using the email address
                above.
              </p>
            </section>

            <section id="information-we-collect">
              <h2>3. Information We Collect</h2>

              <p>
                The information processed by IFC BIZGROWTH
                depends on the features users access and the
                information they submit.
              </p>

              <h3>3.1 Account and Profile Information</h3>

              <p>This may include:</p>

              <ul>
                <li>Name and profile information.</li>
                <li>Email address.</li>
                <li>Account identification details.</li>
                <li>Authentication-related information.</li>
                <li>Account preferences and profile updates.</li>
              </ul>

              <h3>3.2 Business Information</h3>

              <p>
                When a business creates or manages a listing,
                information may include:
              </p>

              <ul>
                <li>Business name and description.</li>
                <li>Business category and subcategory.</li>
                <li>Business contact information.</li>
                <li>Business address and operating locations.</li>
                <li>Opening hours.</li>
                <li>Products and services.</li>
                <li>Business photographs and uploaded media.</li>
                <li>Website and social media links.</li>
                <li>Business promotions.</li>
                <li>Information submitted for business verification.</li>
              </ul>

              <p>
                Some business information may be publicly
                visible to visitors.
              </p>

              <h3>3.3 Business Account and Membership Information</h3>

              <p>
                Where business accounts support multiple
                members, we may process information relating to:
              </p>

              <ul>
                <li>Business ownership.</li>
                <li>Business membership.</li>
                <li>Member account identifiers.</li>
                <li>Assigned access and management permissions.</li>
              </ul>

              <h3>3.4 Reviews and User Submissions</h3>

              <p>
                Where users submit reviews or other content,
                we may process:
              </p>

              <ul>
                <li>Review content.</li>
                <li>Associated business information.</li>
                <li>Publication status.</li>
                <li>Submission and moderation records.</li>
              </ul>

              <h3>3.5 Advertising and Usage Information</h3>

              <p>
                Our internal advertising and analytics systems
                support the processing of:
              </p>

              <ul>
                <li>Advertisement impressions.</li>
                <li>Advertisement clicks and other interactions.</li>
                <li>Campaign and advertisement identifiers.</li>
                <li>Visitor identifiers and session identifiers.</li>
                <li>Advertisement placement information.</li>
                <li>Page URLs and referral information.</li>
                <li>Advertising performance statistics.</li>
              </ul>

              <p>
                These records help us measure advertising
                performance, detect misuse and improve
                the platform.
              </p>

              <h3>3.6 Payments and Financial Records</h3>

              <p>
                When users purchase paid services, we may
                process records such as:
              </p>

              <ul>
                <li>Payment order identifiers.</li>
                <li>Transaction references.</li>
                <li>Payment amounts and currencies.</li>
                <li>Payment status.</li>
                <li>Invoices and invoice items.</li>
                <li>Refund records.</li>
                <li>Related business and service information.</li>
              </ul>

              <p>
                Payments may be processed through third-party
                payment providers, including Paystack.
                The exact payment information handled by
                third-party payment providers and returned
                to our platform depends on the relevant
                integration.
              </p>

              <h3>3.7 Marketing Service Information</h3>

              <p>
                When users request marketing or promotional
                services, we may process:
              </p>

              <ul>
                <li>Service requests.</li>
                <li>Selected marketing services.</li>
                <li>Campaign-related information.</li>
                <li>Uploaded files associated with requests.</li>
                <li>Request status and administrative records.</li>
              </ul>

              <h3>3.8 Customer Support and Reports</h3>

              <p>
                When users contact support or submit reports,
                we may process information contained in their
                submissions, account identifiers and records
                needed to investigate and respond.
              </p>

              <h3>3.9 Authentication and Security Information</h3>

              <p>
                Our backend includes authentication-related
                records, including one-time password records
                used for supported account processes.
              </p>

              <p>These may involve:</p>

              <ul>
                <li>Verification codes or related authentication records.</li>
                <li>Account identifiers.</li>
                <li>Authentication purpose.</li>
                <li>Attempt and expiry information.</li>
              </ul>

              <p>
                Users should never share their passwords or
                verification codes with anyone claiming to
                represent IFC BIZGROWTH.
              </p>

              <h3>3.10 Technical and Notification Information</h3>

              <p>
                Depending on the services used, we may process
                technical information and notification-related
                records necessary to operate accounts, deliver
                service communications and maintain platform
                security.
              </p>

              <p>
                We do not currently use additional third-party
                analytics or advertising-tracking SDKs beyond
                the services identified in this Privacy Policy.
                Any future integrations that change our data
                practices will be reflected in an updated policy
                where appropriate.
              </p>
            </section>

            <section id="how-we-use-information">
              <h2>4. How We Use Information</h2>

              <p>We may use information for the following purposes:</p>

              <ol>
                <li>Creating and managing user accounts.</li>
                <li>Providing business listing and discovery services.</li>
                <li>Displaying business information, products and services.</li>
                <li>Supporting business ownership and membership management.</li>
                <li>Processing business verification submissions.</li>
                <li>Publishing and managing reviews and other user submissions.</li>
                <li>Providing advertising and marketing services.</li>
                <li>Processing payments, invoices and eligible refunds.</li>
                <li>Measuring advertisement performance.</li>
                <li>Responding to support requests and reports.</li>
                <li>Sending necessary account and service communications.</li>
                <li>Preventing fraud, abuse and unauthorized access.</li>
                <li>Maintaining, troubleshooting and improving our services.</li>
                <li>Complying with applicable legal obligations.</li>
              </ol>

              <p>
                We will not use personal information for purposes
                incompatible with the purposes for which it was
                collected without an appropriate lawful basis.
              </p>
            </section>

            <section id="legal-bases">
              <h2>5. Legal Bases for Processing</h2>

              <p>
                Where required by applicable law, we process
                personal information under one or more lawful
                bases, which may include:
              </p>

              <ul>
                <li>
                  <strong>Consent:</strong> Where a user has
                  freely agreed to a specific processing activity.
                </li>

                <li>
                  <strong>Contractual necessity:</strong> Where
                  processing is necessary to provide a requested
                  service or fulfil an agreement.
                </li>

                <li>
                  <strong>Legal obligation:</strong> Where
                  processing is necessary to comply with
                  applicable law.
                </li>

                <li>
                  <strong>Legitimate interests:</strong> Where
                  processing is necessary for legitimate
                  operational, security or service-related
                  interests and those interests do not override
                  the individual's rights.
                </li>

                <li>
                  <strong>Other lawful bases:</strong> Where
                  permitted by applicable data protection
                  legislation.
                </li>
              </ul>

              <p>
                The applicable lawful basis depends on the
                particular processing activity.
              </p>
            </section>

            <section id="public-information">
              <h2>6. Public Business Information</h2>

              <p>
                IFC BIZGROWTH is designed to make participating
                businesses discoverable.
              </p>

              <p>
                Information that a business chooses to publish
                may be visible to website visitors and
                application users.
              </p>

              <p>This may include:</p>

              <ul>
                <li>Business name.</li>
                <li>Business description.</li>
                <li>Public contact details.</li>
                <li>Business locations.</li>
                <li>Business operating hours.</li>
                <li>Products and services.</li>
                <li>Business images and media.</li>
                <li>Public social media links.</li>
                <li>Published promotions.</li>
                <li>Published reviews.</li>
              </ul>

              <p>
                Business owners are responsible for ensuring
                that information they submit is accurate and
                that they have the necessary rights and
                permissions to publish it.
              </p>

              <p>
                Users should not submit private or confidential
                information as public listing content.
              </p>
            </section>

            <section id="sharing-information">
              <h2>7. How We Share Information</h2>

              <p>
                We do not treat personal information as
                information that can be freely disclosed
                to unrelated parties.
              </p>

              <h3>7.1 Public Platform Visitors</h3>

              <p>
                Information deliberately published as part
                of a public business listing or public content
                may be accessible to other users and visitors.
              </p>

              <h3>7.2 Service Providers</h3>

              <p>
                We may use third-party providers to support
                platform operations, including:
              </p>

              <ul>
                <li>
                  <strong>Supabase:</strong> Database and
                  backend infrastructure.
                </li>

                <li>
                  <strong>Cloudflare:</strong> Website hosting
                  and related infrastructure.
                </li>

                <li>
                  <strong>Paystack:</strong> Payment processing.
                </li>

                <li>
                  <strong>Resend:</strong> Supported email delivery.
                </li>
              </ul>

              <p>
                These providers may process information as
                necessary to provide their services.
                The exact information shared with each provider
                depends on the relevant integration.
              </p>

              <h3>7.3 Legal and Regulatory Requirements</h3>

              <p>
                We may disclose information where required
                by law, valid legal process or a competent
                regulatory authority.
              </p>

              <h3>7.4 Security and Fraud Prevention</h3>

              <p>
                Information may be used or disclosed where
                reasonably necessary to investigate suspected
                fraud, abuse, security incidents or violations
                of our policies.
              </p>

              <h3>7.5 Business Transfers</h3>

              <p>
                If IFC Bridge Lab's relevant platform operations
                undergo a merger, restructuring, acquisition
                or transfer, information may be transferred
                as part of that process, subject to applicable
                legal requirements.
              </p>
            </section>

            <section id="security">
              <h2>8. Data Storage and Security</h2>

              <p>
                IFC BIZGROWTH uses technical and organizational
                measures intended to protect information against
                unauthorized access, alteration, disclosure,
                loss or destruction.
              </p>

              <p>
                Our reviewed backend database tables implement
                Row Level Security (RLS) policies.
              </p>

              <p>
                However, no internet-based platform or
                electronic storage system can be guaranteed
                to be completely secure.
              </p>

              <p>
                Users are responsible for protecting their
                login credentials and reporting suspected
                unauthorized access.
              </p>
            </section>

            <section id="retention">
              <h2>9. Data Retention</h2>

              <p>
                We retain information only for as long as
                reasonably necessary for the purposes for
                which it was collected, subject to applicable
                legal, regulatory, security and operational
                requirements.
              </p>

              <p>
                Different categories of information may require
                different retention periods.
              </p>

              <p>
                Some records, including transaction, security,
                fraud-prevention and legal compliance records,
                may need to be retained for a lawful period
                after an account is deleted.
              </p>

              <p>
                Specific retention periods will be established
                and communicated where required by applicable law.
              </p>
            </section>

            <section id="account-deletion">
              <h2>10. Account and Personal Data Deletion</h2>

              <p>
                Users may request the deletion of their
                IFC BIZGROWTH accounts and associated
                personal information.
              </p>

              <p>
                Account deletion is available through the
                application and through our external
                web-based request mechanism.
              </p>

              <div className="privacy-deletion-box">
                <div>
                  <span>ACCOUNT DELETION</span>
                  <strong>Request account deletion</strong>
                  <p>
                    Visit our dedicated account deletion
                    page to submit a deletion request.
                  </p>
                </div>

                <a
                  href={`${siteUrl}/account/delete`}
                  className="privacy-action"
                >
                  Delete Account
                </a>
              </div>

              <p>
                Users may also contact:
              </p>

              <p>
                <a href="mailto:contactus@ifcbizgrowth.africa">
                  contactus@ifcbizgrowth.africa
                </a>
              </p>

              <p>
                A deletion request may require reasonable
                verification to protect accounts against
                unauthorized deletion.
              </p>

              <p>
                Where information must be retained for legal,
                financial, security or fraud-prevention reasons,
                we may retain only the information necessary
                for that purpose for the applicable period.
              </p>

              <p>
                Where information is no longer required and
                no lawful retention exception applies, it
                should be deleted or appropriately anonymized.
              </p>
            </section>

            <section id="user-rights">
              <h2>11. User Rights</h2>

              <p>
                Subject to applicable law, users may have
                the right to:
              </p>

              <ul>
                <li>Request access to their personal information.</li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion of personal information.</li>
                <li>Object to certain processing activities.</li>
                <li>Request restriction of processing.</li>
                <li>Withdraw consent where processing relies on consent.</li>
                <li>Request information about how their personal information is processed.</li>
                <li>Lodge a complaint with the relevant data protection authority.</li>
              </ul>

              <p>
                Requests can be submitted to:
              </p>

              <p>
                <a href="mailto:contactus@ifcbizgrowth.africa">
                  contactus@ifcbizgrowth.africa
                </a>
              </p>

              <p>
                We will respond in accordance with applicable
                legal requirements.
              </p>
            </section>

            <section id="cookies">
              <h2>12. Cookies and Similar Technologies</h2>

              <p>
                Our website may use cookies or similar
                technologies where necessary for website
                functionality, security, preferences, analytics
                or other disclosed purposes.
              </p>

              <p>
                We do not currently use additional third-party
                analytics or advertising-tracking SDKs.
              </p>

              <p>
                Further information about the use of cookies
                will be provided in our Cookie Policy.
              </p>

              <p>
                Users may be able to control certain cookies
                through their browser settings.
              </p>
            </section>

            <section id="international-processing">
              <h2>13. International Data Processing</h2>

              <p>
                Some service providers may process or store
                information in countries outside the country
                where a user resides.
              </p>

              <p>
                Where international transfers of personal
                information occur, we will take steps required
                by applicable data protection laws to ensure
                appropriate safeguards are in place.
              </p>
            </section>

            <section id="childrens-privacy">
              <h2>14. Children's Privacy</h2>

              <p>
                IFC BIZGROWTH is a business discovery and
                business-services platform and is not
                specifically designed as a service for children.
              </p>

              <p>
                Users must provide accurate information and
                must have the legal capacity or appropriate
                authorization required to use services involving
                contractual or financial commitments.
              </p>

              <p>
                Where applicable law requires parental or
                guardian authorization, that requirement
                must be respected.
              </p>
            </section>

            <section id="third-party-services">
              <h2>15. Third-Party Websites and Services</h2>

              <p>
                Our platform may contain links to external
                websites, business websites, social media
                platforms and third-party services.
              </p>

              <p>
                We do not control the privacy practices of
                those external services.
              </p>

              <p>
                Users should review the privacy policies
                of third-party websites before providing
                them with personal information.
              </p>
            </section>

            <section id="policy-changes">
              <h2>16. Changes to This Privacy Policy</h2>

              <p>
                IFC Bridge Lab may update this Privacy Policy
                when IFC BIZGROWTH's services, technology,
                legal obligations or data practices change.
              </p>

              <p>
                The latest version will be published on our
                website with an updated revision date.
              </p>

              <p>
                Where required by applicable law, we will
                provide additional notice or obtain consent
                before implementing material changes.
              </p>
            </section>

            <section id="contact">
              <h2>17. Contact Us</h2>

              <p>
                For questions, complaints, requests or concerns
                relating to this Privacy Policy or personal
                information processed through IFC BIZGROWTH,
                contact:
              </p>

              <div className="privacy-contact-card">
                <span>PRIVACY CONTACT</span>

                <h3>IFC Bridge Lab</h3>

                <p>
                  <strong>Platform:</strong> IFC BIZGROWTH
                </p>

                <p>
                  <strong>Website:</strong>{" "}
                  <a href={siteUrl}>
                    ifcbizgrowth.africa
                  </a>
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:contactus@ifcbizgrowth.africa">
                    contactus@ifcbizgrowth.africa
                  </a>
                </p>

                <a
                  href="mailto:contactus@ifcbizgrowth.africa"
                  className="privacy-action"
                >
                  Contact Privacy Support
                </a>
              </div>
            </section>

            {/* POLICY FOOTER */}

            <div className="privacy-end">
              <div className="privacy-end-icon">✓</div>

              <h2>Thank You for Trusting IFC BIZGROWTH</h2>

              <p>
                We are committed to handling personal
                information responsibly as we build better
                digital business connections across Africa.
              </p>

              <span>
                IFC BIZGROWTH · Operated by IFC Bridge Lab
              </span>
            </div>

          </article>
        </div>
      </div>
    </main>
  );
      }

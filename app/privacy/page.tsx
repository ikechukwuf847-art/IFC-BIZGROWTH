import type { Metadata } from "next";
import Link from "next/link";
import "./privacy.css";

const siteUrl = "https://ifcbizgrowth.africa";

const CONTACT_EMAIL = "contactus@ifcbizgrowth.africa";
const CONTACT_PHONE = "+234 708 692 2028";
const PHONE_LINK = "+2347086922028";

export const metadata: Metadata = {
  title: "Privacy Policy | IFC BIZGROWTH",

  description:
    "Read the IFC BIZGROWTH Privacy Policy to understand how IFC Bridge Lab collects, uses, stores, protects and shares personal information across its website, mobile application and related services.",

  keywords: [
    "IFC BIZGROWTH Privacy Policy",
    "IFC Bridge Lab",
    "Data Protection",
    "Privacy Policy Nigeria",
    "Nigeria Data Protection Act 2023",
    "Personal Information Protection",
    "Business Platform Privacy",
    "Data Privacy Africa",
  ],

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
      "Learn how IFC BIZGROWTH collects, processes, stores and protects personal information across its digital services.",
    images: [
      {
        url: "/ifc-biz-growth.png",
        width: 1200,
        height: 630,
        alt: "IFC BIZGROWTH Privacy Policy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | IFC BIZGROWTH",
    description:
      "Understand how IFC BIZGROWTH handles personal information and protects user privacy.",
    images: ["/ifc-biz-growth.png"],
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
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Privacy Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            LEGAL &amp; PRIVACY
          </div>

          <h1>Privacy Policy</h1>

          <p className="privacy-intro">
            Your privacy matters to us. This Privacy Policy
            explains how IFC BIZGROWTH collects, uses, stores,
            protects and manages personal information when
            you use our website, mobile application and
            related services.
          </p>

          <div className="privacy-meta">

            <div>
              <span>Effective Date</span>
              <strong>1 December 2026</strong>
            </div>

            <div>
              <span>Last Updated</span>
              <strong>1 December 2026</strong>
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
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {title}
                  </a>
                ))}

              </nav>

              <div className="privacy-sidebar-contact">

                <strong>Have a privacy question?</strong>

                <p>
                  Contact our team for privacy-related
                  questions, requests or concerns.
                </p>

                <a href={`mailto:${CONTACT_EMAIL}`}>
                  Contact Us
                </a>

                <p>
                  <a href={`tel:${PHONE_LINK}`}>
                    {CONTACT_PHONE}
                  </a>
                </p>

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
                IFC BIZGROWTH is a digital business discovery
                and growth platform operated under IFC
                Bridge Lab.
              </p>

              <p>
                The platform enables users to discover
                businesses, explore products and services,
                connect with businesses, manage business
                listings and access advertising and
                marketing-related services.
              </p>

              <p>
                This Privacy Policy explains how IFC Bridge
                Lab collects, uses, stores, processes,
                protects and shares personal information
                when users access IFC BIZGROWTH through
                its website, mobile application and
                related services.
              </p>

              <p>
                We are committed to handling personal
                information responsibly and in accordance
                with applicable data protection laws,
                including the Nigeria Data Protection
                Act 2023 where applicable.
              </p>

              <p>
                Please read this Privacy Policy carefully
                to understand our information-handling
                practices.
              </p>

            </section>

            <section id="who-we-are">

              <h2>2. Who We Are</h2>

              <div className="privacy-info-box">

                <p>
                  <strong>Operating Organization:</strong>{" "}
                  IFC Bridge Lab
                </p>

                <p>
                  <strong>Platform:</strong> IFC BIZGROWTH
                </p>

                <p>
                  <strong>Website:</strong>{" "}
                  <a href={siteUrl}>
                    https://ifcbizgrowth.africa
                  </a>
                </p>

                <p>
                  <strong>Privacy Contact:</strong>{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </p>

                <p>
                  <strong>Telephone:</strong>{" "}
                  <a href={`tel:${PHONE_LINK}`}>
                    {CONTACT_PHONE}
                  </a>
                </p>

              </div>

              <p>
                IFC BIZGROWTH operates under IFC Bridge Lab,
                which is responsible for the operation and
                administration of the platform.
              </p>

              <p>
                For questions, requests or complaints
                concerning personal information processed
                through IFC BIZGROWTH, users may contact
                us using the privacy contact details
                provided above.
              </p>

            </section>

            <section id="information-we-collect">

              <h2>3. Information We Collect</h2>

              <p>
                The information processed by IFC BIZGROWTH
                depends on the services users access,
                the activities they perform and the
                information they choose to provide.
              </p>

              <h3>3.1 Account and Profile Information</h3>

              <p>
                When users create or manage accounts,
                we may process:
              </p>

              <ul>
                <li>Name and profile information.</li>
                <li>Email address.</li>
                <li>Account identification details.</li>
                <li>Authentication-related information.</li>
                <li>Account preferences and profile updates.</li>
              </ul>

              <h3>3.2 Business Information</h3>

              <p>
                When a business creates, submits or manages
                a business listing, we may process:
              </p>

              <ul>
                <li>Business name and description.</li>
                <li>Business category and subcategory.</li>
                <li>Business contact information.</li>
                <li>Business address and operating locations.</li>
                <li>Business opening hours.</li>
                <li>Products and services.</li>
                <li>Business photographs and uploaded media.</li>
                <li>Website and social media links.</li>
                <li>Business promotions and related information.</li>
                <li>Information submitted for business verification.</li>
              </ul>

              <p>
                Some business information may be displayed
                publicly as part of the platform's
                business discovery services.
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
                <li>Assigned access permissions.</li>
                <li>Business management activities.</li>
              </ul>

              <h3>3.4 Reviews and User Submissions</h3>

              <p>
                When users submit reviews or other content,
                we may process:
              </p>

              <ul>
                <li>Review and submission content.</li>
                <li>Associated business information.</li>
                <li>Submission identifiers.</li>
                <li>Publication status.</li>
                <li>Moderation and administrative records.</li>
              </ul>

              <h3>3.5 Advertising and Usage Information</h3>

              <p>
                Our platform includes advertising and
                analytics-related functionality. Depending
                on the features used, we may process:
              </p>

              <ul>
                <li>Advertisement impressions.</li>
                <li>Advertisement clicks and interactions.</li>
                <li>Campaign and advertisement identifiers.</li>
                <li>Visitor identifiers and session identifiers.</li>
                <li>Advertisement placement information.</li>
                <li>Page URLs and referral information.</li>
                <li>Advertising performance statistics.</li>
              </ul>

              <p>
                This information may be used to measure
                advertising performance, maintain campaign
                records, detect misuse and improve the
                platform.
              </p>

              <h3>3.6 Payments and Financial Records</h3>

              <p>
                When users purchase paid services or make
                payments through IFC BIZGROWTH, we may
                process:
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
                The payment information handled by those
                providers and returned to our platform
                depends on the relevant integration.
              </p>

              <h3>3.7 Marketing Service Information</h3>

              <p>
                When users request marketing or promotional
                services, we may process:
              </p>

              <ul>
                <li>Marketing service requests.</li>
                <li>Selected marketing services.</li>
                <li>Campaign-related information.</li>
                <li>Files submitted with service requests.</li>
                <li>Request status and administrative records.</li>
              </ul>

              <h3>3.8 Customer Support and Reports</h3>

              <p>
                When users contact support, submit reports
                or communicate with our team, we may process
                the information contained in their
                submissions, relevant account identifiers
                and records necessary to investigate
                and respond.
              </p>

              <h3>3.9 Authentication and Security Information</h3>

              <p>
                Our authentication infrastructure processes
                information needed to support account access,
                identity verification and security-related
                account processes.
              </p>

              <p>This may include:</p>

              <ul>
                <li>Authentication and session information.</li>
                <li>Account identifiers.</li>
                <li>One-time password verification records.</li>
                <li>Authentication purpose.</li>
                <li>Verification attempt and expiry information.</li>
              </ul>

              <p>
                Users should never share their passwords
                or verification codes with anyone claiming
                to represent IFC BIZGROWTH.
              </p>

              <h3>3.10 Technical and Notification Information</h3>

              <p>
                Depending on the services and integrations
                used, we may process technical information
                and notification-related records necessary
                to operate accounts, deliver service
                communications and maintain platform security.
              </p>

              <p>
                The specific technical information collected
                depends on the website, application,
                infrastructure and services involved.
              </p>

            </section>

            <section id="how-we-use-information">

              <h2>4. How We Use Information</h2>

              <p>
                IFC BIZGROWTH may use personal information
                for the following purposes:
              </p>

              <ol>
                <li>Creating and managing user accounts.</li>
                <li>Providing business discovery and listing services.</li>
                <li>Displaying business information, products and services.</li>
                <li>Supporting business ownership and membership management.</li>
                <li>Processing business verification submissions.</li>
                <li>Managing reviews and other user submissions.</li>
                <li>Providing advertising and marketing services.</li>
                <li>Processing payments, invoices and eligible refunds.</li>
                <li>Measuring advertising and campaign performance.</li>
                <li>Responding to support requests and reports.</li>
                <li>Sending necessary account and service communications.</li>
                <li>Preventing fraud, abuse and unauthorized access.</li>
                <li>Maintaining, troubleshooting and improving our services.</li>
                <li>Complying with applicable legal obligations.</li>
              </ol>

              <p>
                We will not knowingly process personal
                information for purposes incompatible
                with the original collection purposes
                without an appropriate lawful basis.
              </p>

            </section>

            <section id="legal-bases">

              <h2>5. Legal Bases for Processing</h2>

              <p>
                Where required by applicable data protection
                law, we process personal information under
                one or more lawful bases.
              </p>

              <p>These may include:</p>

              <ul>

                <li>
                  <strong>Consent:</strong> Where an individual
                  has freely agreed to a specific processing
                  activity.
                </li>

                <li>
                  <strong>Contractual necessity:</strong>{" "}
                  Where processing is necessary to provide
                  a requested service or fulfil an agreement.
                </li>

                <li>
                  <strong>Legal obligation:</strong> Where
                  processing is necessary to comply with
                  applicable legal requirements.
                </li>

                <li>
                  <strong>Legitimate interests:</strong>{" "}
                  Where processing is necessary for legitimate
                  operational, security or service-related
                  interests, provided those interests do not
                  override the individual's applicable rights.
                </li>

                <li>
                  <strong>Other lawful bases:</strong> Where
                  processing is permitted under applicable
                  data protection legislation.
                </li>

              </ul>

              <p>
                The lawful basis depends on the particular
                information and processing activity.
              </p>

            </section>

            <section id="public-information">

              <h2>6. Public Business Information</h2>

              <p>
                IFC BIZGROWTH is designed to help people
                discover businesses and connect with them.
              </p>

              <p>
                Information that a business chooses to
                publish may be accessible to website
                visitors and application users.
              </p>

              <p>This may include:</p>

              <ul>
                <li>Business name.</li>
                <li>Business description.</li>
                <li>Public business contact details.</li>
                <li>Business locations.</li>
                <li>Business operating hours.</li>
                <li>Products and services.</li>
                <li>Business photographs and media.</li>
                <li>Public social media links.</li>
                <li>Published promotions.</li>
                <li>Published reviews.</li>
              </ul>

              <p>
                Business owners are responsible for ensuring
                that information they submit is accurate
                and that they have the necessary rights
                and permissions to publish it.
              </p>

              <p>
                Users should not submit private, sensitive
                or confidential information as public
                business listing content.
              </p>

              <p>
                Once information is made publicly available,
                it may be viewed, copied or shared by
                other people. We cannot control every
                subsequent use of information that users
                choose to publish publicly.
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
                Information deliberately published as
                part of a public business listing, review
                or other public content may be accessible
                to visitors and other platform users.
              </p>

              <h3>7.2 Service Providers</h3>

              <p>
                We rely on third-party providers to support
                certain platform operations. These include:
              </p>

              <ul>
                <li>
                  <strong>Supabase:</strong> Database,
                  backend and authentication infrastructure.
                </li>

                <li>
                  <strong>Cloudflare:</strong> Website
                  hosting and related infrastructure.
                </li>

                <li>
                  <strong>Paystack:</strong> Payment
                  processing services.
                </li>

                <li>
                  <strong>Resend:</strong> Supported
                  email delivery services.
                </li>
              </ul>

              <p>
                These providers may process information
                as necessary to deliver their services.
                The information shared with each provider
                depends on the relevant integration.
              </p>

              <h3>7.3 Legal and Regulatory Requirements</h3>

              <p>
                We may disclose information where required
                by applicable law, valid legal process
                or a competent regulatory authority.
              </p>

              <h3>7.4 Security and Fraud Prevention</h3>

              <p>
                Information may be used or disclosed
                where reasonably necessary to investigate
                suspected fraud, abuse, security incidents
                or violations of our policies.
              </p>

              <h3>7.5 Business Transfers</h3>

              <p>
                If relevant IFC BIZGROWTH operations
                undergo a merger, restructuring, acquisition
                or transfer, information may be transferred
                as part of that process, subject to
                applicable legal requirements and
                appropriate safeguards.
              </p>

            </section>

            <section id="security">

              <h2>8. Data Storage and Security</h2>

              <p>
                IFC BIZGROWTH uses technical and
                organizational measures intended to
                protect personal information against
                unauthorized access, alteration,
                disclosure, loss or destruction.
              </p>

              <p>
                Our backend database implements Row Level
                Security (RLS) policies on its reviewed
                public tables to help control access
                to stored information.
              </p>

              <p>
                Access restrictions, authentication
                mechanisms and other security controls
                form part of our approach to protecting
                platform information.
              </p>

              <p>
                However, no internet-based platform,
                electronic transmission or storage
                system can be guaranteed to be completely
                secure.
              </p>

              <p>
                Users are responsible for protecting
                their login credentials and should
                promptly report suspected unauthorized
                access.
              </p>

            </section>

            <section id="retention">

              <h2>9. Data Retention</h2>

              <p>
                We retain personal information for
                as long as reasonably necessary to
                fulfil the purposes for which it was
                collected, subject to applicable legal,
                regulatory, security and operational
                requirements.
              </p>

              <p>
                Different categories of information
                may require different retention periods.
              </p>

              <p>
                For example, transaction, payment,
                security, fraud-prevention and legal
                compliance records may need to be
                retained for an appropriate period
                even after an account is deleted.
              </p>

              <p>
                Where information is no longer required
                and no lawful retention exception applies,
                we will take appropriate steps to
                delete or anonymize it.
              </p>

              <p>
                Specific retention periods depend on
                the type of information, the purpose
                of processing and applicable legal
                requirements.
              </p>

            </section>

            <section id="account-deletion">

              <h2>10. Account and Personal Data Deletion</h2>

              <p>
                Users may request deletion of their
                IFC BIZGROWTH accounts and associated
                personal information through the
                available account deletion process.
              </p>

              <p>
                We provide an account deletion request
                page for users who wish to initiate
                this process.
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

                <Link
                  href="/account/delete"
                  className="privacy-action"
                >
                  Delete Account
                </Link>

              </div>

              <p>
                Users may also contact our team at:
              </p>

              <p>
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>

              <p>
                We may require reasonable verification
                to protect accounts against unauthorized
                deletion requests.
              </p>

              <p>
                Deletion may not immediately remove every
                record where information must be retained
                for legal, financial, security or
                fraud-prevention purposes.
              </p>

              <p>
                Where retention is legally required,
                we will retain only the information
                necessary for the relevant purpose
                and for the applicable period.
              </p>

              <p>
                Where information is no longer required
                and no lawful retention exception applies,
                it should be deleted or appropriately
                anonymized.
              </p>

              <p>
                Read our{" "}
                <Link href="/account-deletion-policy">
                  Account Deletion Policy
                </Link>{" "}
                for additional information.
              </p>

            </section>

            <section id="user-rights">

              <h2>11. User Rights</h2>

              <p>
                Subject to applicable data protection
                laws, users may have the right to:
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
                The availability and scope of these rights
                depend on the applicable law and the
                circumstances of the processing activity.
              </p>

              <p>
                Requests may be submitted to:
              </p>

              <p>
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </p>

              <p>
                We may request information necessary
                to verify the identity of the person
                making a request before responding.
              </p>

              <p>
                We will handle requests in accordance
                with applicable legal requirements.
              </p>

            </section>

            <section id="cookies">

              <h2>12. Cookies and Similar Technologies</h2>

              <p>
                IFC BIZGROWTH uses cookies and similar
                technologies where necessary to support
                website functionality, authentication,
                account sessions and security.
              </p>

              <p>
                Our website uses Supabase SSR
                authentication, which manages browser
                cookies to support authenticated
                sessions and access to protected
                account areas.
              </p>

              <p>
                Depending on the technologies and
                integrations implemented, other
                browser storage mechanisms or
                third-party technologies may also
                be used for disclosed purposes.
              </p>

              <p>
                Analytics and advertising-related
                technologies, where introduced, will
                be handled in accordance with applicable
                privacy and consent requirements.
              </p>

              <p>
                Users may be able to manage or restrict
                certain cookies through their browser
                settings. Blocking essential
                authentication cookies may affect
                account access and website functionality.
              </p>

              <p>
                For further information, please read
                our{" "}
                <Link href="/cookies">
                  Cookie Policy
                </Link>.
              </p>

            </section>

            <section id="international-processing">

              <h2>13. International Data Processing</h2>

              <p>
                Some third-party service providers
                supporting IFC BIZGROWTH may process
                or store information in countries
                outside the country where a user resides.
              </p>

              <p>
                As a result, personal information
                may be processed across different
                jurisdictions depending on the
                services and infrastructure involved.
              </p>

              <p>
                Where international transfers of
                personal information occur, we will
                take steps required by applicable
                data protection laws to ensure that
                appropriate safeguards are in place.
              </p>

            </section>

            <section id="childrens-privacy">

              <h2>14. Children's Privacy</h2>

              <p>
                IFC BIZGROWTH is a business discovery
                and business-services platform.
                It is not specifically designed as
                a service for children.
              </p>

              <p>
                Users must provide accurate information
                and must have the legal capacity or
                appropriate authorization required
                to use services involving contractual
                or financial commitments.
              </p>

              <p>
                Where applicable law requires
                parental or guardian authorization,
                that requirement must be respected.
              </p>

              <p>
                If we become aware that personal
                information has been collected in
                circumstances that violate applicable
                children's privacy requirements,
                we will take appropriate steps
                to address the matter.
              </p>

            </section>

            <section id="third-party-services">

              <h2>15. Third-Party Websites and Services</h2>

              <p>
                IFC BIZGROWTH may contain links to
                external websites, business websites,
                social media platforms and third-party
                services.
              </p>

              <p>
                These external services operate
                independently of IFC BIZGROWTH and
                may have their own privacy practices,
                terms and data-handling procedures.
              </p>

              <p>
                We do not control the privacy practices
                of external websites and services.
              </p>

              <p>
                Users should review the privacy policies
                of third-party services before providing
                them with personal information.
              </p>

            </section>

            <section id="policy-changes">

              <h2>16. Changes to This Privacy Policy</h2>

              <p>
                IFC Bridge Lab may update this Privacy
                Policy when IFC BIZGROWTH's services,
                technology, legal obligations or
                information-handling practices change.
              </p>

              <p>
                The latest version will be published
                on our website with a revised
                Last Updated date.
              </p>

              <p>
                Where required by applicable law,
                we will provide additional notice
                or obtain consent before implementing
                material changes.
              </p>

              <p>
                Users are encouraged to review this
                policy periodically.
              </p>

            </section>

            <section id="contact">

              <h2>17. Contact Us</h2>

              <p>
                For questions, complaints, requests
                or concerns relating to this Privacy
                Policy or personal information processed
                through IFC BIZGROWTH, please contact:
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
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  <a href={`tel:${PHONE_LINK}`}>
                    {CONTACT_PHONE}
                  </a>
                </p>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="privacy-action"
                >
                  Contact Privacy Support
                </a>

              </div>

            </section>

            {/* POLICY FOOTER */}

            <div className="privacy-end">

              <div className="privacy-end-icon">
                ✓
              </div>

              <h2>Thank You for Trusting IFC BIZGROWTH</h2>

              <p>
                We are committed to handling personal
                information responsibly as we build
                better digital business connections
                across Africa.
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

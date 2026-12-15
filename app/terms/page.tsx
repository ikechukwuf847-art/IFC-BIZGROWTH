import type { Metadata } from "next";
import Link from "next/link";
import "./terms.css";

const siteUrl = "https://ifcbizgrowth.africa";
const officialEmail = "contactus@ifcbizgrowth.africa";
const officialPhone = "+234 708 692 2028";
const phoneLink = "+234708692028";

export const metadata: Metadata = {
  title: "Terms and Conditions | IFC BIZGROWTH",

  description:
    "Read the Terms and Conditions governing the use of IFC BIZGROWTH. Understand the rules, responsibilities, advertising terms, payments and conditions for using our business discovery platform.",

  alternates: {
    canonical: `${siteUrl}/terms`,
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
    url: `${siteUrl}/terms`,
    siteName: "IFC BIZGROWTH",
    title: "Terms and Conditions | IFC BIZGROWTH",
    description:
      "Review the terms governing access to and use of IFC BIZGROWTH's website, mobile application and business services.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions | IFC BIZGROWTH",
    description:
      "Understand the terms and responsibilities associated with using IFC BIZGROWTH.",
  },
};

const sections = [
  ["introduction", "Introduction"],
  ["definitions", "Definitions"],
  ["eligibility", "Eligibility and Authority"],
  ["accounts", "Account Registration and Security"],
  ["platform-services", "Platform Services"],
  ["business-listings", "Business Listings and Responsibilities"],
  ["verification", "Business Verification"],
  ["user-content", "User Content and Reviews"],
  ["prohibited-activities", "Prohibited Activities"],
  ["advertising", "Advertising Services"],
  ["marketing", "Marketing Services"],
  ["payments", "Payments, Fees and Refunds"],
  ["third-party", "Third-Party Services and Links"],
  ["intellectual-property", "Intellectual Property"],
  ["moderation", "Moderation, Suspension and Termination"],
  ["availability", "Platform Availability and Changes"],
  ["disclaimers", "Disclaimers"],
  ["liability", "Limitation of Liability"],
  ["indemnity", "Indemnity"],
  ["privacy", "Privacy and Data Protection"],
  ["deletion", "Account Deletion"],
  ["governing-law", "Governing Law and Dispute Resolution"],
  ["changes", "Changes to These Terms"],
  ["contact", "Contact Information"],
];

export default function TermsPage() {
  return (
    <main className="terms-page">
      <div className="terms-container">

        {/* HEADER */}

        <header className="terms-header">
          <div className="terms-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Terms and Conditions</span>
          </div>

          <div className="terms-label">
            <span className="terms-label-dot" />
            LEGAL & AGREEMENTS
          </div>

          <h1>Terms and Conditions</h1>

          <p className="terms-intro">
            These Terms and Conditions explain the rules,
            responsibilities and conditions governing your
            access to and use of IFC BIZGROWTH through our
            website, mobile application and related services.
          </p>

          <div className="terms-meta">
            <div>
              <span>Effective Date</span>
              <strong>30 November 2026</strong>
            </div>

            <div>
              <span>Last Updated</span>
              <strong>30 November 2026</strong>
            </div>
          </div>
        </header>

        {/* CONTENT LAYOUT */}

        <div className="terms-layout">

          {/* TABLE OF CONTENTS */}

          <aside className="terms-sidebar">
            <div className="terms-sidebar-inner">

              <h2>On This Page</h2>

              <nav aria-label="Terms and conditions sections">
                {sections.map(([id, title], index) => (
                  <a key={id} href={`#${id}`}>
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {title}
                  </a>
                ))}
              </nav>

              <div className="terms-sidebar-contact">
                <strong>Need clarification?</strong>

                <p>
                  Contact IFC Bridge Lab for questions
                  about these Terms.
                </p>

                <a href={`mailto:${officialEmail}`}>
                  Contact Us
                </a>

                <a href={`tel:${phoneLink}`}>
                  {officialPhone}
                </a>
              </div>

            </div>
          </aside>

          {/* TERMS CONTENT */}

          <article className="terms-content">

            <section id="introduction">
              <h2>1. Introduction</h2>

              <p>Welcome to IFC BIZGROWTH.</p>

              <p>
                These Terms and Conditions govern your access
                to and use of the IFC BIZGROWTH website,
                mobile application and related services.
              </p>

              <p>
                IFC BIZGROWTH is operated under IFC Bridge Lab
                and provides a platform for discovering
                businesses, publishing business listings,
                exploring products and services, connecting
                with businesses, and accessing advertising
                and marketing services.
              </p>

              <p>
                By accessing or using IFC BIZGROWTH, you agree
                to these Terms and Conditions. If you do not
                agree, you must stop using the platform.
              </p>
            </section>

            <section id="definitions">
              <h2>2. Definitions</h2>

              <p>For these Terms:</p>

              <ul>
                <li>
                  <strong>IFC BIZGROWTH:</strong> The business
                  discovery and growth platform operated under
                  IFC Bridge Lab.
                </li>

                <li>
                  <strong>IFC Bridge Lab:</strong> The operating
                  organization responsible for IFC BIZGROWTH.
                </li>

                <li>
                  <strong>User:</strong> Anyone accessing or
                  using the platform.
                </li>

                <li>
                  <strong>Business Owner:</strong> A user who
                  creates, owns or manages a business listing.
                </li>

                <li>
                  <strong>Business Listing:</strong> Information
                  about a business published on IFC BIZGROWTH.
                </li>

                <li>
                  <strong>Services:</strong> The features and
                  services provided through the platform.
                </li>

                <li>
                  <strong>Content:</strong> Text, images,
                  videos, reviews, business information and
                  other materials submitted or published
                  by users.
                </li>

                <li>
                  <strong>Advertising Services:</strong> Paid
                  or promotional advertising features made
                  available through the platform.
                </li>
              </ul>
            </section>

            <section id="eligibility">
              <h2>3. Eligibility and Authority</h2>

              <p>
                By using IFC BIZGROWTH, you confirm that:
              </p>

              <ol>
                <li>You provide accurate information during registration.</li>
                <li>
                  You have the legal capacity to use the services
                  or the required consent and authorization from
                  a parent, guardian or legally authorized
                  representative.
                </li>
                <li>
                  You are authorized to act on behalf of any
                  business you register or manage.
                </li>
                <li>You will comply with applicable laws and these Terms.</li>
                <li>
                  You will not use the platform for unlawful,
                  fraudulent or misleading activities.
                </li>
              </ol>

              <p>
                Certain paid services and contractual commitments
                may require additional legal capacity
                or authorization.
              </p>
            </section>

            <section id="accounts">
              <h2>4. Account Registration and Security</h2>

              <p>
                Some platform features require an account.
              </p>

              <p>You agree to:</p>

              <ul>
                <li>Provide accurate and current registration information.</li>
                <li>Keep your login credentials confidential.</li>
                <li>Protect your account against unauthorized access.</li>
                <li>Notify us if you suspect unauthorized access.</li>
                <li>
                  Avoid creating accounts through impersonation
                  or fraudulent information.
                </li>
                <li>Use your account only for lawful purposes.</li>
              </ul>

              <p>
                You are responsible for activities conducted
                through your account, subject to applicable
                law and any security failures attributable
                to the platform.
              </p>

              <p>
                We reserve the right to restrict accounts
                involved in suspected fraud, abuse or
                violations of these Terms.
              </p>
            </section>

            <section id="platform-services">
              <h2>5. Platform Services</h2>

              <p>
                IFC BIZGROWTH may provide features including:
              </p>

              <ul>
                <li>Business discovery and directories.</li>
                <li>Business registration and listing management.</li>
                <li>Product and service listings.</li>
                <li>Business locations and operating hours.</li>
                <li>Business photographs and media.</li>
                <li>Business reviews and promotions.</li>
                <li>Business verification features.</li>
                <li>Advertising and promotional services.</li>
                <li>Marketing service requests.</li>
                <li>Payment and invoice management.</li>
                <li>Customer support.</li>
              </ul>

              <p>
                Features may change as the platform develops.
              </p>

              <p>
                We do not guarantee that every feature will
                always be available in every country or
                to every user.
              </p>
            </section>

            <section id="business-listings">
              <h2>6. Business Listings and Responsibilities</h2>

              <p>
                Business Owners are responsible for the accuracy
                and legality of information submitted to
                the platform.
              </p>

              <p>You must ensure that:</p>

              <ol>
                <li>Your business name and description are accurate.</li>
                <li>Your contact information is current.</li>
                <li>
                  Your business location and operating hours
                  are not deliberately misleading.
                </li>
                <li>
                  You have permission to publish uploaded
                  photographs, logos and other materials.
                </li>
                <li>
                  Your products and services comply with
                  applicable laws.
                </li>
                <li>
                  Your listing does not impersonate another
                  business.
                </li>
                <li>
                  You update information when important
                  business details change.
                </li>
              </ol>

              <p>
                IFC BIZGROWTH may review, reject, restrict,
                modify or remove listings that violate these
                Terms or applicable policies.
              </p>
            </section>

            <section id="verification">
              <h2>7. Business Verification</h2>

              <p>
                IFC BIZGROWTH may provide business
                verification features.
              </p>

              <p>
                Verification may involve reviewing information
                or documents submitted by a business.
              </p>

              <p>However:</p>

              <ul>
                <li>Verification does not guarantee the quality of a business.</li>
                <li>
                  Verification does not guarantee that a business
                  will fulfil its promises.
                </li>
                <li>
                  Verification does not constitute a government
                  licence or regulatory approval.
                </li>
                <li>
                  Verification does not guarantee that all
                  information submitted by a business is
                  permanently accurate.
                </li>
                <li>
                  Verification does not make IFC BIZGROWTH
                  responsible for a business's products,
                  services or conduct.
                </li>
              </ul>

              <p>
                Users should independently assess businesses
                before entering into transactions.
              </p>

              <p>
                IFC BIZGROWTH may withdraw or reconsider a
                verification status if relevant information
                changes or concerns arise.
              </p>
            </section>

            <section id="user-content">
              <h2>8. User Content and Reviews</h2>

              <p>
                Users may submit content, including reviews,
                descriptions, photographs and other materials.
              </p>

              <p>
                You retain ownership of content that you
                lawfully own.
              </p>

              <p>
                By submitting content to IFC BIZGROWTH, you
                grant IFC Bridge Lab a non-exclusive, worldwide,
                royalty-free licence to host, store, reproduce,
                display, distribute and use that content as
                reasonably necessary to operate, promote and
                improve the platform.
              </p>

              <p>
                This licence continues for as long as necessary
                to provide the services, subject to applicable
                law and deletion obligations.
              </p>

              <p>You must not submit content that:</p>

              <ul>
                <li>Is false, fraudulent or deliberately misleading.</li>
                <li>Violates another person's intellectual property rights.</li>
                <li>Contains threats, harassment or unlawful discrimination.</li>
                <li>Is defamatory or unlawfully harmful.</li>
                <li>Contains malware or malicious code.</li>
                <li>Promotes illegal products or services.</li>
                <li>
                  Exposes another person's private information
                  without authorization.
                </li>
              </ul>

              <p>
                We may remove or restrict content that
                violates these Terms.
              </p>
            </section>

            <section id="prohibited-activities">
              <h2>9. Prohibited Activities</h2>

              <p>You must not:</p>

              <ol>
                <li>Use IFC BIZGROWTH for illegal activities.</li>
                <li>Create fake businesses or fraudulent listings.</li>
                <li>Impersonate another person or organization.</li>
                <li>Manipulate reviews, ratings or advertising statistics.</li>
                <li>Attempt to access another user's account without permission.</li>
                <li>Interfere with platform security or infrastructure.</li>
                <li>Upload malicious software or harmful code.</li>
                <li>
                  Scrape, copy or collect platform information
                  through unauthorized automated methods.
                </li>
                <li>Publish misleading advertisements.</li>
                <li>Abuse platform payment, refund or promotional systems.</li>
                <li>
                  Use the platform to distribute spam or
                  deceptive communications.
                </li>
                <li>
                  Attempt to bypass access restrictions or
                  security controls.
                </li>
              </ol>

              <p>
                We may investigate suspected violations and
                take appropriate action.
              </p>
            </section>

            <section id="advertising">
              <h2>10. Advertising Services</h2>

              <p>
                IFC BIZGROWTH may provide advertising
                opportunities to businesses and other
                eligible users.
              </p>

              <p>
                Advertising services may include sponsored
                placements, promotional campaigns and other
                advertising formats.
              </p>

              <p>Advertisers are responsible for ensuring that:</p>

              <ul>
                <li>Their advertisements are truthful and not misleading.</li>
                <li>
                  They have permission to use submitted
                  advertising materials.
                </li>
                <li>
                  Their advertised products and services
                  are lawful.
                </li>
                <li>
                  Their advertisements comply with applicable
                  advertising laws and platform policies.
                </li>
                <li>Their campaign information is accurate.</li>
              </ul>

              <p>
                Submitting an advertisement does not guarantee
                approval, publication, impressions, clicks,
                leads, sales or business results.
              </p>

              <p>
                We may reject, pause, remove or restrict
                advertisements that violate our policies
                or applicable laws.
              </p>

              <p>
                Additional advertising terms and pricing may
                be displayed when purchasing advertising services.
              </p>
            </section>

            <section id="marketing">
              <h2>11. Marketing Services</h2>

              <p>
                IFC BIZGROWTH may make marketing and promotional
                services available to eligible businesses.
              </p>

              <p>
                The exact scope, price, deliverables and timelines
                of a marketing service will depend on the service
                description or agreement presented when the
                request is made.
              </p>

              <p>
                Submitting a request does not automatically
                mean that the service has been accepted
                or completed.
              </p>

              <p>
                Users must provide accurate information and
                materials needed to deliver the requested service.
              </p>
            </section>

            <section id="payments">
              <h2>12. Payments, Fees and Refunds</h2>

              <p>
                Some IFC BIZGROWTH services may require payment.
              </p>

              <p>
                Before completing a purchase, users should
                review the applicable price, currency,
                service description and payment conditions.
              </p>

              <p>
                Payments may be processed through third-party
                payment providers, including Paystack.
              </p>

              <p>
                IFC BIZGROWTH may maintain payment orders,
                transaction references, payment statuses
                and invoice records to support payment
                administration.
              </p>

              <p>
                Users agree not to misuse payment systems
                or submit fraudulent payment information.
              </p>

              <p>
                Refund eligibility, cancellations and payment
                disputes are governed by applicable law and
                the platform's Payments, Refunds and
                Cancellation Policy.
              </p>

              <p>
                Nothing in these Terms removes rights that
                users cannot legally waive.
              </p>
            </section>

            <section id="third-party">
              <h2>13. Third-Party Services and Links</h2>

              <p>
                IFC BIZGROWTH may integrate with or link
                to third-party services, websites and platforms.
              </p>

              <p>
                These may include payment providers, hosting
                providers, email services and external
                business websites.
              </p>

              <p>
                Third-party services operate under their
                own terms and privacy policies.
              </p>

              <p>
                We are not responsible for the independent
                actions, availability or policies of third-party
                services, except where applicable law provides
                otherwise.
              </p>
            </section>

            <section id="intellectual-property">
              <h2>14. Intellectual Property</h2>

              <p>
                The IFC BIZGROWTH name, branding, website
                design, software, platform features, original
                materials and other protected elements may
                belong to or be lawfully used by IFC Bridge Lab
                or their respective rights holders.
              </p>

              <p>
                You may not copy, reproduce, modify, distribute,
                sell or commercially exploit protected platform
                materials without appropriate authorization.
              </p>

              <p>
                Users retain rights to content they own,
                subject to the licence granted under these Terms.
              </p>

              <p>
                Nothing in this section transfers ownership
                of user-owned intellectual property to
                IFC Bridge Lab.
              </p>
            </section>

            <section id="moderation">
              <h2>15. Moderation, Suspension and Termination</h2>

              <p>
                We may investigate accounts, listings,
                advertisements and content where there are
                reasonable concerns about:
              </p>

              <ul>
                <li>Fraud or deception.</li>
                <li>Security threats.</li>
                <li>Policy violations.</li>
                <li>Unlawful activities.</li>
                <li>Misuse of platform features.</li>
                <li>Harm to users or the platform.</li>
              </ul>

              <p>Depending on the circumstances, we may:</p>

              <ul>
                <li>Issue warnings.</li>
                <li>Request additional information.</li>
                <li>Restrict specific features.</li>
                <li>Remove content or listings.</li>
                <li>Suspend accounts.</li>
                <li>Terminate access to the platform.</li>
              </ul>

              <p>
                Where reasonably possible and legally
                appropriate, users may be informed of
                significant restrictions and available
                review procedures.
              </p>

              <p>
                Users may stop using the platform and request
                account deletion in accordance with our
                Privacy Policy and Account Deletion Policy.
              </p>
            </section>

            <section id="availability">
              <h2>16. Platform Availability and Changes</h2>

              <p>
                We aim to maintain reliable platform services
                but do not guarantee uninterrupted access.
              </p>

              <p>The platform may occasionally experience:</p>

              <ul>
                <li>Maintenance.</li>
                <li>Technical errors.</li>
                <li>Service interruptions.</li>
                <li>Security updates.</li>
                <li>Feature changes.</li>
                <li>Third-party service failures.</li>
              </ul>

              <p>
                We may modify, suspend or discontinue features
                where reasonably necessary for operational,
                technical, security or legal reasons.
              </p>

              <p>
                Where required by applicable law, users
                will receive appropriate notice.
              </p>
            </section>

            <section id="disclaimers">
              <h2>17. Disclaimers</h2>

              <p>
                IFC BIZGROWTH provides business discovery
                and related digital services.
              </p>

              <p>Unless expressly stated otherwise, the platform does not:</p>

              <ul>
                <li>Guarantee the quality of listed businesses.</li>
                <li>Guarantee the accuracy of every user-submitted listing.</li>
                <li>Guarantee business transactions between users.</li>
                <li>Guarantee sales, customers, leads or profits.</li>
                <li>
                  Act as a party to transactions between
                  independent businesses and customers.
                </li>
                <li>
                  Guarantee that advertisements will produce
                  specific results.
                </li>
              </ul>

              <p>
                Users are responsible for conducting appropriate
                checks before purchasing products, engaging
                services or entering business agreements
                with other users.
              </p>

              <p>
                Nothing in these Terms excludes responsibilities
                that applicable law does not permit us to exclude.
              </p>
            </section>

            <section id="liability">
              <h2>18. Limitation of Liability</h2>

              <p>
                To the extent permitted by applicable law,
                IFC Bridge Lab will not be liable for indirect,
                incidental or consequential losses arising
                from the use of IFC BIZGROWTH.
              </p>

              <p>
                This does not exclude liability for matters
                that cannot legally be excluded or limited,
                including liability arising from fraud,
                wilful misconduct or other legally
                non-excludable conduct.
              </p>

              <p>
                Nothing in this section limits any mandatory
                consumer rights available under applicable law.
              </p>
            </section>

            <section id="indemnity">
              <h2>19. Indemnity</h2>

              <p>
                To the extent permitted by applicable law,
                users may be responsible for losses, claims
                or reasonable costs arising directly from
                their unlawful conduct, infringement of
                third-party rights or material violation
                of these Terms.
              </p>

              <p>
                This section does not require users to
                indemnify IFC Bridge Lab for losses caused
                by IFC Bridge Lab's own unlawful conduct
                or responsibilities that cannot legally
                be transferred.
              </p>
            </section>

            <section id="privacy">
              <h2>20. Privacy and Data Protection</h2>

              <p>
                Your use of IFC BIZGROWTH is also governed
                by our Privacy Policy.
              </p>

              <p>
                The Privacy Policy explains how information
                is collected, used, stored and shared.
              </p>

              <p>
                By using the platform, you acknowledge
                that you have been given access to the
                Privacy Policy.
              </p>

              <div className="terms-info-box">
                <strong>Read our Privacy Policy</strong>

                <p>
                  Understand how IFC BIZGROWTH handles
                  personal information and protects
                  user privacy.
                </p>

                <Link href="/privacy" className="terms-action">
                  View Privacy Policy
                </Link>
              </div>
            </section>

            <section id="deletion">
              <h2>21. Account Deletion</h2>

              <p>
                Users may request deletion of their accounts
                through the available in-app account deletion
                feature or the designated external deletion
                request page.
              </p>

              <p>
                Account deletion and related personal
                information requests are handled in accordance
                with the Privacy Policy and applicable
                data protection laws.
              </p>

              <p>
                Certain records may be retained where legally
                required or where another lawful retention
                basis applies.
              </p>

              <div className="terms-deletion-box">
                <div>
                  <span>ACCOUNT MANAGEMENT</span>

                  <strong>Request account deletion</strong>

                  <p>
                    Visit our dedicated account deletion
                    page to submit your request.
                  </p>
                </div>

                <Link
                  href="/account/delete"
                  className="terms-action"
                >
                  Delete Account
                </Link>
              </div>
            </section>

            <section id="governing-law">
              <h2>22. Governing Law and Dispute Resolution</h2>

              <p>
                These Terms shall be interpreted in accordance
                with the applicable laws of the Federal Republic
                of Nigeria, subject to any mandatory laws that
                apply to users in other jurisdictions.
              </p>

              <p>
                Where a dispute arises, the parties should
                first attempt to resolve it through
                good-faith communication.
              </p>

              <p>
                Where an informal resolution is unsuccessful,
                the dispute may be referred to a competent
                court or other legally appropriate
                dispute-resolution mechanism.
              </p>

              <p>
                Nothing in this section removes mandatory
                legal rights available to users.
              </p>
            </section>

            <section id="changes">
              <h2>23. Changes to These Terms</h2>

              <p>
                We may update these Terms when our services,
                operational requirements or legal obligations
                change.
              </p>

              <p>
                The updated version will be published on
                the IFC BIZGROWTH website with a revised
                update date.
              </p>

              <p>
                Continued use of the platform after updated
                Terms become effective constitutes acceptance
                where permitted by applicable law.
              </p>

              <p>
                Where affirmative consent or additional
                notice is legally required, we will follow
                the applicable requirements.
              </p>
            </section>

            <section id="contact">
              <h2>24. Contact Information</h2>

              <p>
                For questions, complaints or concerns about
                these Terms and Conditions, contact:
              </p>

              <div className="terms-contact-card">

                <span>OFFICIAL CONTACT</span>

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

                <a
                  href={`mailto:${officialEmail}`}
                  className="terms-action"
                >
                  Contact IFC Bridge Lab
                </a>

              </div>
            </section>

            {/* FOOTER */}

            <div className="terms-end">

              <div className="terms-end-icon">✓</div>

              <h2>Thank You for Choosing IFC BIZGROWTH</h2>

              <p>
                We are building a platform that makes
                discovering businesses and creating
                digital business connections across
                Africa easier.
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

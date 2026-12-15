import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "../privacy/privacy.css";

const siteUrl = "https://ifcbizgrowth.africa";
const officialEmail = "contactus@ifcbizgrowth.africa";
const officialPhone = "+234 708 692 2028";
const phoneLink = "+234708692028";

const effectiveDate = "1 December 2026";

export const metadata: Metadata = {
  title: "Account Deletion Policy | IFC BIZGROWTH",
  description:
    "Learn how to request deletion of your IFC BIZGROWTH account, how account ownership is verified, what information may be deleted and what records may need to be retained.",
  alternates: {
    canonical: `${siteUrl}/account-deletion-policy`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Account Deletion Policy | IFC BIZGROWTH",
    description:
      "Understand the IFC BIZGROWTH account deletion process, verification requirements, data removal and information retention.",
    url: `${siteUrl}/account-deletion-policy`,
    siteName: "IFC BIZGROWTH",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Account Deletion Policy | IFC BIZGROWTH",
    description:
      "Understand how to request account deletion and manage your information on IFC BIZGROWTH.",
  },
};

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "request-deletion", title: "How to Request Account Deletion" },
  { id: "verification", title: "Verification of Account Ownership" },
  { id: "information-deleted", title: "Information That May Be Deleted" },
  { id: "information-retained", title: "Information We May Need to Retain" },
  { id: "business-listings", title: "Business Listings and Shared Business Information" },
  { id: "advertising-payments", title: "Advertising, Payments and Financial Records" },
  { id: "processing", title: "Processing of Deletion Requests" },
  { id: "backups", title: "Backups and Third-Party Services" },
  { id: "irreversibility", title: "Irreversibility of Account Deletion" },
  { id: "privacy-rights", title: "Deletion Requests and Privacy Rights" },
  { id: "contact", title: "Contact Information" },
  { id: "changes", title: "Changes to This Policy" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="privacy-section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default function AccountDeletionPolicyPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Account Deletion Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            ACCOUNT DELETION
          </div>

          <h1>Account Deletion Policy</h1>

          <p className="privacy-intro">
            This policy explains how users can request the deletion of their
            IFC BIZGROWTH accounts and associated personal information.
          </p>

          <div className="privacy-meta">
            <span>Effective Date: {effectiveDate}</span>
            <span>Last Updated: {effectiveDate}</span>
            <span>Operated by: IFC Bridge Lab</span>
          </div>
        </header>

        <div className="privacy-layout">
          <aside className="privacy-sidebar">
            <div className="privacy-sidebar-inner">
              <h3>On this page</h3>

              <nav aria-label="Account deletion policy sections">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="privacy-sidebar-contact">
                <h4>Need help?</h4>

                <p>
                  Contact our team if you experience difficulties requesting
                  account deletion.
                </p>

                <a href={`mailto:${officialEmail}`}>
                  Contact Support
                </a>

                <p>
                  <a href={`tel:${phoneLink}`}>
                    {officialPhone}
                  </a>
                </p>
              </div>
            </div>
          </aside>

          <article className="privacy-content">
            <Section id="introduction" title="1. Introduction">
              <p>
                This Account Deletion Policy explains how users can request
                the deletion of their accounts and associated personal
                information from IFC BIZGROWTH.
              </p>

              <p>IFC BIZGROWTH is operated by IFC Bridge Lab.</p>

              <p>
                We respect users&apos; rights to control their personal
                information and provide account deletion procedures in
                accordance with applicable data protection requirements.
              </p>

              <p>
                This policy applies only to IFC BIZGROWTH and its associated
                website and mobile application.
              </p>

              <div className="privacy-info-box">
                <p>
                  <strong>Website:</strong>{" "}
                  <a href={siteUrl}>
                    ifcbizgrowth.africa
                  </a>
                </p>

                <p>
                  <strong>Contact Email:</strong>{" "}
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
            </Section>

            <Section
              id="request-deletion"
              title="2. How to Request Account Deletion"
            >
              <p>
                Users may request account deletion through the following
                methods:
              </p>

              <h3>A. Through the Mobile Application</h3>

              <p>
                Users may initiate account deletion from within the IFC
                BIZGROWTH application, where the account deletion feature is
                available.
              </p>

              <p>The intended location is:</p>

              <div className="privacy-info-box">
                <strong>Account Settings → Delete Account</strong>
              </div>

              <p>
                The application should provide clear instructions, explain
                the consequences of deletion and allow users to confirm their
                request.
              </p>

              <p>
                The actual navigation and functionality must be verified
                against the released application before this policy is
                published.
              </p>

              <h3>B. Through the Website</h3>

              <p>
                Users may also submit an account deletion request through our
                publicly accessible account deletion webpage:
              </p>

              <div className="privacy-deletion-box">
                <h3>Request Account Deletion</h3>

                <p>
                  Visit our account deletion page to submit a request or get
                  assistance with the deletion process.
                </p>

                <Link href="/account/delete" className="privacy-action">
                  Go to Account Deletion Page
                </Link>
              </div>

              <p>
                The webpage should explain how to submit a request and provide
                a way for users to contact us if they encounter difficulties.
              </p>

              <p>
                Users should not be required to reinstall the application to
                request deletion.
              </p>
            </Section>

            <Section
              id="verification"
              title="3. Verification of Account Ownership"
            >
              <p>
                To protect accounts against unauthorized deletion, we may ask
                users to verify that they own or are authorized to manage the
                account.
              </p>

              <p>
                Appropriate verification steps may include confirming access
                to the registered email address or completing another
                reasonable identity-verification process.
              </p>

              <p>
                We may request additional information where reasonably
                necessary to resolve uncertainty about the request.
              </p>

              <p>
                We will not request account passwords through ordinary email.
              </p>
            </Section>

            <Section
              id="information-deleted"
              title="4. Information That May Be Deleted"
            >
              <p>
                Depending on the account and the data involved, an approved
                deletion request may result in the deletion or removal of
                personal information associated with:
              </p>

              <BulletList
                items={[
                  "User account and profile information.",
                  "Account authentication information.",
                  "Personal contact information.",
                  "Business membership associations.",
                  "Business information directly associated with the user's account, where appropriate.",
                  "Products and services submitted by the user.",
                  "Uploaded images and other media associated with the account.",
                  "Reviews and other user-submitted content, where appropriate.",
                  "Verification information and submitted materials, where legally and technically permissible.",
                  "Advertising and marketing information associated with the account, where appropriate.",
                  "Support requests and reports containing personal information.",
                  "Other personal information that we no longer have a lawful reason to retain.",
                ]}
              />

              <p>
                The exact information deleted will depend on the user&apos;s
                relationship with the platform, the records involved and
                applicable legal requirements.
              </p>
            </Section>

            <Section
              id="information-retained"
              title="5. Information We May Need to Retain"
            >
              <p>
                Account deletion does not necessarily mean that every record
                connected to an account can be immediately erased.
              </p>

              <p>
                We may retain certain information where necessary or legally
                permitted for purposes such as:
              </p>

              <BulletList
                items={[
                  "Financial accounting and transaction records.",
                  "Invoices, payment records and refund information.",
                  "Fraud prevention and security investigations.",
                  "Resolving disputes and handling chargebacks.",
                  "Complying with legal or regulatory obligations.",
                  "Establishing, exercising or defending legal claims.",
                  "Maintaining necessary records of completed transactions.",
                ]}
              />

              <p>
                Where information must be retained, we will limit its use and
                retention to the applicable purpose and legal requirements.
              </p>
            </Section>

            <Section
              id="business-listings"
              title="6. Business Listings and Shared Business Information"
            >
              <p>
                Some users may manage business listings or participate in
                business accounts with other authorized members.
              </p>

              <p>
                Deleting an individual user account may affect access to those
                business resources.
              </p>

              <p>
                Where a business has multiple authorized members, its business
                information may remain available to other authorized users,
                subject to the platform&apos;s rules and applicable privacy
                requirements.
              </p>

              <p>
                Before deleting an account that controls a business listing,
                users should consider whether business ownership or
                administrative responsibilities need to be transferred.
              </p>

              <p>
                Deleting an individual account does not automatically
                guarantee that every business listing, review, advertisement,
                transaction record or shared item will be removed.
              </p>

              <p>
                Information about other people may also need to be preserved
                where there is a lawful reason to do so.
              </p>
            </Section>

            <Section
              id="advertising-payments"
              title="7. Advertising, Payments and Financial Records"
            >
              <p>
                If a user has paid for advertising, marketing services or
                other paid platform services, certain transaction records may
                need to be retained after account deletion.
              </p>

              <p>
                Deleting an account does not automatically cancel outstanding
                financial obligations, reverse completed payments or
                guarantee a refund.
              </p>

              <p>
                Users should review relevant transactions and save any
                invoices or records they may need before submitting a
                deletion request.
              </p>

              <p>
                Any eligible refund or payment dispute will be handled under
                the applicable{" "}
                <Link href="/payments-refunds-cancellation">
                  Payments, Refunds and Cancellation Policy
                </Link>.
              </p>
            </Section>

            <Section
              id="processing"
              title="8. Processing of Deletion Requests"
            >
              <p>After receiving a deletion request, IFC Bridge Lab will:</p>

              <ol>
                <li>Receive and review the request.</li>
                <li>
                  Verify account ownership where reasonably necessary.
                </li>
                <li>
                  Identify the account and relevant information covered by
                  the request.
                </li>
                <li>
                  Assess whether any information must be retained for legal,
                  financial, security or other legitimate purposes.
                </li>
                <li>
                  Process the deletion or removal of information where
                  appropriate.
                </li>
                <li>Communicate the outcome where possible.</li>
              </ol>

              <p>
                We will handle requests within the time required by applicable
                law.
              </p>

              <p>
                If additional verification or information is necessary,
                processing may take longer.
              </p>

              <p>
                Where we cannot delete particular information, we will retain
                it only where a valid legal or operational basis permits us to
                do so.
              </p>
            </Section>

            <Section
              id="backups"
              title="9. Backups and Third-Party Services"
            >
              <p>
                Some information may remain temporarily in system backups or
                records maintained by service providers after a deletion
                request has been processed.
              </p>

              <p>
                Such information may be removed or overwritten according to
                applicable backup cycles and provider retention practices.
              </p>

              <p>
                Information previously shared publicly may also have been
                copied, downloaded, indexed or redistributed by other users
                or third parties.
              </p>

              <p>
                IFC Bridge Lab cannot guarantee the removal of copies
                independently held by third parties.
              </p>
            </Section>

            <Section
              id="irreversibility"
              title="10. Irreversibility of Account Deletion"
            >
              <p>
                Account deletion may permanently remove access to the account
                and associated platform services.
              </p>

              <p>
                Once deletion has been completed, account recovery may not be
                possible.
              </p>

              <p>
                Users should save any information they need, including
                invoices and relevant business records, before confirming
                deletion.
              </p>
            </Section>

            <Section
              id="privacy-rights"
              title="11. Deletion Requests and Privacy Rights"
            >
              <p>
                Submitting an account deletion request does not remove any
                other privacy rights available under applicable data
                protection laws.
              </p>

              <p>
                Depending on the circumstances and applicable law, users may
                also have rights to:
              </p>

              <BulletList
                items={[
                  "Request access to their personal information.",
                  "Request correction of inaccurate information.",
                  "Request deletion of eligible personal information.",
                  "Object to or request restrictions on certain processing.",
                  "Raise concerns about how their personal information is handled.",
                ]}
              />

              <p>
                Requests may be submitted using the contact details below.
              </p>

              <p>
                For more information about how personal information is
                handled, please review our{" "}
                <Link href="/privacy">Privacy Policy</Link>.
              </p>
            </Section>

            <Section id="contact" title="12. Contact Information">
              <p>
                For account deletion requests, difficulties with the deletion
                process or questions about this policy, contact:
              </p>

              <div className="privacy-contact-card">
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
              </div>
            </Section>

            <Section id="changes" title="13. Changes to This Policy">
              <p>
                We may update this policy when our services, technical systems
                or legal obligations change.
              </p>

              <p>
                The latest version will be published on our website with its
                updated date.
              </p>

              <p>
                Users should review this policy periodically.
              </p>
            </Section>

            <div className="privacy-end">
              <div className="privacy-end-icon">✓</div>
              <h3>Account and Data Control</h3>
              <p>
                We aim to provide users with a clear process for requesting
                account deletion and managing their personal information.
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
  }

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
  title: "Acceptable Use Policy | IFC BIZGROWTH",
  description:
    "Read the IFC BIZGROWTH Acceptable Use Policy covering account integrity, business listings, advertising, payments, platform security, privacy and prohibited activities.",
  alternates: {
    canonical: `${siteUrl}/acceptable-use`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Acceptable Use Policy | IFC BIZGROWTH",
    description:
      "Understand the rules and responsibilities governing the use of IFC BIZGROWTH.",
    url: `${siteUrl}/acceptable-use`,
    siteName: "IFC BIZGROWTH",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Acceptable Use Policy | IFC BIZGROWTH",
    description:
      "Understand the rules and responsibilities governing the use of IFC BIZGROWTH.",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "who-this-policy-applies-to", title: "2. Who This Policy Applies To" },
  { id: "account-integrity", title: "3. Account Integrity" },
  { id: "business-listing-requirements", title: "4. Business Listing Requirements" },
  { id: "products-and-services", title: "5. Products and Services" },
  { id: "business-verification", title: "6. Business Verification" },
  { id: "reviews-and-user-submissions", title: "7. Reviews and User Submissions" },
  { id: "advertising-and-campaigns", title: "8. Advertising and Campaigns" },
  { id: "marketing-service-requests", title: "9. Marketing Service Requests" },
  { id: "payments-and-financial-misuse", title: "10. Payments and Financial Misuse" },
  { id: "platform-security", title: "11. Platform Security and Technical Misuse" },
  { id: "privacy-and-personal-information", title: "12. Privacy and Personal Information" },
  { id: "support-requests-and-reports", title: "13. Support Requests and Reports" },
  { id: "intellectual-property", title: "14. Intellectual Property" },
  { id: "enforcement", title: "15. Enforcement and Account Restrictions" },
  { id: "reporting-violations", title: "16. Reporting Violations" },
  { id: "relationship-with-other-policies", title: "17. Relationship With Other Policies" },
  { id: "changes-to-this-policy", title: "18. Changes to This Policy" },
  { id: "contact-information", title: "19. Contact Information" },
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

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ol>
  );
}

export default function AcceptableUsePolicyPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Acceptable Use Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            PLATFORM POLICY
          </div>

          <h1>Acceptable Use Policy</h1>

          <p className="privacy-intro">
            This policy explains the rules and responsibilities that apply
            when accessing or using IFC BIZGROWTH. It is designed to protect
            users, businesses, platform information, payment processes and
            the integrity of our services.
          </p>

          <div className="privacy-meta">
            <span>
              <strong>Operated by:</strong> IFC Bridge Lab
            </span>
            <span>
              <strong>Effective Date:</strong> {effectiveDate}
            </span>
            <span>
              <strong>Last Updated:</strong> {effectiveDate}
            </span>
          </div>
        </header>

        <div className="privacy-layout">
          <aside className="privacy-sidebar">
            <div className="privacy-sidebar-inner">
              <h3>On this page</h3>

              <nav aria-label="Acceptable Use Policy contents">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="privacy-sidebar-contact">
                <h4>Questions about this policy?</h4>

                <p>
                  Contact our team if you need clarification or want to report
                  suspected misuse of the platform.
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
            <div className="privacy-info-box">
              <strong>Important:</strong>
              <p>
                By accessing or using IFC BIZGROWTH, you agree to comply with
                this Acceptable Use Policy, our Terms and Conditions and
                applicable laws.
              </p>
            </div>

            <Section id="introduction" title="1. Introduction">
              <p>
                This Acceptable Use Policy establishes the rules governing
                how users may access and use IFC BIZGROWTH.
              </p>

              <p>
                IFC BIZGROWTH is operated under IFC Bridge Lab and provides
                business discovery, business listings, product and service
                promotion, reviews, business verification, advertising and
                marketing-related services.
              </p>

              <p>
                This policy is designed to protect users, businesses,
                platform information, payment processes and the integrity
                of the platform.
              </p>

              <p>
                By using IFC BIZGROWTH, you agree to comply with this policy,
                our Terms and Conditions and applicable laws.
              </p>
            </Section>

            <Section
              id="who-this-policy-applies-to"
              title="2. Who This Policy Applies To"
            >
              <p>
                This policy applies to everyone using IFC BIZGROWTH,
                including:
              </p>

              <BulletList
                items={[
                  "Visitors browsing business listings.",
                  "Users creating accounts.",
                  "Business owners managing business profiles.",
                  "Business members accessing shared business features.",
                  "Users submitting reviews.",
                  "Businesses submitting verification information.",
                  "Advertisers creating advertising campaigns.",
                  "Users requesting marketing services.",
                  "Users making payments or requesting refunds.",
                ]}
              />
            </Section>

            <Section id="account-integrity" title="3. Account Integrity">
              <p>
                Users must provide accurate information when creating and
                managing accounts.
              </p>

              <p>You must not:</p>

              <NumberedList
                items={[
                  "Register using another person's identity without authorization.",
                  "Impersonate a business, individual or organization.",
                  "Submit deliberately false account information.",
                  "Attempt to access another user's account.",
                  "Share or misuse authentication credentials.",
                  "Manipulate account permissions or business membership.",
                  "Use accounts to facilitate fraud or deception.",
                ]}
              />

              <p>
                Users are responsible for keeping their account information
                accurate and protecting their authentication credentials.
              </p>
            </Section>

            <Section
              id="business-listing-requirements"
              title="4. Business Listing Requirements"
            >
              <p>
                Businesses using IFC BIZGROWTH must ensure that their listings
                contain accurate, lawful and relevant information.
              </p>

              <p>Business listings must not:</p>

              <BulletList
                items={[
                  "Represent a business that does not exist.",
                  "Misrepresent business ownership.",
                  "Use another business's identity without authorization.",
                  "Contain deliberately false contact information.",
                  "Publish misleading business locations.",
                  "Make deceptive claims about products or services.",
                  "Contain unlawful or prohibited promotional material.",
                  "Mislead customers about business operations.",
                ]}
              />

              <p>
                Business owners must update their listings when important
                information changes.
              </p>

              <p>
                IFC BIZGROWTH may restrict or remove listings that violate
                this policy.
              </p>
            </Section>

            <Section
              id="products-and-services"
              title="5. Products and Services"
            >
              <p>
                Users publishing products or services must provide truthful
                descriptions.
              </p>

              <p>You must not:</p>

              <BulletList
                items={[
                  "Advertise illegal products or services.",
                  "Publish fraudulent product descriptions.",
                  "Misrepresent product quality or availability.",
                  "Advertise products you are not authorized to sell.",
                  "Use another person's copyrighted product images without permission.",
                  "Mislead customers about prices or important conditions.",
                  "Use product or service listings to distribute spam or malicious links.",
                ]}
              />

              <p>
                Businesses are responsible for ensuring that their products
                and services comply with applicable laws.
              </p>
            </Section>

            <Section
              id="business-verification"
              title="6. Business Verification"
            >
              <p>
                IFC BIZGROWTH provides business verification functionality.
              </p>

              <p>Users submitting verification information must:</p>

              <NumberedList
                items={[
                  "Provide genuine and accurate information.",
                  "Submit documents they are authorized to provide.",
                  "Avoid altering documents to misrepresent business information.",
                  "Avoid submitting another business's documents without authorization.",
                  "Respond honestly to verification-related requests.",
                ]}
              />

              <p>
                The submission of false or misleading verification
                information is prohibited.
              </p>

              <p>
                A verification status must not be represented as a government
                licence, regulatory approval or guarantee of business quality.
              </p>

              <p>
                IFC BIZGROWTH may review verification information and take
                appropriate action where inconsistencies or suspected misuse
                are identified.
              </p>
            </Section>

            <Section
              id="reviews-and-user-submissions"
              title="7. Reviews and User Submissions"
            >
              <p>
                Users must submit genuine and relevant reviews.
              </p>

              <p>You must not:</p>

              <BulletList
                items={[
                  "Publish fake customer reviews.",
                  "Pay for or coordinate deceptive reviews.",
                  "Manipulate ratings.",
                  "Publish reviews intended to harass or threaten others.",
                  "Submit defamatory or knowingly false statements.",
                  "Publish private information without authorization.",
                  "Use reviews to advertise unrelated products or services.",
                ]}
              />

              <p>
                Reviews should reflect genuine experiences or clearly
                identified opinions.
              </p>

              <p>
                IFC BIZGROWTH may restrict or remove submissions that violate
                this policy.
              </p>
            </Section>

            <Section
              id="advertising-and-campaigns"
              title="8. Advertising and Campaigns"
            >
              <p>
                Businesses using advertising features must ensure that
                advertisements are truthful, lawful and relevant to the
                advertised products or services.
              </p>

              <p>The following activities are prohibited:</p>

              <NumberedList
                items={[
                  "Fraudulent advertisements.",
                  "Misleading promotional claims.",
                  "Fake discounts or deceptive pricing.",
                  "Advertisements impersonating another business.",
                  "Advertisements containing malicious links.",
                  "Unauthorized use of copyrighted materials.",
                  "Advertising illegal products or services.",
                  "Attempts to manipulate impressions, clicks or other advertising statistics.",
                  "Attempts to exploit advertising campaigns or payment processes.",
                ]}
              />

              <p>
                Advertisers are responsible for the accuracy and legality of
                their advertising materials.
              </p>

              <p>
                IFC BIZGROWTH may reject, restrict, pause or remove
                advertisements that violate this policy.
              </p>

              <p>
                Payment for an advertising campaign does not guarantee a
                particular number of impressions, clicks, customers or sales.
              </p>
            </Section>

            <Section
              id="marketing-service-requests"
              title="9. Marketing Service Requests"
            >
              <p>
                Users requesting marketing services must provide accurate
                information and materials relevant to their requests.
              </p>

              <p>You must not:</p>

              <BulletList
                items={[
                  "Submit fraudulent marketing requests.",
                  "Upload files containing malicious software.",
                  "Submit materials you do not have permission to use.",
                  "Misrepresent the business or campaign being promoted.",
                  "Use marketing services to facilitate unlawful activities.",
                ]}
              />

              <p>
                Requests may be reviewed and handled according to the
                applicable service description and agreement.
              </p>
            </Section>

            <Section
              id="payments-and-financial-misuse"
              title="10. Payments and Financial Misuse"
            >
              <p>
                IFC BIZGROWTH supports payment-related features, including
                payment orders, payment records, invoices and refunds.
              </p>

              <p>Users must not:</p>

              <BulletList
                items={[
                  "Submit fraudulent payment information.",
                  "Manipulate payment records.",
                  "Attempt to exploit payment processing errors.",
                  "Submit false refund claims.",
                  "Misrepresent payment completion.",
                  "Interfere with payment verification or transaction processing.",
                  "Use stolen payment credentials.",
                  "Attempt to obtain services through deceptive payment activity.",
                ]}
              />

              <p>
                Users must follow the applicable payment, cancellation and
                refund conditions.
              </p>

              <p>
                Suspected fraudulent transactions may be investigated and
                handled in accordance with applicable law.
              </p>
            </Section>

            <Section
              id="platform-security"
              title="11. Platform Security and Technical Misuse"
            >
              <p>
                Users must not attempt to compromise the security, availability
                or integrity of IFC BIZGROWTH.
              </p>

              <p>Prohibited activities include:</p>

              <BulletList
                items={[
                  "Unauthorized access to databases or accounts.",
                  "Attempts to bypass access restrictions.",
                  "SQL injection or other malicious input attacks.",
                  "Uploading malicious files or code.",
                  "Disrupting platform services.",
                  "Attempting to extract private information.",
                  "Interfering with authentication processes.",
                  "Exploiting technical vulnerabilities for unauthorized purposes.",
                  "Conducting unauthorized automated data collection.",
                  "Attempting to interfere with payment or advertising systems.",
                ]}
              />

              <p>
                Users who discover a security vulnerability should report it
                responsibly rather than exploit it.
              </p>
            </Section>

            <Section
              id="privacy-and-personal-information"
              title="12. Privacy and Personal Information"
            >
              <p>
                Users must respect the privacy of other individuals and
                businesses.
              </p>

              <p>You must not:</p>

              <NumberedList
                items={[
                  "Collect another person's personal information without an appropriate lawful basis.",
                  "Publish private information without authorization.",
                  "Use platform information for harassment or intimidation.",
                  "Distribute confidential business information without permission.",
                  "Use contact information obtained through the platform for unlawful purposes.",
                ]}
              />

              <p>
                Users are responsible for ensuring that information they
                upload or publish may lawfully be shared.
              </p>
            </Section>

            <Section
              id="support-requests-and-reports"
              title="13. Support Requests and Reports"
            >
              <p>
                IFC BIZGROWTH provides support and reporting-related
                functionality.
              </p>

              <p>
                Users must submit genuine support requests and reports.
              </p>

              <p>You must not:</p>

              <BulletList
                items={[
                  "Submit knowingly false reports.",
                  "Abuse support channels.",
                  "Threaten or harass support personnel.",
                  "Submit malicious files.",
                  "Deliberately misrepresent incidents.",
                  "Use support requests to disrupt platform operations.",
                ]}
              />

              <p>
                Reports should contain sufficient and accurate information
                to help explain the issue.
              </p>
            </Section>

            <Section
              id="intellectual-property"
              title="14. Intellectual Property"
            >
              <p>
                Users must respect the intellectual property rights of
                IFC Bridge Lab and other rights holders.
              </p>

              <p>
                You must not upload, distribute or publish content that
                infringes another person's copyright, trademark or other
                protected rights.
              </p>

              <p>
                Business owners are responsible for ensuring that they have
                permission to use submitted logos, images, videos, descriptions
                and other materials.
              </p>

              <p>
                IFC BIZGROWTH may restrict content where there is a credible
                intellectual property complaint or other lawful reason.
              </p>
            </Section>

            <Section
              id="enforcement"
              title="15. Enforcement and Account Restrictions"
            >
              <p>
                Where we identify suspected violations of this policy,
                IFC Bridge Lab may take appropriate action, subject to
                applicable law.
              </p>

              <p>Depending on the circumstances, actions may include:</p>

              <BulletList
                items={[
                  "Reviewing reported content.",
                  "Requesting clarification or additional information.",
                  "Restricting business listings.",
                  "Removing prohibited content.",
                  "Restricting advertising campaigns.",
                  "Suspending access to certain features.",
                  "Suspending or terminating accounts.",
                  "Referring suspected unlawful activity to appropriate authorities where legally required or permitted.",
                ]}
              />

              <p>
                The action taken will depend on the nature and seriousness
                of the violation.
              </p>
            </Section>

            <Section
              id="reporting-violations"
              title="16. Reporting Violations"
            >
              <p>
                Users may report suspected violations, fraudulent listings,
                misleading advertisements, abusive reviews or other platform
                misuse through available reporting or support channels.
              </p>

              <p>Users may also contact:</p>

              <div className="privacy-info-box">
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

              <p>
                Reports should include relevant details and supporting
                information where available.
              </p>
            </Section>

            <Section
              id="relationship-with-other-policies"
              title="17. Relationship With Other Policies"
            >
              <p>
                This policy should be read together with:
              </p>

              <ul>
                <li>
                  <Link href="/privacy">
                    IFC BIZGROWTH Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link href="/terms">
                    IFC BIZGROWTH Terms and Conditions
                  </Link>
                </li>

                <li>
                  <Link href="/cookies">
                    IFC BIZGROWTH Cookie Policy
                  </Link>
                </li>

                <li>
                  <Link href="/advertising-policy">
                    IFC BIZGROWTH Advertising Policy
                  </Link>
                </li>

                <li>
                  <Link href="/business-listing-policy">
                    IFC BIZGROWTH Business Listing and Verification Policy
                  </Link>
                </li>

                <li>
                  <Link href="/payments-refunds-cancellation">
                    IFC BIZGROWTH Payments, Refunds and Cancellation Policy
                  </Link>
                </li>

                <li>
                  <Link href="/account-deletion-policy">
                    IFC BIZGROWTH Account Deletion Policy
                  </Link>
                </li>
              </ul>

              <p>
                Where a specific policy provides additional requirements for
                a particular service, users must comply with those
                requirements as well.
              </p>
            </Section>

            <Section
              id="changes-to-this-policy"
              title="18. Changes to This Policy"
            >
              <p>
                IFC Bridge Lab may update this policy when platform features,
                operational requirements or applicable laws change.
              </p>

              <p>
                Updated versions will be published on the IFC BIZGROWTH
                website with a revised date.
              </p>
            </Section>

            <Section
              id="contact-information"
              title="19. Contact Information"
            >
              <p>
                For questions or reports concerning this policy, contact:
              </p>

              <div className="privacy-contact-card">
                <h3>IFC Bridge Lab</h3>

                <p>
                  <strong>Platform:</strong> IFC BIZGROWTH
                </p>

                <p>
                  <strong>Website:</strong>{" "}
                  <a href={siteUrl}>ifcbizgrowth.africa</a>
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

            <div className="privacy-end">
              <div className="privacy-end-icon">✓</div>
              <h2>End of Acceptable Use Policy</h2>
              <p>
                Thank you for helping maintain a trustworthy and responsible
                business discovery platform.
              </p>
            </div>

            <div className="privacy-deletion-box">
              <h3>Explore Our Other Policies</h3>

              <p>
                Learn more about how IFC BIZGROWTH operates and how your
                information is handled.
              </p>

              <div className="privacy-action">
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/cookies">Cookie Policy</Link>
                <Link href="/terms">Terms and Conditions</Link>
                <Link href="/account-deletion-policy">
                  Account Deletion Policy
                </Link>
                <Link href="/payments-refunds-cancellation">
                  Payments and Refunds
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
    }

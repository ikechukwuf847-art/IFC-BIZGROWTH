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
  title: "Business Listing and Verification Policy | IFC BIZGROWTH",
  description:
    "Read the IFC BIZGROWTH Business Listing and Verification Policy covering business registration, listing requirements, verification submissions, public visibility and business owner responsibilities.",
  alternates: {
    canonical: `${siteUrl}/business-listing-policy`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Business Listing and Verification Policy | IFC BIZGROWTH",
    description:
      "Understand the requirements for creating, managing and verifying business listings on IFC BIZGROWTH.",
    url: `${siteUrl}/business-listing-policy`,
    siteName: "IFC BIZGROWTH",
    type: "article",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Listing and Verification Policy | IFC BIZGROWTH",
    description:
      "Understand the requirements for creating, managing and verifying business listings on IFC BIZGROWTH.",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "business-registration", title: "2. Business Registration and Listing Creation" },
  { id: "ownership-and-authorization", title: "3. Business Ownership and Authorization" },
  { id: "accuracy-of-information", title: "4. Accuracy of Business Information" },
  { id: "business-locations", title: "5. Business Locations" },
  { id: "business-images-and-media", title: "6. Business Images and Media" },
  { id: "products-and-services", title: "7. Products and Services" },
  { id: "public-business-visibility", title: "8. Public Business Visibility" },
  { id: "business-verification", title: "9. Business Verification" },
  { id: "verification-requirements", title: "10. Verification Requirements" },
  { id: "verification-decisions", title: "11. Verification Decisions" },
  { id: "what-verification-does-not-mean", title: "12. What Verification Does Not Mean" },
  { id: "reviews-and-reputation", title: "13. Reviews and Business Reputation" },
  { id: "business-promotions", title: "14. Business Promotions" },
  { id: "business-members", title: "15. Multiple Business Members" },
  { id: "listing-review-and-removal", title: "16. Listing Review, Restrictions and Removal" },
  { id: "business-owner-responsibility", title: "17. Business Owner Responsibility" },
  { id: "changes-to-policy", title: "18. Changes to This Policy" },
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
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ol>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

export default function BusinessListingPolicyPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Business Listing and Verification Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            PLATFORM POLICY
          </div>

          <h1>Business Listing and Verification Policy</h1>

          <p className="privacy-intro">
            This policy explains the requirements for creating, managing,
            publishing and verifying business listings on IFC BIZGROWTH. It
            establishes the responsibilities of business owners and explains
            how business listings and verification submissions may be handled.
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

              <nav aria-label="Business Listing and Verification Policy contents">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="privacy-sidebar-contact">
                <h4>Need assistance?</h4>

                <p>
                  Contact our team if you have questions about business
                  listings or verification.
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
                By creating or managing a business listing on IFC BIZGROWTH,
                you agree to comply with this policy, our Terms and Conditions
                and applicable laws.
              </p>
            </div>

            <Section id="introduction" title="1. Introduction">
              <p>
                This Business Listing and Verification Policy explains the
                requirements for creating, managing, publishing and verifying
                business listings on IFC BIZGROWTH.
              </p>

              <p>
                IFC BIZGROWTH is operated under IFC Bridge Lab and provides a
                platform where businesses can present their information,
                products and services to potential customers.
              </p>

              <p>
                This policy establishes the responsibilities of business
                owners and explains how business listings and verification
                submissions may be handled.
              </p>

              <p>
                By creating or managing a business listing, you agree to
                comply with this policy, our{" "}
                <Link href="/terms">Terms and Conditions</Link> and
                applicable laws.
              </p>
            </Section>

            <Section
              id="business-registration"
              title="2. Business Registration and Listing Creation"
            >
              <p>
                Businesses may create listings on IFC BIZGROWTH by providing
                the information requested through the platform.
              </p>

              <p>
                Depending on the available features, a business listing may
                contain:
              </p>

              <BulletList
                items={[
                  "Business name.",
                  "Business description.",
                  "Business category and subcategory.",
                  "Contact information.",
                  "Business location.",
                  "Operating hours.",
                  "Products and services.",
                  "Business photographs and media.",
                  "Website and social media links.",
                  "Promotions and other business information.",
                ]}
              />

              <p>
                Business owners must ensure that all submitted information
                is accurate, current and lawful.
              </p>

              <p>
                Creating a listing does not automatically mean that the
                business has been verified or approved.
              </p>
            </Section>

            <Section
              id="ownership-and-authorization"
              title="3. Business Ownership and Authorization"
            >
              <p>
                Only individuals who own a business or have appropriate
                authorization may create or manage its listing.
              </p>

              <p>By creating or managing a business listing, you confirm that:</p>

              <NumberedList
                items={[
                  "You are the business owner or an authorized representative.",
                  "You have permission to submit the business information.",
                  "You have permission to use the uploaded photographs, logos and other materials.",
                  "You will not impersonate another business.",
                  "You will not deliberately misrepresent business ownership.",
                ]}
              />

              <p>
                IFC BIZGROWTH may request additional information where
                ownership or authorization is unclear.
              </p>
            </Section>

            <Section
              id="accuracy-of-information"
              title="4. Accuracy of Business Information"
            >
              <p>
                Business owners are responsible for maintaining accurate
                information.
              </p>

              <p>You must ensure that:</p>

              <BulletList
                items={[
                  "Your business name correctly identifies your business.",
                  "Your description accurately represents your activities.",
                  "Your category and subcategory are appropriate.",
                  "Your contact information is functional and current.",
                  "Your location information is not deliberately misleading.",
                  "Your operating hours reflect your actual business hours.",
                  "Your products and services are accurately described.",
                  "Your promotions contain truthful information.",
                ]}
              />

              <p>
                Business owners should update their listings whenever
                important information changes.
              </p>

              <p>
                IFC BIZGROWTH is not responsible for inaccuracies deliberately
                or negligently submitted by business owners, subject to
                applicable law.
              </p>
            </Section>

            <Section id="business-locations" title="5. Business Locations">
              <p>
                Businesses may provide location information to help customers
                discover and contact them.
              </p>

              <p>Business owners must not:</p>

              <BulletList
                items={[
                  "Publish fake business addresses.",
                  "Claim to operate from locations they do not control or legitimately use.",
                  "Misrepresent their service areas.",
                  "Publish another person's private address without authorization.",
                  "Use location information to deceive customers.",
                ]}
              />

              <p>
                Some location information may be publicly displayed depending
                on the listing's visibility and settings.
              </p>
            </Section>

            <Section
              id="business-images-and-media"
              title="6. Business Images and Media"
            >
              <p>
                Businesses may upload photographs and other media to support
                their listings.
              </p>

              <p>Uploaded materials must:</p>

              <BulletList
                items={[
                  "Relate to the business or its legitimate activities.",
                  "Be accurate and not deliberately misleading.",
                  "Be owned by the uploader or used with appropriate permission.",
                  "Respect copyright, trademark and privacy rights.",
                  "Not contain unlawful, harmful or prohibited material.",
                ]}
              />

              <p>
                IFC BIZGROWTH may restrict or remove media that violates
                this policy.
              </p>
            </Section>

            <Section
              id="products-and-services"
              title="7. Products and Services"
            >
              <p>
                Businesses may use the platform to present their products
                and services.
              </p>

              <p>
                All product and service information must be accurate and lawful.
              </p>

              <p>Businesses must not:</p>

              <BulletList
                items={[
                  "Advertise prohibited or illegal products.",
                  "Publish fraudulent product descriptions.",
                  "Misrepresent prices or availability.",
                  "Make deceptive claims.",
                  "Use another business's materials without authorization.",
                  "Advertise services they are not legally permitted to provide.",
                ]}
              />

              <p>
                Businesses remain responsible for fulfilling their own
                customer obligations.
              </p>
            </Section>

            <Section
              id="public-business-visibility"
              title="8. Public Business Visibility"
            >
              <p>
                IFC BIZGROWTH supports public business discovery.
              </p>

              <p>
                Information designated for public display may be accessible
                to website visitors and application users.
              </p>

              <p>Publicly visible information may include:</p>

              <BulletList
                items={[
                  "Business names and descriptions.",
                  "Business categories.",
                  "Public contact details.",
                  "Business locations.",
                  "Operating hours.",
                  "Products and services.",
                  "Uploaded business media.",
                  "Social media links.",
                  "Published promotions.",
                  "Published reviews.",
                ]}
              />

              <p>
                Business owners should not submit confidential or sensitive
                personal information as public listing content.
              </p>

              <p>
                A business's visibility may depend on its publication status
                and applicable platform settings.
              </p>
            </Section>

            <Section
              id="business-verification"
              title="9. Business Verification"
            >
              <p>
                IFC BIZGROWTH provides a business verification feature through
                which businesses may submit information for review.
              </p>

              <p>
                Verification is intended to help assess information submitted
                about a business.
              </p>

              <p>
                Submitting a verification request does not guarantee approval.
              </p>

              <p>
                IFC BIZGROWTH may assess submitted information and supporting
                materials before determining whether verification requirements
                have been satisfied.
              </p>
            </Section>

            <Section
              id="verification-requirements"
              title="10. Verification Requirements"
            >
              <p>
                Businesses submitting verification information must:
              </p>

              <NumberedList
                items={[
                  "Provide genuine and accurate information.",
                  "Submit authentic documents where requested.",
                  "Ensure that submitted documents relate to the business being verified.",
                  "Have authorization to submit the documents.",
                  "Avoid altering or falsifying supporting materials.",
                  "Respond accurately to relevant verification enquiries.",
                ]}
              />

              <p>
                Providing false, altered or misleading information may result
                in rejection or other appropriate action.
              </p>
            </Section>

            <Section
              id="verification-decisions"
              title="11. Verification Decisions"
            >
              <p>
                A verification submission may be subject to review.
              </p>

              <p>
                Depending on the review process and available functionality,
                a submission may be approved, rejected or remain pending.
              </p>

              <p>
                IFC BIZGROWTH may request additional information where
                necessary.
              </p>

              <p>
                A verification decision does not guarantee that every detail
                about a business is accurate or that the business will
                continue to operate in the same manner.
              </p>

              <p>
                IFC BIZGROWTH may reconsider a verification status where:
              </p>

              <BulletList
                items={[
                  "Material information is discovered to be false.",
                  "Supporting documents are found to be misleading.",
                  "Business ownership or relevant information changes.",
                  "There is credible evidence of impersonation or fraud.",
                  "The business no longer satisfies applicable verification requirements.",
                ]}
              />
            </Section>

            <Section
              id="what-verification-does-not-mean"
              title="12. What Verification Does Not Mean"
            >
              <p>Verification on IFC BIZGROWTH:</p>

              <BulletList
                items={[
                  "Is not a government licence.",
                  "Is not regulatory approval.",
                  "Is not a guarantee of business quality.",
                  "Is not a guarantee of customer satisfaction.",
                  "Is not a guarantee of financial stability.",
                  "Does not guarantee that a business will fulfil its promises.",
                  "Does not make IFC BIZGROWTH a party to transactions between businesses and customers.",
                ]}
              />

              <p>
                Customers should conduct their own checks before entering
                into transactions.
              </p>
            </Section>

            <Section
              id="reviews-and-reputation"
              title="13. Reviews and Business Reputation"
            >
              <p>
                IFC BIZGROWTH may allow users to submit reviews relating to
                listed businesses.
              </p>

              <p>
                Businesses must not manipulate reviews, purchase fake reviews
                or attempt to mislead customers through fabricated feedback.
              </p>

              <p>
                Businesses must not threaten or harass users because of
                genuine reviews.
              </p>

              <p>
                Users submitting reviews must comply with the platform's{" "}
                <Link href="/acceptable-use">Acceptable Use Policy</Link>.
              </p>

              <p>
                IFC BIZGROWTH may restrict or remove reviews that violate
                applicable policies or laws.
              </p>
            </Section>

            <Section
              id="business-promotions"
              title="14. Business Promotions"
            >
              <p>
                Businesses may publish promotions through available platform
                features.
              </p>

              <p>
                Promotional information must be truthful, accurate and
                consistent with the actual offer.
              </p>

              <p>
                Businesses must clearly communicate important conditions
                associated with promotions.
              </p>

              <p>
                IFC BIZGROWTH does not guarantee that a promotion will
                generate customers, sales or other business results.
              </p>
            </Section>

            <Section
              id="business-members"
              title="15. Multiple Business Members"
            >
              <p>
                Where the platform permits multiple members to access or
                manage a business, the business owner or authorized
                administrator is responsible for granting appropriate access.
              </p>

              <p>
                Members must use their access only for legitimate business
                purposes.
              </p>

              <p>
                Unauthorized access, misuse of permissions or attempts to
                interfere with another member's account are prohibited.
              </p>
            </Section>

            <Section
              id="listing-review-and-removal"
              title="16. Listing Review, Restrictions and Removal"
            >
              <p>
                IFC BIZGROWTH may review business listings and related content
                where necessary to maintain platform integrity.
              </p>

              <p>
                Listings may be restricted, unpublished or removed where
                there are reasonable concerns involving:
              </p>

              <BulletList
                items={[
                  "Fraudulent business information.",
                  "Impersonation.",
                  "False verification submissions.",
                  "Illegal products or services.",
                  "Intellectual property violations.",
                  "Misleading promotions.",
                  "Privacy violations.",
                  "Violations of platform policies.",
                  "Legal or regulatory requirements.",
                ]}
              />

              <p>
                Where reasonably possible and appropriate, the business may
                be informed of significant restrictions and relevant next
                steps.
              </p>
            </Section>

            <Section
              id="business-owner-responsibility"
              title="17. Business Owner Responsibility"
            >
              <p>Business owners remain responsible for:</p>

              <BulletList
                items={[
                  "Their business operations.",
                  "Their products and services.",
                  "Customer transactions.",
                  "Business licences and regulatory obligations.",
                  "Accuracy of submitted information.",
                  "Customer communication.",
                  "Fulfilment of advertised offers.",
                  "Compliance with applicable laws.",
                ]}
              />

              <p>
                Listing a business on IFC BIZGROWTH does not transfer these
                responsibilities to IFC Bridge Lab.
              </p>
            </Section>

            <Section
              id="changes-to-policy"
              title="18. Changes to This Policy"
            >
              <p>
                IFC Bridge Lab may update this policy when business listing
                features, verification procedures or applicable legal
                requirements change.
              </p>

              <p>
                The latest version will be published on the IFC BIZGROWTH
                website with an updated revision date.
              </p>
            </Section>

            <Section
              id="contact-information"
              title="19. Contact Information"
            >
              <p>
                For questions, complaints or concerns about business listings
                or verification, contact:
              </p>

              <div className="privacy-contact-card">
                <h3>IFC Bridge Lab</h3>

                <p>
                  <strong>Platform:</strong> IFC BIZGROWTH
                </p>

                <p>
                  <strong>Website:</strong>{" "}
                  <a href={siteUrl}>{siteUrl}</a>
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

              <h2>End of Business Listing and Verification Policy</h2>

              <p>
                Thank you for helping maintain accurate, reliable and
                trustworthy business information on IFC BIZGROWTH.
              </p>
            </div>

            <div className="privacy-deletion-box">
              <h3>Explore our other policies</h3>

              <p>
                Learn more about the rules and practices governing IFC
                BIZGROWTH.
              </p>

              <div className="privacy-action">
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/acceptable-use">Acceptable Use Policy</Link>
                <Link href="/cookies">Cookie Policy</Link>
                <Link href="/terms">Terms and Conditions</Link>
                <Link href="/advertising-policy">Advertising Policy</Link>
                <Link href="/payments-refunds-cancellation">
                  Payments, Refunds and Cancellation Policy
                </Link>
                <Link href="/intellectual-property-policy">
                  Intellectual Property Policy
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
  }

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./../privacy/privacy.css";

const siteUrl = "https://ifcbizgrowth.africa";
const officialEmail = "contactus@ifcbizgrowth.africa";
const officialPhone = "+234 708 692 2028";
const phoneLink = "+234708692028";
const effectiveDate = "1 December 2026";

export const metadata: Metadata = {
  title: "Advertising Policy | IFC BIZGROWTH",
  description:
    "Read the IFC BIZGROWTH Advertising Policy covering advertiser eligibility, advertising content, campaign management, payments, prohibited advertisements and advertiser responsibilities.",
  alternates: {
    canonical: `${siteUrl}/advertising-policy`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Advertising Policy | IFC BIZGROWTH",
    description:
      "Understand the rules and requirements governing advertisements and promotional campaigns on IFC BIZGROWTH.",
    url: `${siteUrl}/advertising-policy`,
    siteName: "IFC BIZGROWTH",
    type: "article",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Advertising Policy | IFC BIZGROWTH",
    description:
      "The advertising rules and requirements governing campaigns on IFC BIZGROWTH.",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "advertising-services", title: "2. Advertising Services" },
  { id: "eligibility", title: "3. Advertiser Eligibility" },
  { id: "content-requirements", title: "4. Advertising Content Requirements" },
  { id: "prohibited-advertisements", title: "5. Prohibited Advertisements" },
  { id: "advertising-creatives", title: "6. Advertising Creatives" },
  { id: "campaign-management", title: "7. Campaign Creation and Management" },
  { id: "packages-pricing", title: "8. Advertising Packages and Pricing" },
  { id: "placements", title: "9. Advertisement Placements" },
  { id: "performance-statistics", title: "10. Advertising Performance and Statistics" },
  { id: "interaction-tracking", title: "11. Advertisement Interaction Tracking" },
  { id: "payments-activation", title: "12. Payments and Campaign Activation" },
  { id: "campaign-changes", title: "13. Campaign Changes, Pausing and Rejection" },
  { id: "advertiser-responsibilities", title: "14. Advertiser Responsibilities" },
  { id: "intellectual-property", title: "15. Intellectual Property" },
  { id: "enforcement", title: "16. Enforcement" },
  { id: "related-policies", title: "17. Relationship With Other Policies" },
  { id: "policy-changes", title: "18. Changes to This Policy" },
  { id: "contact", title: "19. Contact Information" },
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
    <section id={id}>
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

export default function AdvertisingPolicyPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Advertising Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            PLATFORM POLICY
          </div>

          <h1>Advertising Policy</h1>

          <p className="privacy-intro">
            The rules and requirements governing advertisements, promotional
            campaigns and advertising services on IFC BIZGROWTH.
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

              <nav aria-label="Advertising Policy sections">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="privacy-sidebar-contact">
                <h3>Need help?</h3>

                <p>
                  Contact our team if you have questions about advertising
                  services or campaign requirements.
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
                This Advertising Policy establishes the rules governing
                advertisements and promotional campaigns on IFC BIZGROWTH.
              </p>

              <p>
                IFC BIZGROWTH is operated under IFC Bridge Lab and provides
                advertising opportunities that enable eligible businesses and
                advertisers to promote their products, services and business
                activities.
              </p>

              <p>
                This policy explains advertiser responsibilities, advertising
                requirements, campaign management, content restrictions and
                enforcement.
              </p>

              <p>
                By purchasing, submitting or using advertising services on IFC
                BIZGROWTH, you agree to this policy, our Terms and Conditions
                and applicable laws.
              </p>
            </Section>

            <Section id="advertising-services" title="2. Advertising Services">
              <p>
                IFC BIZGROWTH may provide advertising features including:
              </p>

              <BulletList
                items={[
                  "Advertising campaigns.",
                  "Advertising packages.",
                  "Advertising placements.",
                  "Advertisement creatives.",
                  "Sponsored business promotions.",
                  "Campaign performance statistics.",
                  "Advertisement interaction tracking.",
                ]}
              />

              <p>
                Available advertising formats, placements, prices and campaign
                options may change as the platform develops.
              </p>

              <p>
                The specific services available to an advertiser will depend
                on the options presented when creating or purchasing a
                campaign.
              </p>
            </Section>

            <Section id="eligibility" title="3. Advertiser Eligibility">
              <p>
                Advertisers must provide accurate information and have the
                authority to advertise the relevant business, products or
                services.
              </p>

              <p>By submitting an advertisement, you confirm that:</p>

              <ol>
                <li>
                  You are authorized to promote the advertised business or
                  offering.
                </li>
                <li>Your advertisement contains truthful information.</li>
                <li>
                  You have permission to use submitted images, logos, videos
                  and other materials.
                </li>
                <li>
                  Your advertised products and services comply with applicable
                  laws.
                </li>
                <li>
                  You will comply with this policy and other applicable
                  platform policies.
                </li>
              </ol>

              <p>
                IFC BIZGROWTH may request additional information where
                necessary.
              </p>
            </Section>

            <Section
              id="content-requirements"
              title="4. Advertising Content Requirements"
            >
              <p>All advertisements must be:</p>

              <BulletList
                items={[
                  "Accurate and truthful.",
                  "Relevant to the advertised business or offering.",
                  "Clear and understandable.",
                  "Lawful.",
                  "Free from fraudulent or deceptive claims.",
                  "Supported by appropriate authorization for submitted materials.",
                ]}
              />

              <p>
                Advertisements must not misrepresent prices, discounts,
                product availability, business identity or service quality.
              </p>

              <p>
                Advertisers are responsible for ensuring that claims made in
                their advertisements can be substantiated.
              </p>
            </Section>

            <Section
              id="prohibited-advertisements"
              title="5. Prohibited Advertisements"
            >
              <h3>5.1 Fraudulent Advertising</h3>
              <p>
                Advertisements must not promote scams, impersonation,
                fraudulent investment opportunities or deceptive financial
                schemes.
              </p>

              <h3>5.2 Misleading Claims</h3>
              <p>
                Advertisements must not contain fabricated testimonials, fake
                discounts, false guarantees or deliberately misleading claims.
              </p>

              <h3>5.3 Illegal Products and Services</h3>
              <p>
                Advertisements must not promote products or services
                prohibited by applicable laws.
              </p>

              <h3>5.4 Intellectual Property Violations</h3>
              <p>
                Advertisers must not use copyrighted images, trademarks, logos
                or other protected materials without appropriate authorization.
              </p>

              <h3>5.5 Malicious Links and Software</h3>
              <p>
                Advertisements must not contain malware, phishing links,
                harmful downloads or other malicious content.
              </p>

              <h3>5.6 Harassment and Discrimination</h3>
              <p>
                Advertisements must not promote threats, harassment, unlawful
                discrimination or harmful targeting of individuals.
              </p>

              <h3>5.7 Manipulation of Advertising Statistics</h3>
              <p>Advertisers must not artificially generate or manipulate:</p>

              <BulletList
                items={[
                  "Impressions.",
                  "Clicks.",
                  "Advertisement interactions.",
                  "Campaign performance statistics.",
                  "Other advertising events.",
                ]}
              />

              <p>
                Automated activity intended to inflate advertising performance
                is prohibited.
              </p>
            </Section>

            <Section id="advertising-creatives" title="6. Advertising Creatives">
              <p>
                Advertisers may submit creative materials for use in campaigns.
              </p>

              <p>
                Creative materials may include images and other supported
                advertising formats.
              </p>

              <p>Advertisers must ensure that:</p>

              <BulletList
                items={[
                  "Creative materials are relevant to the campaign.",
                  "Submitted files meet applicable technical requirements.",
                  "Content is lawful and appropriate.",
                  "Materials do not infringe third-party rights.",
                  "Claims and promotional messages are accurate.",
                ]}
              />

              <p>
                IFC BIZGROWTH may reject or remove creative materials that
                violate this policy.
              </p>
            </Section>

            <Section
              id="campaign-management"
              title="7. Campaign Creation and Management"
            >
              <p>
                Advertising campaigns may involve information such as:
              </p>

              <BulletList
                items={[
                  "Advertised business.",
                  "Selected advertising package.",
                  "Campaign budget.",
                  "Currency.",
                  "Campaign start date.",
                  "Campaign end date.",
                  "Campaign status.",
                  "Associated advertisements and creative materials.",
                ]}
              />

              <p>
                Advertisers are responsible for reviewing campaign information
                before submission.
              </p>

              <p>
                Campaigns may be subject to review and applicable platform
                requirements.
              </p>

              <p>
                Creating a campaign does not guarantee immediate publication
                or approval.
              </p>
            </Section>

            <Section
              id="packages-pricing"
              title="8. Advertising Packages and Pricing"
            >
              <p>
                IFC BIZGROWTH may provide advertising packages with different
                prices, durations and features.
              </p>

              <p>
                The applicable package details and pricing will be presented
                through the platform when available.
              </p>

              <p>Advertisers should review:</p>

              <BulletList
                items={[
                  "Package price.",
                  "Applicable currency.",
                  "Campaign duration.",
                  "Included features.",
                  "Relevant restrictions.",
                  "Payment conditions.",
                ]}
              />

              <p>Prices and package availability may change over time.</p>

              <p>
                Changes will not automatically rewrite the terms of an already
                completed purchase unless permitted by the applicable agreement
                or law.
              </p>
            </Section>

            <Section id="placements" title="9. Advertisement Placements">
              <p>
                Advertisements may appear in designated platform placements.
              </p>

              <p>
                The availability of a placement may depend on the advertising
                format, campaign configuration and platform functionality.
              </p>

              <p>
                IFC BIZGROWTH may adjust placements for operational, technical,
                security or user-experience reasons.
              </p>

              <p>
                Purchasing an advertising package does not guarantee a specific
                position, audience size or number of views unless expressly
                stated in the applicable campaign agreement.
              </p>
            </Section>

            <Section
              id="performance-statistics"
              title="10. Advertising Performance and Statistics"
            >
              <p>
                IFC BIZGROWTH supports advertising performance records and
                interaction tracking.
              </p>

              <p>
                Depending on the available functionality, advertising
                statistics may include:
              </p>

              <BulletList
                items={[
                  "Impressions.",
                  "Clicks.",
                  "Advertisement events.",
                  "Daily performance records.",
                  "Other supported interaction measurements.",
                ]}
              />

              <p>
                These statistics are intended to help assess campaign
                performance.
              </p>

              <p>
                Advertisers acknowledge that statistics may be affected by
                technical limitations, invalid activity, reporting delays or
                measurement differences.
              </p>

              <p>
                Advertising statistics do not guarantee sales, leads,
                conversions or financial returns.
              </p>
            </Section>

            <Section
              id="interaction-tracking"
              title="11. Advertisement Interaction Tracking"
            >
              <p>
                The platform may record advertising events to measure
                advertisement performance.
              </p>

              <p>
                The frontend functionality examined includes an advertising
                event recording process that can send information such as:
              </p>

              <BulletList
                items={[
                  "Advertisement identifier.",
                  "Event type.",
                  "Visitor identifier, where supplied.",
                  "Session identifier, where supplied.",
                  "Advertisement placement.",
                  "Page URL.",
                  "Referrer information.",
                ]}
              />

              <p>
                Such information may be processed for campaign measurement,
                reporting, security and platform improvement.
              </p>

              <p>
                The processing of personal information and related tracking
                technologies is also governed by our{" "}
                <Link href="/privacy">Privacy Policy</Link> and{" "}
                <Link href="/cookies">Cookie Policy</Link>.
              </p>
            </Section>

            <Section
              id="payments-activation"
              title="12. Payments and Campaign Activation"
            >
              <p>
                Advertising campaigns may require payment before activation or
                publication, depending on the applicable campaign workflow.
              </p>

              <p>
                Payment processing may involve third-party payment providers,
                including Paystack.
              </p>

              <p>
                Advertisers must provide accurate payment information and
                comply with applicable payment conditions.
              </p>

              <p>
                Campaign payment, activation, cancellation and refund matters
                are governed by the platform&apos;s{" "}
                <Link href="/payments-refunds-cancellation">
                  Payments, Refunds and Cancellation Policy
                </Link>{" "}
                and the applicable purchase terms.
              </p>
            </Section>

            <Section
              id="campaign-changes"
              title="13. Campaign Changes, Pausing and Rejection"
            >
              <p>
                IFC BIZGROWTH may reject, pause, restrict or remove
                advertisements or campaigns where:
              </p>

              <BulletList
                items={[
                  "Advertising content violates this policy.",
                  "Campaign information is inaccurate.",
                  "Payment or authorization issues arise.",
                  "Advertisements create legal or security concerns.",
                  "Advertisers attempt to manipulate campaign statistics.",
                  "Continued publication could harm users or platform integrity.",
                ]}
              />

              <p>
                Campaign changes may also be necessary because of technical,
                operational or legal requirements.
              </p>
            </Section>

            <Section
              id="advertiser-responsibilities"
              title="14. Advertiser Responsibilities"
            >
              <p>Advertisers remain responsible for:</p>

              <BulletList
                items={[
                  "The accuracy of their advertisements.",
                  "The legality of advertised products and services.",
                  "Required licences and approvals.",
                  "Rights to submitted advertising materials.",
                  "Compliance with applicable advertising laws.",
                  "Customer transactions arising from their advertisements.",
                  "Honouring advertised prices and promotional offers.",
                ]}
              />

              <p>
                IFC BIZGROWTH does not become a party to transactions between
                advertisers and customers merely because an advertisement
                appears on the platform.
              </p>
            </Section>

            <Section
              id="intellectual-property"
              title="15. Intellectual Property"
            >
              <p>
                Advertisers retain ownership of materials they lawfully own,
                subject to the permissions granted for campaign delivery.
              </p>

              <p>
                By submitting advertising materials, advertisers authorize IFC
                Bridge Lab to use, display, store and reproduce those materials
                as reasonably necessary to provide and operate the requested
                advertising services.
              </p>

              <p>
                Advertisers must not submit materials that infringe another
                person&apos;s intellectual property rights.
              </p>

              <p>
                For further information, see our{" "}
                <Link href="/intellectual-property-policy">
                  Intellectual Property Policy
                </Link>.
              </p>
            </Section>

            <Section id="enforcement" title="16. Enforcement">
              <p>
                IFC Bridge Lab may take appropriate action against
                advertisements, campaigns or advertiser accounts that violate
                this policy.
              </p>

              <p>Actions may include:</p>

              <BulletList
                items={[
                  "Rejecting submitted advertisements.",
                  "Removing advertising creatives.",
                  "Pausing campaigns.",
                  "Restricting advertising features.",
                  "Investigating suspected manipulation.",
                  "Suspending access to advertising services.",
                  "Taking other lawful measures where necessary.",
                ]}
              />

              <p>
                The action taken will depend on the circumstances and
                seriousness of the violation.
              </p>
            </Section>

            <Section
              id="related-policies"
              title="17. Relationship With Other Policies"
            >
              <p>This policy should be read alongside:</p>

              <ul>
                <li>
                  <Link href="/privacy">IFC BIZGROWTH Privacy Policy</Link>.
                </li>
                <li>
                  <Link href="/terms">
                    IFC BIZGROWTH Terms and Conditions
                  </Link>.
                </li>
                <li>
                  <Link href="/cookies">IFC BIZGROWTH Cookie Policy</Link>.
                </li>
                <li>
                  <Link href="/acceptable-use">
                    IFC BIZGROWTH Acceptable Use Policy
                  </Link>.
                </li>
                <li>
                  <Link href="/payments-refunds-cancellation">
                    IFC BIZGROWTH Payments, Refunds and Cancellation Policy
                  </Link>.
                </li>
                <li>
                  <Link href="/intellectual-property-policy">
                    IFC BIZGROWTH Intellectual Property Policy
                  </Link>.
                </li>
                <li>
                  <Link href="/business-listing-policy">
                    IFC BIZGROWTH Business Listing Policy
                  </Link>.
                </li>
              </ul>
            </Section>

            <Section id="policy-changes" title="18. Changes to This Policy">
              <p>
                IFC Bridge Lab may update this policy when advertising
                features, campaign requirements or applicable laws change.
              </p>

              <p>
                The latest version will be published on the IFC BIZGROWTH
                website with an updated revision date.
              </p>
            </Section>

            <Section id="contact" title="19. Contact Information">
              <p>
                For advertising-related questions, complaints or concerns,
                contact:
              </p>

              <div className="privacy-contact-card">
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
                    {siteUrl}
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

            <div className="privacy-end">
              <div className="privacy-end-icon">✓</div>

              <h3>End of Advertising Policy</h3>

              <p>
                Thank you for helping maintain a trustworthy advertising
                environment on IFC BIZGROWTH.
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
      }

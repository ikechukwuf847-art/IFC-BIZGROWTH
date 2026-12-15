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
  title: "Payments, Refunds and Cancellation Policy | IFC BIZGROWTH",
  description:
    "Read the IFC BIZGROWTH Payments, Refunds and Cancellation Policy covering paid services, payment processing, refund eligibility, cancellations and transaction disputes.",
  alternates: {
    canonical: `${siteUrl}/payments-refunds-cancellation`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Payments, Refunds and Cancellation Policy | IFC BIZGROWTH",
    description:
      "Understand payment terms, refund procedures, cancellation conditions and transaction responsibilities on IFC BIZGROWTH.",
    url: `${siteUrl}/payments-refunds-cancellation`,
    siteName: "IFC BIZGROWTH",
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Payments, Refunds and Cancellation Policy | IFC BIZGROWTH",
    description:
      "Understand payment terms, refund procedures and cancellation conditions on IFC BIZGROWTH.",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "paid-services", title: "2. Available Paid Services" },
  { id: "pricing-currency", title: "3. Pricing and Currency" },
  { id: "payment-processing", title: "4. Payment Processing" },
  { id: "payment-confirmation", title: "5. Payment Confirmation" },
  { id: "payment-records", title: "6. Payment Records and Invoices" },
  { id: "advertising-payments", title: "7. Advertising Payments" },
  { id: "marketing-payments", title: "8. Marketing Service Payments" },
  { id: "refund-eligibility", title: "9. Refund Eligibility" },
  { id: "non-refundable", title: "10. Non-Refundable Circumstances" },
  { id: "refund-request", title: "11. How to Request a Refund" },
  { id: "refund-processing", title: "12. Refund Review and Processing" },
  { id: "cancellations", title: "13. Cancellations" },
  { id: "incorrect-payments", title: "14. Duplicate and Incorrect Payments" },
  { id: "failed-payments", title: "15. Failed, Pending and Cancelled Transactions" },
  { id: "disputes", title: "16. Payment Disputes and Chargebacks" },
  { id: "security", title: "17. Payment Security" },
  { id: "price-changes", title: "18. Changes to Prices and Payment Conditions" },
  { id: "related-policies", title: "19. Relationship With Other Policies" },
  { id: "applicable-law", title: "20. Applicable Law" },
  { id: "contact", title: "21. Contact Information" },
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

export default function PaymentsRefundsCancellationPolicyPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Payments, Refunds and Cancellation Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            PLATFORM POLICY
          </div>

          <h1>Payments, Refunds and Cancellation Policy</h1>

          <p className="privacy-intro">
            Understand the payment terms, refund procedures, cancellation
            conditions and transaction responsibilities applicable to paid
            services on IFC BIZGROWTH.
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

              <nav aria-label="Payments Policy sections">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="privacy-sidebar-contact">
                <h3>Need help?</h3>
                <p>
                  Contact our team for payment enquiries, refund requests or
                  transaction disputes.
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
                This Payments, Refunds and Cancellation Policy explains the
                payment-related terms applicable to paid products and services
                offered through IFC BIZGROWTH.
              </p>

              <p>
                IFC BIZGROWTH is operated under IFC Bridge Lab.
              </p>

              <p>
                The platform may offer paid services, including advertising
                packages and marketing-related services.
              </p>

              <p>
                This policy explains payment responsibilities, transaction
                records, refunds, cancellations and payment disputes.
              </p>

              <p>
                By purchasing a paid service through IFC BIZGROWTH, you agree
                to this policy, our Terms and Conditions and applicable laws.
              </p>
            </Section>

            <Section id="paid-services" title="2. Available Paid Services">
              <p>
                Depending on the features available, IFC BIZGROWTH may offer
                paid services such as:
              </p>

              <BulletList
                items={[
                  "Advertising campaigns.",
                  "Advertising packages.",
                  "Marketing services.",
                  "Other paid platform services introduced in the future.",
                ]}
              />

              <p>
                The price, currency, description and applicable conditions of
                a service should be reviewed before completing a purchase.
              </p>

              <p>Not all platform features necessarily require payment.</p>
            </Section>

            <Section id="pricing-currency" title="3. Pricing and Currency">
              <p>
                Prices may be displayed in different currencies depending on
                the service, user's location and available pricing
                configuration.
              </p>

              <p>Before making a payment, users should check:</p>

              <BulletList
                items={[
                  "The service being purchased.",
                  "The displayed amount.",
                  "The applicable currency.",
                  "The relevant service description.",
                  "Any applicable campaign or service conditions.",
                ]}
              />

              <p>
                The amount payable is the amount presented at the payment
                stage, subject to any clearly disclosed applicable charges or
                adjustments.
              </p>

              <p>
                Users are responsible for reviewing their payment details
                before confirming a transaction.
              </p>
            </Section>

            <Section id="payment-processing" title="4. Payment Processing">
              <p>
                IFC BIZGROWTH supports payment processing through integrated
                payment services, including Paystack.
              </p>

              <p>
                When a user initiates a payment, the platform may create a
                payment order and maintain related payment records.
              </p>

              <p>Depending on the transaction, these records may include:</p>

              <BulletList
                items={[
                  "Payment order identifiers.",
                  "Transaction references.",
                  "Payment amounts.",
                  "Currency information.",
                  "Payment status.",
                  "Related service or purchase information.",
                  "Payment event records.",
                ]}
              />

              <p>
                Payment confirmation may involve communication between the
                payment provider and the platform.
              </p>

              <p>
                A payment should not be considered successful merely because a
                user has initiated a transaction or received an unverified
                payment message.
              </p>

              <p>
                The final transaction status should be determined using the
                platform's verified payment records and payment-provider
                confirmation.
              </p>
            </Section>

            <Section id="payment-confirmation" title="5. Payment Confirmation">
              <p>
                A transaction may be recorded with a status reflecting its
                processing outcome.
              </p>

              <p>
                Depending on the payment workflow, a transaction may be
                pending, successful, failed or cancelled.
              </p>

              <p>
                Users should avoid making repeated payments for the same
                purchase simply because confirmation is delayed.
              </p>

              <p>
                If money has been deducted but the platform does not reflect a
                successful payment, contact us with the relevant transaction
                reference.
              </p>

              <p>
                We may need to investigate the payment with the payment
                provider before determining the appropriate resolution.
              </p>
            </Section>

            <Section id="payment-records" title="6. Payment Records and Invoices">
              <p>
                IFC BIZGROWTH maintains payment-related records to support
                transaction administration.
              </p>

              <p>
                Where applicable, users may receive or access invoices
                associated with their purchases.
              </p>

              <p>Invoice information may include:</p>

              <BulletList
                items={[
                  "Invoice identification.",
                  "Related purchase information.",
                  "Invoice items.",
                  "Amounts and currency.",
                  "Relevant transaction details.",
                ]}
              />

              <p>
                Users should retain their payment references and invoices for
                future enquiries.
              </p>

              <p>
                An invoice or payment record does not independently guarantee
                that a service has been delivered.
              </p>
            </Section>

            <Section id="advertising-payments" title="7. Advertising Payments">
              <p>
                Advertising services may require payment according to the
                selected advertising package or campaign terms.
              </p>

              <p>Before paying, advertisers should review:</p>

              <BulletList
                items={[
                  "The selected advertising package.",
                  "Campaign budget.",
                  "Applicable currency.",
                  "Campaign duration.",
                  "Available advertising features.",
                  "Other conditions displayed during purchase.",
                ]}
              />

              <p>Payment for advertising does not guarantee:</p>

              <BulletList
                items={[
                  "A specific number of impressions.",
                  "A specific number of clicks.",
                  "A particular advertisement position.",
                  "A particular number of customers.",
                  "Sales, leads or financial returns.",
                ]}
              />

              <p>
                Campaign activation and delivery depend on the applicable
                campaign workflow and platform requirements.
              </p>
            </Section>

            <Section id="marketing-payments" title="8. Marketing Service Payments">
              <p>
                Some marketing services may require payment.
              </p>

              <p>
                The applicable service description, price and deliverables
                should be reviewed before purchase.
              </p>

              <p>
                Submitting a marketing service request does not necessarily
                mean that the request has been accepted or that the service
                has been completed.
              </p>

              <p>
                The applicable service agreement or purchase conditions will
                determine the expected deliverables and any relevant
                cancellation or refund arrangements.
              </p>
            </Section>

            <Section id="refund-eligibility" title="9. Refund Eligibility">
              <p>
                Refund requests will be considered based on the circumstances
                of the transaction, the applicable service conditions and
                relevant consumer protection laws.
              </p>

              <p>
                Circumstances that may justify investigation or a refund
                include:
              </p>

              <ol>
                <li>A verified duplicate payment.</li>
                <li>
                  A payment successfully collected for a purchase that was
                  not validly created.
                </li>
                <li>
                  A payment-processing error resulting in an incorrect charge.
                </li>
                <li>A service that was not delivered as agreed.</li>
                <li>
                  A transaction affected by fraud or unauthorized payment
                  activity.
                </li>
                <li>
                  Other circumstances where a refund is required by applicable
                  law or the relevant purchase agreement.
                </li>
              </ol>

              <p>
                Submitting a refund request does not automatically guarantee
                approval.
              </p>

              <p>
                Each request may require investigation and supporting
                information.
              </p>
            </Section>

            <Section id="non-refundable" title="10. Non-Refundable Circumstances">
              <p>A refund may not be available where:</p>

              <BulletList
                items={[
                  "The purchased service has been properly delivered.",
                  "The advertiser has received the agreed advertising service.",
                  "The requested refund is based only on dissatisfaction with business results that were never guaranteed.",
                  "The user supplied incorrect information that prevented proper service delivery.",
                  "The user changed their mind after a service was properly delivered and no legal refund right applies.",
                ]}
              />

              <p>
                These circumstances do not remove any mandatory refund or
                consumer rights available under applicable law.
              </p>
            </Section>

            <Section id="refund-request" title="11. How to Request a Refund">
              <p>
                Users who believe they qualify for a refund should contact:
              </p>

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

              <p>A refund request should include:</p>

              <BulletList
                items={[
                  "The user's registered email address.",
                  "The transaction reference.",
                  "The payment amount.",
                  "The payment currency.",
                  "The service or purchase involved.",
                  "A clear explanation of the issue.",
                  "Supporting evidence, where available.",
                ]}
              />

              <p>
                We may request additional information where reasonably
                necessary to verify the transaction and investigate the
                request.
              </p>

              <p>
                Users should not send passwords, one-time verification codes
                or complete payment-card credentials.
              </p>
            </Section>

            <Section id="refund-processing" title="12. Refund Review and Processing">
              <p>
                Refund requests will be reviewed based on the available
                transaction information and applicable purchase conditions.
              </p>

              <p>
                Where a refund is approved, the refund process may involve the
                original payment provider.
              </p>

              <p>
                The time required for the funds to appear in a user's account
                may depend on the payment provider, financial institution and
                payment method.
              </p>

              <p>
                We will not promise a specific refund-processing period unless
                that period has been verified and communicated for the
                relevant payment method.
              </p>

              <p>
                Approved refunds will be handled in accordance with applicable
                law and the relevant transaction arrangements.
              </p>
            </Section>

            <Section id="cancellations" title="13. Cancellations">
              <p>
                Users who wish to cancel a purchase or service should contact
                us as soon as possible.
              </p>

              <p>Cancellation eligibility depends on:</p>

              <BulletList
                items={[
                  "The type of service purchased.",
                  "Whether the service has started.",
                  "Whether the service has already been delivered.",
                  "The applicable purchase conditions.",
                  "Any mandatory cancellation rights under applicable law.",
                ]}
              />

              <p>
                For advertising campaigns, cancellation may depend on campaign
                status and whether advertising delivery has already begun.
              </p>

              <p>
                For marketing services, cancellation may depend on the stage
                of service delivery and any work already completed.
              </p>

              <p>
                A cancellation request does not automatically mean that a
                payment will be refunded.
              </p>
            </Section>

            <Section id="incorrect-payments" title="14. Duplicate and Incorrect Payments">
              <p>
                If a user believes they have paid more than once for the same
                purchase or has been charged an incorrect amount, they should
                contact us.
              </p>

              <p>We may review:</p>

              <BulletList
                items={[
                  "Payment order records.",
                  "Payment transaction records.",
                  "Payment-provider references.",
                  "Relevant payment event records.",
                  "Associated invoice information.",
                ]}
              />

              <p>
                Where a duplicate or incorrect charge is confirmed, we will
                determine the appropriate correction or refund in accordance
                with applicable law.
              </p>
            </Section>

            <Section
              id="failed-payments"
              title="15. Failed, Pending and Cancelled Transactions"
            >
              <p>
                A payment that is pending, failed or cancelled should not
                automatically be treated as a completed purchase.
              </p>

              <p>
                Where a payment appears unsuccessful but money has been
                deducted, users should provide the transaction reference so
                that the payment can be investigated.
              </p>

              <p>
                We may need confirmation from the payment provider before
                resolving the issue.
              </p>
            </Section>

            <Section id="disputes" title="16. Payment Disputes and Chargebacks">
              <p>
                Users should contact IFC BIZGROWTH when they identify a payment
                problem.
              </p>

              <p>
                Where appropriate, we may investigate disputed transactions
                using available payment and transaction records.
              </p>

              <p>
                Users retain any rights they have to contact their payment
                provider or financial institution.
              </p>

              <p>
                Suspected fraudulent transactions may be investigated and
                handled in accordance with applicable law.
              </p>
            </Section>

            <Section id="security" title="17. Payment Security">
              <p>
                IFC BIZGROWTH uses integrated payment services to support
                payment processing.
              </p>

              <p>Users should:</p>

              <BulletList
                items={[
                  "Use accurate payment information.",
                  "Keep their payment credentials secure.",
                  "Avoid sharing authentication codes.",
                  "Make payments only through authorized payment channels.",
                  "Report suspected unauthorized transactions promptly.",
                ]}
              />

              <p>
                We will not ask users to disclose their passwords or one-time
                verification codes through informal communication channels.
              </p>
            </Section>

            <Section id="price-changes" title="18. Changes to Prices and Payment Conditions">
              <p>
                IFC Bridge Lab may update service prices, advertising packages
                and payment conditions.
              </p>

              <p>
                Updated prices will apply according to the terms presented
                when a purchase is made.
              </p>

              <p>
                A price change will not automatically alter a previously
                completed purchase unless permitted by the applicable
                agreement or law.
              </p>
            </Section>

            <Section id="related-policies" title="19. Relationship With Other Policies">
              <p>
                This policy should be read together with:
              </p>

              <ul>
                <li>
                  <Link href="/privacy">IFC BIZGROWTH Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms">IFC BIZGROWTH Terms and Conditions</Link>
                </li>
                <li>
                  <Link href="/acceptable-use">
                    IFC BIZGROWTH Acceptable Use Policy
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
              </ul>
            </Section>

            <Section id="applicable-law" title="20. Applicable Law">
              <p>
                This policy shall be interpreted in accordance with applicable
                laws of the Federal Republic of Nigeria, subject to mandatory
                consumer protection and other legal rights applicable to users
                in their jurisdictions.
              </p>

              <p>
                Nothing in this policy is intended to remove rights that
                cannot legally be excluded.
              </p>
            </Section>

            <Section id="contact" title="21. Contact Information">
              <p>
                For payment enquiries, refund requests, cancellation requests
                or transaction disputes, contact:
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

            <div className="privacy-end">
              <div className="privacy-end-icon">✓</div>
              <h3>End of Payments, Refunds and Cancellation Policy</h3>
              <p>
                Thank you for using IFC BIZGROWTH. We are committed to
                maintaining clear and transparent payment processes.
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
  }

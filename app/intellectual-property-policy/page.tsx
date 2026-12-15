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
  title: "Intellectual Property Policy | IFC BIZGROWTH",
  description:
    "Read the IFC BIZGROWTH Intellectual Property Policy covering platform materials, user-submitted content, copyright complaints, trademarks and content removal.",
  alternates: {
    canonical: `${siteUrl}/intellectual-property-policy`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Intellectual Property Policy | IFC BIZGROWTH",
    description:
      "Understand how intellectual property rights are respected and managed across IFC BIZGROWTH.",
    url: `${siteUrl}/intellectual-property-policy`,
    siteName: "IFC BIZGROWTH",
    type: "article",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Intellectual Property Policy | IFC BIZGROWTH",
    description:
      "Understand how intellectual property rights are respected and managed across IFC BIZGROWTH.",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "intellectual-property", title: "2. What Is Intellectual Property?" },
  { id: "platform-ownership", title: "3. Ownership of IFC BIZGROWTH Materials" },
  { id: "user-content", title: "4. Ownership of User-Submitted Content" },
  { id: "licence", title: "5. Licence Granted to IFC BIZGROWTH" },
  { id: "user-responsibilities", title: "6. User Responsibilities" },
  { id: "trademarks", title: "7. Business Names, Logos and Trademarks" },
  { id: "copyright", title: "8. Copyright Infringement" },
  { id: "complaints", title: "9. Intellectual Property Complaints" },
  { id: "review-removal", title: "10. Review and Removal of Reported Content" },
  { id: "repeated-infringement", title: "11. Repeated Infringement" },
  { id: "third-party", title: "12. Third-Party Intellectual Property" },
  { id: "advertising-marketing", title: "13. Advertising and Marketing Materials" },
  { id: "account-deletion", title: "14. Account Deletion and Content Removal" },
  { id: "misuse", title: "15. Misuse of Intellectual Property" },
  { id: "changes", title: "16. Changes to This Policy" },
  { id: "contact", title: "17. Contact Information" },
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

export default function IntellectualPropertyPolicyPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Intellectual Property Policy</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            PLATFORM POLICY
          </div>

          <h1>Intellectual Property Policy</h1>

          <p className="privacy-intro">
            This policy explains how intellectual property rights are
            respected, protected and managed across IFC BIZGROWTH.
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

              <nav aria-label="Intellectual Property Policy sections">
                {sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.title}
                  </a>
                ))}
              </nav>

              <div className="privacy-sidebar-contact">
                <h3>Need help?</h3>
                <p>
                  Contact our team for copyright complaints, trademark
                  concerns or intellectual property enquiries.
                </p>
                <a href={`mailto:${officialEmail}`}>Contact Support</a>
                <a href={`tel:${phoneLink}`}>{officialPhone}</a>
              </div>
            </div>
          </aside>

          <article className="privacy-content">
            <Section id="introduction" title="1. Introduction">
              <p>
                This Intellectual Property Policy explains how intellectual
                property rights are respected, protected and managed on IFC
                BIZGROWTH.
              </p>

              <p>
                IFC BIZGROWTH is operated under IFC Bridge Lab and provides a
                platform where businesses can publish information, display
                products and services, upload media, promote their businesses
                and interact with potential customers.
              </p>

              <p>
                This policy applies to users, business owners, advertisers and
                other individuals or organizations submitting content to the
                platform.
              </p>

              <p>
                By using IFC BIZGROWTH, you agree to comply with this policy,
                our Terms and Conditions and applicable intellectual property
                laws.
              </p>
            </Section>

            <Section
              id="intellectual-property"
              title="2. What Is Intellectual Property?"
            >
              <p>
                Intellectual property refers to legally protected creations,
                materials and identifiers.
              </p>

              <p>It may include:</p>

              <BulletList
                items={[
                  "Copyrighted photographs and images.",
                  "Videos and written content.",
                  "Business logos and branding.",
                  "Trademarks and business names.",
                  "Illustrations and graphic designs.",
                  "Advertising creatives.",
                  "Software and source code.",
                  "Website designs and original platform materials.",
                  "Other legally protected creative or commercial materials.",
                ]}
              />
            </Section>

            <Section
              id="platform-ownership"
              title="3. Ownership of IFC BIZGROWTH Materials"
            >
              <p>
                The IFC BIZGROWTH name, branding, original platform design,
                software, website materials, application materials and other
                protected platform elements may belong to IFC Bridge Lab or
                their respective rights holders.
              </p>

              <p>Users must not:</p>

              <ol>
                <li>
                  Copy or reproduce protected platform materials without
                  authorization.
                </li>
                <li>
                  Modify or distribute platform software without permission.
                </li>
                <li>
                  Use IFC BIZGROWTH branding in a misleading manner.
                </li>
                <li>
                  Claim ownership of platform materials they do not own.
                </li>
                <li>
                  Commercially exploit protected platform materials without
                  authorization.
                </li>
                <li>
                  Attempt to reverse engineer or misuse protected software,
                  except where applicable law permits.
                </li>
              </ol>

              <p>
                Nothing in this policy transfers ownership of IFC Bridge
                Lab&apos;s intellectual property to users.
              </p>
            </Section>

            <Section
              id="user-content"
              title="4. Ownership of User-Submitted Content"
            >
              <p>
                Users generally retain ownership of intellectual property they
                lawfully own and submit to IFC BIZGROWTH.
              </p>

              <p>This may include:</p>

              <BulletList
                items={[
                  "Business descriptions.",
                  "Business photographs.",
                  "Product images.",
                  "Service descriptions.",
                  "Promotional materials.",
                  "Advertising creatives.",
                  "Reviews and other original submissions.",
                  "Files submitted for supported marketing services.",
                ]}
              />

              <p>
                Submitting content does not automatically transfer ownership
                to IFC Bridge Lab.
              </p>

              <p>
                However, submitting content grants the permissions described
                in the next section.
              </p>
            </Section>

            <Section
              id="licence"
              title="5. Licence Granted to IFC BIZGROWTH"
            >
              <p>
                By uploading or submitting content to IFC BIZGROWTH, you
                grant IFC Bridge Lab a non-exclusive, worldwide, royalty-free
                licence to:
              </p>

              <BulletList
                items={[
                  "Store and host the content.",
                  "Display the content through the platform.",
                  "Reproduce the content where necessary.",
                  "Format or resize content for technical compatibility.",
                  "Distribute content through relevant platform features.",
                  "Use the content to provide the service requested.",
                  "Display authorized business and advertising materials.",
                ]}
              />

              <p>
                This licence is limited to purposes reasonably necessary to
                operate, maintain, improve and promote IFC BIZGROWTH and
                deliver the services associated with the submitted content.
              </p>

              <p>
                The licence does not transfer ownership of your content.
              </p>

              <p>
                It continues for as long as reasonably necessary to provide
                the relevant services, subject to applicable law and deletion
                obligations.
              </p>
            </Section>

            <Section
              id="user-responsibilities"
              title="6. User Responsibilities"
            >
              <p>Before uploading content, users must ensure that:</p>

              <ol>
                <li>
                  They own the content or have permission to use it.
                </li>
                <li>
                  The content does not infringe another person&apos;s rights.
                </li>
                <li>
                  Any required licences or permissions have been obtained.
                </li>
                <li>
                  People appearing in submitted photographs or videos have
                  given any legally required permission.
                </li>
                <li>
                  The content does not unlawfully disclose private or
                  confidential information.
                </li>
                <li>
                  The content is not misleading or fraudulent.
                </li>
              </ol>

              <p>Users are responsible for the content they submit.</p>
            </Section>

            <Section
              id="trademarks"
              title="7. Business Names, Logos and Trademarks"
            >
              <p>
                Business owners may display their business names, logos and
                branding through business listings.
              </p>

              <p>
                By submitting these materials, business owners confirm that
                they own them or are authorized to use them.
              </p>

              <p>Users must not:</p>

              <BulletList
                items={[
                  "Register listings using another business's trademark to mislead customers.",
                  "Copy another business's branding to impersonate it.",
                  "Use protected logos without permission.",
                  "Misrepresent an affiliation or partnership.",
                  "Publish another organization's branding in a deceptive manner.",
                ]}
              />

              <p>
                IFC BIZGROWTH may restrict content where credible concerns
                about trademark misuse or impersonation arise.
              </p>
            </Section>

            <Section id="copyright" title="8. Copyright Infringement">
              <p>
                IFC BIZGROWTH respects the rights of copyright owners.
              </p>

              <p>
                Users must not upload, publish or distribute materials that
                infringe another person&apos;s copyright.
              </p>

              <p>This includes unauthorized use of:</p>

              <BulletList
                items={[
                  "Photographs.",
                  "Videos.",
                  "Written materials.",
                  "Illustrations.",
                  "Graphic designs.",
                  "Music and audio.",
                  "Other protected creative works.",
                ]}
              />

              <p>
                If you believe content on IFC BIZGROWTH infringes your
                copyright, you may submit a complaint using the contact
                information below.
              </p>
            </Section>

            <Section
              id="complaints"
              title="9. Intellectual Property Complaints"
            >
              <p>
                A copyright or intellectual property complaint should contain
                sufficient information for us to identify and assess the
                reported material.
              </p>

              <p>Where applicable, include:</p>

              <ol>
                <li>
                  Your full name or the name of the rights holder.
                </li>
                <li>Your contact email address.</li>
                <li>
                  Identification of the copyrighted or protected work.
                </li>
                <li>
                  The location or link to the allegedly infringing material
                  on IFC BIZGROWTH.
                </li>
                <li>
                  An explanation of why you believe the material infringes
                  your rights.
                </li>
                <li>
                  Evidence of ownership or authorization, where available.
                </li>
                <li>
                  A statement confirming that the information provided is
                  accurate.
                </li>
              </ol>

              <div className="privacy-info-box">
                <p>
                  <strong>Send complaints to:</strong>{" "}
                  <a href={`mailto:${officialEmail}`}>{officialEmail}</a>
                </p>
              </div>

              <p>We may request additional information where necessary.</p>

              <p>
                Submitting a complaint does not automatically guarantee
                removal of the reported material.
              </p>
            </Section>

            <Section
              id="review-removal"
              title="10. Review and Removal of Reported Content"
            >
              <p>
                IFC Bridge Lab may review intellectual property complaints and
                take appropriate action.
              </p>

              <p>Depending on the circumstances, this may include:</p>

              <BulletList
                items={[
                  "Requesting additional information.",
                  "Restricting access to reported content.",
                  "Removing content that violates applicable rights or platform policies.",
                  "Contacting the relevant user for clarification.",
                  "Restricting accounts involved in repeated or serious infringement.",
                ]}
              />

              <p>
                Actions will depend on the available evidence, applicable law
                and the circumstances of the complaint.
              </p>
            </Section>

            <Section
              id="repeated-infringement"
              title="11. Repeated Infringement"
            >
              <p>
                Users who repeatedly submit infringing materials may face
                restrictions or termination of access to relevant platform
                features.
              </p>

              <p>
                Serious or repeated violations may result in removal of
                business listings, advertisements or other content.
              </p>
            </Section>

            <Section
              id="third-party"
              title="12. Third-Party Intellectual Property"
            >
              <p>
                IFC BIZGROWTH may display business names, trademarks, logos and
                other materials belonging to independent businesses and
                third parties.
              </p>

              <p>
                The appearance of third-party intellectual property on the
                platform does not mean that IFC Bridge Lab owns or endorses
                that material.
              </p>

              <p>
                Rights in third-party materials remain with their respective
                owners.
              </p>
            </Section>

            <Section
              id="advertising-marketing"
              title="13. Advertising and Marketing Materials"
            >
              <p>
                Advertisers and businesses submitting promotional materials
                must ensure that they have the necessary rights to use those
                materials.
              </p>

              <p>
                This includes photographs, logos, designs, videos, text and
                other creative assets.
              </p>

              <p>
                Advertisers remain responsible for obtaining the permissions
                necessary for their campaigns.
              </p>

              <p>
                The permissions granted to IFC Bridge Lab are limited to
                providing and operating the relevant advertising or marketing
                services.
              </p>
            </Section>

            <Section
              id="account-deletion"
              title="14. Account Deletion and Content Removal"
            >
              <p>
                Users may request account deletion in accordance with the IFC
                BIZGROWTH Privacy Policy and Account Deletion Policy.
              </p>

              <p>Where a user requests deletion of submitted content, the
                request will be handled subject to:</p>

              <BulletList
                items={[
                  "Applicable legal obligations.",
                  "Relevant contractual requirements.",
                  "Legitimate record-retention requirements.",
                  "The rights of other users.",
                  "Technical and operational limitations.",
                ]}
              />

              <p>
                Deleting an account does not necessarily mean that every
                previously shared copy, third-party copy or legally required
                record can be immediately removed.
              </p>
            </Section>

            <Section id="misuse" title="15. Misuse of Intellectual Property">
              <p>
                Users must not falsely claim ownership of another person&apos;s
                work or submit dishonest intellectual property complaints.
              </p>

              <p>
                Knowingly submitting false ownership claims or malicious
                infringement reports may result in appropriate platform
                restrictions and other lawful action.
              </p>
            </Section>

            <Section id="changes" title="16. Changes to This Policy">
              <p>
                IFC Bridge Lab may update this policy when platform features,
                intellectual property practices or applicable laws change.
              </p>

              <p>
                The latest version will be published on the IFC BIZGROWTH
                website with an updated revision date.
              </p>
            </Section>

            <Section id="contact" title="17. Contact Information">
              <p>
                For intellectual property enquiries, copyright complaints or
                trademark concerns, contact:
              </p>

              <div className="privacy-contact-card">
                <h3>IFC Bridge Lab</h3>

                <p>
                  <strong>Platform:</strong> IFC BIZGROWTH
                </p>

                <p>
                  <strong>Website:</strong>{" "}
                  <Link href={siteUrl}>ifcbizgrowth.africa</Link>
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  <a href={`mailto:${officialEmail}`}>{officialEmail}</a>
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  <a href={`tel:${phoneLink}`}>{officialPhone}</a>
                </p>
              </div>
            </Section>

            <div className="privacy-end">
              <div className="privacy-end-icon">✓</div>
              <h3>End of Intellectual Property Policy</h3>
              <p>
                Respecting intellectual property helps maintain a fair and
                trustworthy business platform.
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
  }

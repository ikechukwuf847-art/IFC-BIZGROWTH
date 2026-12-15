import type { ReactNode } from "react";
import Link from "next/link";
import "../privacy/privacy.css";

const CONTACT_EMAIL = "contactus@ifcbizgrowth.africa";
const CONTACT_PHONE = "+234 708 692 2028";
const CONTACT_PHONE_LINK = "+2347086922028";

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Value({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="privacy-page">
      <div className="privacy-container">
        <header className="privacy-header">
          <div className="privacy-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>

          <div className="privacy-label">
            <span className="privacy-label-dot" />
            ABOUT IFC BIZGROWTH
          </div>

          <h1>Connecting African Businesses to Greater Opportunities</h1>

          <p className="privacy-intro">
            IFC BIZGROWTH is an Africa-focused business discovery and growth
            platform designed to make it easier for people to discover
            businesses, explore products and services, and connect with
            businesses across the continent.
          </p>
        </header>

        <div className="privacy-layout">
          <aside className="privacy-sidebar">
            <div className="privacy-sidebar-inner">
              <h3>About Us</h3>

              <nav>
                <a href="#who-we-are">Who We Are</a>
                <a href="#why-we-exist">Why We Exist</a>
                <a href="#what-we-do">What We Do</a>
                <a href="#mission">Our Mission</a>
                <a href="#vision">Our Vision</a>
                <a href="#values">Our Values</a>
                <a href="#commitment">Our Commitment</a>
                <a href="#organisation">The Organisation</a>
                <a href="#join-us">Be Part of the Ecosystem</a>
              </nav>

              <div className="privacy-sidebar-contact">
                <h4>Get in Touch</h4>

                <p>
                  Have a question or want to learn more about IFC BIZGROWTH?
                </p>

                <a href={`mailto:${CONTACT_EMAIL}`}>
                  Email Us
                </a>

                <p>
                  <a href={`tel:${CONTACT_PHONE_LINK}`}>
                    {CONTACT_PHONE}
                  </a>
                </p>
              </div>
            </div>
          </aside>

          <article className="privacy-content">
            <Section title="Who We Are">
              <div id="who-we-are" />

              <p>
                IFC BIZGROWTH is a digital business platform operating under
                IFC Bridge Lab, an organisation focused on building
                technology-driven solutions.
              </p>

              <p>
                We are building an accessible digital environment where
                businesses can establish an online presence, showcase what
                they offer and become easier for potential customers to
                discover.
              </p>

              <p>
                From small and growing enterprises to established businesses,
                our goal is to support a more connected business ecosystem
                across Africa.
              </p>
            </Section>

            <Section title="Why We Exist">
              <div id="why-we-exist" />

              <p>
                Across Africa, many businesses offer valuable products and
                services but face challenges reaching new customers and
                establishing a strong digital presence.
              </p>

              <p>
                At the same time, customers often struggle to discover
                businesses that meet their needs, particularly when searching
                across different locations and categories.
              </p>

              <p>We believe technology can help bridge this gap.</p>

              <p>
                IFC BIZGROWTH was created to address this challenge by bringing
                business discovery, visibility and growth opportunities into
                one digital platform.
              </p>
            </Section>

            <Section title="What We Do">
              <div id="what-we-do" />

              <p>
                Our platform provides digital tools and services designed to
                support business discovery and growth.
              </p>

              <h3>Business Discovery</h3>
              <p>
                We make it easier for customers to explore businesses across
                different categories and locations.
              </p>

              <h3>Business Listings</h3>
              <p>
                Businesses can create dedicated profiles to present their
                identity, descriptions, contact information and offerings.
              </p>

              <h3>Products and Services</h3>
              <p>
                Businesses can showcase their products and services, helping
                potential customers understand what they offer.
              </p>

              <h3>Business Visibility</h3>
              <p>
                We provide opportunities for businesses to improve their
                online visibility and reach audiences through platform
                features.
              </p>

              <h3>Digital Advertising</h3>
              <p>
                Our advertising solutions help businesses promote their
                offerings and increase their visibility within the platform.
              </p>

              <h3>Marketing Services</h3>
              <p>
                We provide access to marketing-related services designed to
                help businesses strengthen their digital presence and
                promotional activities.
              </p>

              <h3>Business Verification</h3>
              <p>
                Our verification process is designed to support business
                identity checks and provide additional information to users
                evaluating listed businesses. Verification should not be
                interpreted as a guarantee of product quality, service
                delivery or business performance.
              </p>
            </Section>

            <Section title="Our Mission">
              <div id="mission" />

              <p>
                To make business discovery and digital growth opportunities
                more accessible to businesses and customers across Africa
                through practical, technology-driven solutions.
              </p>
            </Section>

            <Section title="Our Vision">
              <div id="vision" />

              <p>
                To build a connected African business ecosystem where
                businesses of different sizes can improve their visibility,
                reach wider audiences and access opportunities beyond their
                immediate locations.
              </p>
            </Section>

            <Section title="Our Values">
              <div id="values" />

              <Value title="Accessibility">
                We believe digital opportunities should be accessible to
                businesses regardless of their size or stage of development.
              </Value>

              <Value title="Innovation">
                We embrace technology and continuously explore better ways to
                solve real business challenges.
              </Value>

              <Value title="Transparency">
                We value clear communication, responsible platform operations
                and honest representation.
              </Value>

              <Value title="Trust">
                We aim to create an environment where businesses and customers
                can connect with greater confidence.
              </Value>

              <Value title="Growth">
                We believe businesses should have opportunities to improve,
                expand their reach and develop sustainably.
              </Value>
            </Section>

            <Section title="Our Commitment to African Businesses">
              <div id="commitment" />

              <p>
                Africa has an enormous diversity of businesses, entrepreneurs,
                products and services.
              </p>

              <p>
                We believe these businesses deserve better opportunities to be
                discovered in an increasingly digital world.
              </p>

              <p>
                Our commitment is to keep developing useful digital tools that
                make business information easier to access, connections easier
                to establish and growth opportunities easier to explore.
              </p>

              <p>
                We recognise that building a connected business ecosystem
                takes time, responsibility and continuous improvement. We are
                committed to developing the platform with these principles in
                mind.
              </p>
            </Section>

            <Section title="The Organisation Behind IFC BIZGROWTH">
              <div id="organisation" />

              <p>
                IFC BIZGROWTH operates under IFC Bridge Lab, the organisation
                behind the initiative.
              </p>

              <p>
                Through IFC Bridge Lab, we are working towards developing
                practical digital solutions that address real-world
                challenges and create meaningful opportunities through
                technology.
              </p>
            </Section>

            <Section title="Be Part of a More Connected Business Ecosystem">
              <div id="join-us" />

              <p>
                Whether you are searching for a business, introducing your
                products and services to new customers or exploring
                opportunities to grow your business, IFC BIZGROWTH is being
                built to help make those connections possible.
              </p>

              <div className="privacy-info-box">
                <h3>
                  Discover businesses. Explore opportunities. Grow beyond
                  boundaries.
                </h3>

                <p>
                  Be part of a more connected African business ecosystem.
                </p>
              </div>
            </Section>

            <div className="privacy-contact-card">
              <h3>IFC BIZGROWTH</h3>

              <p>Operated under IFC Bridge Lab.</p>

              <p>
                <strong>Website:</strong>{" "}
                <a
                  href="https://ifcbizgrowth.africa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
                <a href={`tel:${CONTACT_PHONE_LINK}`}>
                  {CONTACT_PHONE}
                </a>
              </p>
            </div>

            <div className="privacy-end">
              <div className="privacy-end-icon">✓</div>

              <h3>Building a More Connected Africa</h3>

              <p>
                Discover businesses. Explore opportunities. Grow beyond
                boundaries.
              </p>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}

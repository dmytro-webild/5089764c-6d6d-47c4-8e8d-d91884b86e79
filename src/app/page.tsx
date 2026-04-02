"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import { MessageCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="solid"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Fulton Construction"
      button={{
        text: "Free Quote",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Custom Decks Built to Elevate Your Outdoor Living"
      description="Premium craftsmanship. Built to last. Designed for you."
      buttons={[
        {
          text: "Get a Free Quote",
          href: "#contact",
        },
        {
          text: "Call Now",
          href: "tel:2485057757",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263534.jpg?_wi=1",
          imageAlt: "Modern wooden deck with premium finishes",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/rustic-deck-with-patio-furniture-vegetation_23-2150698456.jpg?_wi=1",
          imageAlt: "Spacious multi-level deck architecture",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wooden-house-with-timber-structure_23-2151302618.jpg?_wi=1",
          imageAlt: "Custom composite deck outdoor living space",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-sea-fear-bridge-violence-health_1428-703.jpg?_wi=1",
          imageAlt: "Professional full deck renovation project",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/terrace-with-wooden-table-plants_1137-267.jpg?_wi=1",
          imageAlt: "Cedar wood deck design with evening lighting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-blanket-wooden-table_23-2148234221.jpg?_wi=1",
          imageAlt: "Mixed material backyard deck construction",
        },
      ]}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Built on Experience, Rooted in Quality"
      description="Fulton Construction Inc. is a premier, local Michigan business dedicated to bringing your outdoor vision to life. With years of expert experience and a focus on premium, long-lasting craftsmanship, we treat every deck as a personal masterpiece designed specifically for your home."
      metrics={[
        {
          value: "15+",
          title: "Years Experience",
        },
        {
          value: "500+",
          title: "Decks Built",
        },
        {
          value: "100%",
          title: "Client Satisfaction",
        },
        {
          value: "5-Star",
          title: "Service Rating",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/handsome-man-contractor-with-security-helmet-checking-construction-blueprints-while-looking-tablet_662251-387.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "s1",
          title: "Custom Deck Design & Build",
          tags: [
            "New Build",
            "Premium",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/construction-plan-wooden-floor_23-2147785576.jpg",
        },
        {
          id: "s2",
          title: "Deck Repair & Maintenance",
          tags: [
            "Restoration",
            "Maintenance",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/texture-background_1404-69.jpg",
        },
        {
          id: "s3",
          title: "Outdoor Living Spaces",
          tags: [
            "Luxury",
            "Design",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-terrace-resort-filter-restaurant_1203-6276.jpg",
        },
        {
          id: "s4",
          title: "Patio & Hardscape Integration",
          tags: [
            "Hardscaping",
            "Exterior",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/terrace-with-wooden-table-plants_1137-267.jpg?_wi=2",
        },
        {
          id: "s5",
          title: "Custom Deck Lighting & Railings",
          tags: [
            "Finishings",
            "Safety",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-blanket-wooden-table_23-2148234221.jpg?_wi=2",
        },
      ]}
      title="Our Expert Services"
      description="Premium solutions for every stage of your outdoor project."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Modern Backyard Retreat",
          price: "Custom Quote",
          variant: "Premium Wood",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263534.jpg?_wi=2",
        },
        {
          id: "p2",
          name: "Spacious Elevated Patio",
          price: "Custom Quote",
          variant: "Multi-Level",
          imageSrc: "http://img.b2bpic.net/free-photo/rustic-deck-with-patio-furniture-vegetation_23-2150698456.jpg?_wi=2",
        },
        {
          id: "p3",
          name: "Luxury Outdoor Deck",
          price: "Custom Quote",
          variant: "Composite",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wooden-house-with-timber-structure_23-2151302618.jpg?_wi=2",
        },
        {
          id: "p4",
          name: "Transformation Reno",
          price: "Custom Quote",
          variant: "Full Reno",
          imageSrc: "http://img.b2bpic.net/free-photo/man-sea-fear-bridge-violence-health_1428-703.jpg?_wi=2",
        },
        {
          id: "p5",
          name: "Intimate Cedar Space",
          price: "Custom Quote",
          variant: "Cedar",
          imageSrc: "http://img.b2bpic.net/free-photo/terrace-with-wooden-table-plants_1137-267.jpg?_wi=3",
        },
        {
          id: "p6",
          name: "Modern Oasis Project",
          price: "Custom Quote",
          variant: "Mixed Materials",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-blanket-wooden-table_23-2148234221.jpg?_wi=3",
        },
      ]}
      title="Our Craftsmanship"
      description="View some of our recent custom deck projects and transformations."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Do you offer free estimates?",
          content: "Yes, we provide complimentary consultations for all custom deck projects.",
        },
        {
          id: "f2",
          title: "How long does a project take?",
          content: "Timelines vary by scope, but we pride ourselves on efficient, professional service.",
        },
        {
          id: "f3",
          title: "Where do you build?",
          content: "We serve homeowners throughout the local Michigan area, including the White Lake region.",
        },
        {
          id: "f4",
          title: "Are you licensed and insured?",
          content: "Yes, Fulton Construction is fully licensed and insured for all residential deck construction.",
        },
        {
          id: "f5",
          title: "Do you handle permits?",
          content: "We manage the entire permitting process to ensure your project meets local building codes.",
        },
      ]}
      ctaTitle="Ready to Start Your Project?"
      ctaDescription="Contact us today at (248) 505-7757 or fill out the form for a free estimate at 10095 Amy Ct, White Lake, MI 48386."
      ctaButton={{
        text: "Request Free Estimate",
      }}
      ctaIcon={MessageCircle}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Fulton Construction",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Portfolio",
              href: "#gallery",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "(248) 505-7757",
              href: "tel:2485057757",
            },
            {
              label: "White Lake, MI",
              href: "#",
            },
            {
              label: "Email Support",
              href: "mailto:info@fultonconstruction.com",
            },
          ],
        },
      ]}
      logoText="Fulton Construction"
      copyrightText="© 2025 Fulton Construction Inc."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';

export default function AboutUsPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="noise"
        cardStyle="layered-gradient"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingInline
            navItems={[
              {
                name: "Home",                id: "/"
              },
              {
                name: "About Us",                id: "/about"
              },
              {
                name: "Menu",                id: "/menu"
              },
              {
                name: "Gallery",                id: "/gallery"
              },
              {
                name: "Reviews",                id: "/reviews"
              },
              {
                name: "Reservation",                id: "/reservation"
              },
              {
                name: "Contact",                id: "/contact"
              }
            ]}
            logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
            brandName="The Culinary Canvas"
            button={{
              text: "Book Now",              href: "/reservation"
            }}
            animateOnLoad={true}
          />
        </div>

        <div id="about-vittorio" data-section="about-vittorio">
          <MetricSplitMediaAbout
            title="Vittorio's Vision: A Legacy of Flavor"
            description="Born from a deep passion for authentic Italian cuisine, Vittorio's journey from a small Sicilian village to the heart of Greenwich Village is a tale of dedication. He brought with him not just recipes, but the very soul of his family's culinary heritage, striving to share genuine Italian flavors with New York."
            metrics={[
              { value: "25+", title: "Years Experience" },
              { value: "5", title: "Generations of Recipes" },
              { value: "10K+", title: "Happy Diners" }
            ]}
            imageSrc="https://img.b2bpic.net/free-photo/chef-preparing-delicious-food_23-2149021200.jpg"
            imageAlt="Chef Vittorio at work in the kitchen"
            useInvertedBackground={false}
            mediaAnimation="slide-up"
            metricsAnimation="opacity"
          />
        </div>

        <div id="our-philosophy" data-section="our-philosophy">
          <FeatureCardNineteen
            title="Our Philosophy: The Art of Italian Dining"
            description="At The Culinary Canvas, every element of your meal is a testament to our commitment to authenticity, tradition, and the freshest ingredients."
            features={[
              {
                tag: "Tradition",                title: "Family Traditions",                subtitle: "Recipes Passed Down Through Generations",                description: "Our menu is a homage to the time-honored dishes and culinary secrets handed down through Vittorio's family, ensuring every bite tells a story of heritage and love.",                imageSrc: "https://img.b2bpic.net/free-photo/pizza-with-salami-cheese-peppers_140725-7809.jpg",                imageAlt: "Traditional Italian pizza"
              },
              {
                tag: "Quality",                title: "Authentic Ingredients",                subtitle: "Sourced with Care from Italy and Local Farms",                description: "We believe the soul of great food lies in its ingredients. We meticulously select the finest olive oils, artisanal cheeses, and fresh produce, often importing directly from Italy or partnering with local purveyors.",                imageSrc: "https://img.b2bpic.net/free-photo/italian-food_140725-1163.jpg",                imageAlt: "Fresh Italian ingredients like tomatoes, basil, and pasta"
              },
              {
                tag: "Experience",                title: "Garden Dining Concept",                subtitle: "Dine Al Fresco in Our Urban Oasis",                description: "Experience the charm of our outdoor garden dining area, a tranquil escape where fresh air enhances the flavors of our dishes, offering a unique al fresco experience in the heart of the city.",                imageSrc: "https://img.b2bpic.net/free-photo/restaurant-terrace_1112-2384.jpg",                imageAlt: "Outdoor garden dining area"
              }
            ]}
            textboxLayout="default"
            useInvertedBackground={true}
          />
        </div>

        <div id="restaurant-history" data-section="restaurant-history">
          <MetricSplitMediaAbout
            title="Our Journey in Greenwich Village"
            description="Since opening our doors, The Culinary Canvas has become a beloved fixture in Greenwich Village. We've watched families grow, celebrated countless milestones, and established ourselves as a destination for authentic Italian dining, consistently evolving while staying true to our roots."
            metrics={[
              { value: "2008", title: "Established" },
              { value: "Greenwich Village", title: "Location" },
              { value: "4.9", title: "Average Rating" }
            ]}
            imageSrc="https://img.b2bpic.net/free-photo/narrow-street-greenwich-village-new-york_141793-10870.jpg"
            imageAlt="Charming street in Greenwich Village, New York"
            useInvertedBackground={false}
            mediaPosition="right"
            mediaAnimation="slide-up"
            metricsAnimation="opacity"
          />
        </div>

        <div id="reservation-cta" data-section="reservation-cta">
          <ContactCTA
            useInvertedBackground={false}
            background={{
              variant: "radial-gradient"
            }}
            tag="Reserve Your Spot"
            title="Book Your Table Today"
            description="Secure your unforgettable dining experience at The Culinary Canvas. Join us for a culinary journey unlike any other."
            buttons={[
              {
                text: "Make a Reservation",                href: "/reservation"
              }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
            logoAlt="The Culinary Canvas Logo"
            logoText="The Culinary Canvas"
            leftLink={{
              text: "Privacy Policy",              href: "/privacy"
            }}
            rightLink={{
              text: "Terms of Service",              href: "/terms"
            }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
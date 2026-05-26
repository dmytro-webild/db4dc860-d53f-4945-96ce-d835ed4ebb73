"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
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
          name: "Home",
          id: "/",
        },
        {
          name: "About Us",
          id: "/about",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "Gallery",
          id: "/gallery",
        },
        {
          name: "Reviews",
          id: "/reviews",
        },
        {
          name: "Reservation",
          id: "/reservation",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
      brandName="The Culinary Canvas"
      button={{
        text: "Book Now",
        href: "/reservation",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="reservation-intro" data-section="reservation-intro">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Experience Unforgettable Dining"
      description={[
        "Making a reservation at The Culinary Canvas is the first step towards an extraordinary culinary journey. We look forward to welcoming you and providing an unparalleled dining experience.",
        "Our team is dedicated to accommodating your preferences and ensuring your visit is perfect, whether it's an intimate dinner, a celebratory event, or a casual get-together.",
      ]}
    />
  </div>

  <div id="reservation-form" data-section="reservation-form">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Secure Your Table"
      title="Make Your Reservation"
      description="Please fill out the form below to request a table. Our team will confirm your booking shortly. For parties larger than 6, please call us directly."
      buttons={[
        {
          text: "Submit Reservation",
          onClick: "() => console.log('Reservation Submitted')",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
      logoAlt="The Culinary Canvas Logo"
      logoText="The Culinary Canvas"
      leftLink={{
        text: "Privacy Policy",
        href: "/privacy",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "/terms",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

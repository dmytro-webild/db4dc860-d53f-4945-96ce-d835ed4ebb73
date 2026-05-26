"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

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

  <div id="contact-info" data-section="contact-info">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Visit or Contact Us"
      description="We'd love to hear from you or welcome you to The Culinary Canvas. Find us at the heart of New York City or reach out via phone or email."
      buttons={[
        {
          text: "Call Us: +1 (212) 555-1234",
          href: "tel:+12125551234",
        },
        {
          text: "Email Us: info@culinarycanvas.com",
          href: "mailto:info@culinarycanvas.com",
        },
      ]}
    />
  </div>

  <div id="faq-section" data-section="faq-section">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What are your opening hours?",
          content: "We are open Monday to Thursday from 5:00 PM - 10:00 PM, Friday to Saturday from 5:00 PM - 11:00 PM, and Sunday from 4:00 PM - 9:00 PM.",
        },
        {
          id: "2",
          title: "Do you accommodate dietary restrictions?",
          content: "Yes, our culinary team is happy to accommodate most dietary restrictions and allergies. Please inform us when making your reservation.",
        },
        {
          id: "3",
          title: "Is there a dress code?",
          content: "We recommend smart casual attire to enhance the fine dining experience for all our guests. Jackets are preferred but not required.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about dining at The Culinary Canvas, from reservations to dietary needs."
      tag="Got Questions?"
      faqsAnimation="slide-up"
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

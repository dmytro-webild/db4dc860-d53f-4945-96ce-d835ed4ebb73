'use client';

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactForm from '@/components/form/ContactForm';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';

export default function ReservationPage() {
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
              { name: "Home", id: "/" },
              { name: "About Us", id: "/about" },
              { name: "Menu", id: "/menu" },
              { name: "Gallery", id: "/gallery" },
              { name: "Reviews", id: "/reviews" },
              { name: "Reservation", id: "/reservation" },
              { name: "Contact", id: "/contact" }
            ]}
            logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
            brandName="The Culinary Canvas"
            button={{
              text: "Book Now",              href: "/reservation"
            }}
            animateOnLoad={true}
          />
        </div>

        <div id="reservation-form" data-section="reservation-form">
          <ContactForm
            title="Make Your Reservation"
            description="Please provide your details, preferred date, time, guest count, and any special occasion requests (like anniversary or birthday) below. We look forward to welcoming you!"
            tag="Online Booking"
            useInvertedBackground={false}
            inputPlaceholder="Your Name, Email, Phone, Date (MM/DD/YYYY), Time (HH:MM AM/PM), Guest Count, Special Occasion (e.g., Anniversary, Birthday)"
            buttonText="Confirm Reservation"
            centered={true}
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

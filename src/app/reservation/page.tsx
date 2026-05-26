"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";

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
          <ContactSplit
            tag="Book Your Experience"
            title="Make a Reservation"
            description="To secure your table at The Culinary Canvas, please provide your details and reservation preferences below. Our team will contact you shortly to confirm your booking."
            imageSrc="http://img.b2bpic.net/free-photo/arrangement-elegant-plates-forks-knives-napkins_140725-8290.jpg"
            imageAlt="Elegant table setting in a restaurant"
            mediaPosition="right"
            background={{ variant: "radial-gradient" }}
            inputPlaceholder="Your Name, Email, Desired Date (e.g., MM/DD/YYYY), Time (e.g., HH:MM PM), Number of Guests, Special Occasion (e.g., Anniversary, Birthday)"
            buttonText="Submit Reservation Request"
            termsText="By submitting this form, you agree to our reservation policy. We will contact you within 24 hours to confirm your booking."
            onSubmit={(input) => {
              console.log('Reservation request submitted:', input);
              alert('Thank you for your reservation request! We will contact you shortly to confirm.');
            }}
            useInvertedBackground={false}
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

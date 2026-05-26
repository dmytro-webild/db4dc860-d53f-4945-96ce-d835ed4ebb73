"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

export default function ContactPage() {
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

        <div id="contact-section" data-section="contact-section">
          <ContactSplit
            tag="Get in Touch"
            title="Visit The Culinary Canvas"
            description="Find us at 129 MacDougal St, New York. We look forward to welcoming you!\n\nOpening Hours:\nMon-Fri: 11:00 AM - 10:00 PM\nSat-Sun: 12:00 PM - 11:00 PM\n\nTelephone: +1 (555) 123-4567\n\nFor social media updates and more, follow us on Instagram, Facebook, and Twitter!"
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EFieG8AnxoSAURNj1ExCHsQX5k/uploaded-1779783599807-s1pth65t.png"
            imageAlt="Map to The Culinary Canvas restaurant"
            mediaPosition="left"
            inputPlaceholder="Enter your email for reservation inquiries"
            buttonText="Send Inquiry"
            useInvertedBackground={false}
            background={{ variant: "plain" }}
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

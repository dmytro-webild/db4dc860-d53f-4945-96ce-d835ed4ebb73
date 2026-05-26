"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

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
            button={{ text: "Book Now", href: "/reservation" }}
            animateOnLoad={true}
          />
        </div>

        <div id="contact-info" data-section="contact-info">
          <ContactSplit
            tag="Get in Touch"
            title="We'd Love to Hear From You"
            description={
              <>
                <p className="mb-4">
                  Visit us at our exquisite location or reach out with any inquiries.
                  Our team is ready to assist you.
                </p>
                <div className="space-y-2 mb-6">
                  <p className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary-cta" /> 129 MacDougal St, New York, NY 10012</p>
                  <p className="flex items-center gap-2"><Phone className="h-5 w-5 text-primary-cta" /> (212) 555-1234</p>
                  <p className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary-cta" /> Mon-Fri: 5 PM - 10 PM, Sat-Sun: 12 PM - 11 PM</p>
                  <p className="flex items-center gap-2"><Mail className="h-5 w-5 text-primary-cta" /> info@culinarycanvas.com</p>
                </div>
                <p className="mb-4">
                  For reservation enquiries, please use the form below, or contact us directly.
                  Follow us on social media for updates and special offers:
                </p>
                <div className="flex gap-4">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram className="h-6 w-6 text-foreground hover:text-primary-cta transition-colors" /></a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook className="h-6 w-6 text-foreground hover:text-primary-cta transition-colors" /></a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><Twitter className="h-6 w-6 text-foreground hover:text-primary-cta transition-colors" /></a>
                </div>
              </>
            }
            background={{ variant: "plain" }}
            useInvertedBackground={false}
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/map_placeholder.jpg?id=n23t0r" 
            imageAlt="Location map of The Culinary Canvas"
            mediaPosition="right"
            inputPlaceholder="Your email for reservation updates"
            buttonText="Send Enquiry"
            onSubmit={(email) => console.log('Reservation enquiry from:', email)}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
            logoAlt="The Culinary Canvas Logo"
            logoText="The Culinary Canvas"
            leftLink={{ text: "Privacy Policy", href: "/privacy" }}
            rightLink={{ text: "Terms of Service", href: "/terms" }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

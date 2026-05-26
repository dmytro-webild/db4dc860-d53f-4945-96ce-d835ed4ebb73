"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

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

  <div id="customer-testimonials" data-section="customer-testimonials">
      <TestimonialCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sophia Clarke",
          role: "Food Blogger",
          company: "TasteBud Travels",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5055.jpg",
        },
        {
          id: "2",
          name: "Ethan Foster",
          role: "Local Entrepreneur",
          company: "City Innovations",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-lovely-couple_23-2148060503.jpg",
        },
        {
          id: "3",
          name: "Olivia Hayes",
          role: "Art Connoisseur",
          company: "Gallery Collective",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-cheerful-woman-red-dress-joyfully-looking-camera-while-holding-colorful-shopping-bags-hand-with-big-door-background_574295-5400.jpg",
        },
        {
          id: "4",
          name: "Liam Bennett",
          role: "Culinary Critic",
          company: "Gourmet Magazine",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-chef-presenting-delicious-dishes-kitchen_23-2147863796.jpg",
        },
        {
          id: "5",
          name: "Ava Henderson",
          role: "Event Planner",
          company: "Luxury Events Co.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-her-boyfriend-holding-hands-while-toasting-with-champagne-while-having-dinner-dining-table_637285-3596.jpg",
        },
      ]}
      title="What Our Guests Say"
      description="Hear from our valued patrons who have experienced the unique culinary journey at The Culinary Canvas. Their satisfaction is our greatest reward."
      tag="Guest Feedback"
    />
  </div>

  <div id="rating-statistics" data-section="rating-statistics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Commitment to Excellence"
      tag="By the Numbers"
      metrics={[
        {
          id: "1",
          value: "4.9/5",
          description: "Average Rating from over 1,000 reviews",
        },
        {
          id: "2",
          value: "98%",
          description: "Customer Satisfaction Rate on Food Quality",
        },
        {
          id: "3",
          value: "500+",
          description: "Happy Diners Every Week",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="social-proof-recognition" data-section="social-proof-recognition">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Gourmet Guide Awards",
        "NYC Foodie's Choice",
        "Michelin Guide Recommended",
        "Zagat Rated",
        "OpenTable Diners' Choice",
        "Eater NY Picks",
        "Timeout New York",
      ]}
      title="Recognized by Patrons & Critics"
      description="We are proud to be consistently recognized for our culinary excellence and exceptional dining experience by leading guides and our cherished guests."
      tag="Our Accolades"
      speed={40}
      showCard={false}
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

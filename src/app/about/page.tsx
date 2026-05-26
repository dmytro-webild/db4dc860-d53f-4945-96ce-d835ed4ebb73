"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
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

  <div id="about-us-story" data-section="about-us-story">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Our Story: Where Passion Meets Plate"
      description={[
        "The Culinary Canvas was born from a deep-rooted passion for fine dining and a desire to transform meals into an art form. Established in 2023, our founders envisioned a space where innovation in cuisine could flourish alongside a commitment to timeless hospitality.",
        "We believe that dining should be an immersive experience, a journey that engages all the senses. From the meticulous sourcing of seasonal ingredients to the artistic presentation of each dish, our philosophy is centered on creating moments of pure culinary delight. We constantly strive to push the boundaries of flavor and technique, ensuring every visit is an unforgettable adventure for our guests.",
      ]}
      buttons={[
        {
          text: "Our Mission",
          href: "/about#mission",
        },
      ]}
    />
  </div>

  <div id="about-us-team" data-section="about-us-team">
      <TeamCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      groups={[
        {
          id: "culinary-team",
          groupTitle: "Culinary Maestros",
          members: [
            {
              id: "chef-emily",
              title: "Emily Rodriguez",
              subtitle: "Head Chef",
              detail: "A visionary in modern cuisine, Chef Emily combines classical techniques with innovative flair, drawing inspiration from global flavors to create truly unique dishes.",
              imageSrc: "http://img.b2bpic.net/free-photo/female-chef-white-uniform-standing-with-crossed-arms-looking-confident_176474-11696.jpg",
              imageAlt: "Portrait of Head Chef Emily Rodriguez",
            },
            {
              id: "sommelier-david",
              title: "David Lee",
              subtitle: "Head Sommelier",
              detail: "With an encyclopedic knowledge of wines, David curates our award-winning wine list and guides guests to the perfect pairing for their meal.",
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-proposing_23-2148060587.jpg",
              imageAlt: "Portrait of Head Sommelier David Lee",
            },
            {
              id: "manager-sarah",
              title: "Sarah Miller",
              subtitle: "Restaurant Manager",
              detail: "Sarah ensures every aspect of your dining experience is seamless and exceptional, overseeing our dedicated team with grace and precision.",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-server-posing-with-confidence-with-arms-crossed_482257-122122.jpg",
              imageAlt: "Portrait of Restaurant Manager Sarah Miller",
            },
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn",
          imageAlt: "female head chef portrait professional",
        },
      ]}
      title="Meet Our Dedicated Team"
      description="Behind every exquisite dish and seamless service is a team of passionate professionals committed to creating an unforgettable experience for you."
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

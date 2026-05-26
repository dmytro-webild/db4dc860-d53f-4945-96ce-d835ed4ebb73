"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import MediaAbout from '@/components/sections/about/MediaAbout';

export default function AboutPage() {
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

        <div id="vittorio-antonini-story" data-section="vittorio-antonini-story">
          <MediaAbout
            title="The Legacy of Vittorio Antonini"
            description="Discover the inspiring journey of Vittorio Antonini, a visionary chef whose passion for authentic Italian cuisine laid the foundation for The Culinary Canvas. His dedication to culinary artistry and creating unforgettable dining experiences continues to guide our philosophy."
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EFieG8AnxoSAURNj1ExCHsQX5k/uploaded-1779783599807-s1pth65t.png"
            imageAlt="Vittorio Antonini, the founder chef"
            useInvertedBackground={false}
            ariaLabel="Vittorio Antonini's story section"
          />
        </div>

        <div id="italian-traditions" data-section="italian-traditions">
          <MediaAbout
            title="Rooted in Italian Family Traditions"
            description="Our kitchen is a tribute to generations of Italian family cooking. From cherished recipes passed down through Vittorio's family to the warmth of shared meals, we bring the heart and soul of Italian tradition to every dish we create."
            imageSrc="http://img.b2bpic.net/free-photo/side-view-pizza-dough-tomato-sauce-cheese_23-2148784379.jpg"
            imageAlt="Traditional Italian cooking"
            useInvertedBackground={true}
            mediaPosition="right"
            ariaLabel="Italian traditions section"
          />
        </div>

        <div id="authentic-ingredients" data-section="authentic-ingredients">
          <MediaAbout
            title="Our Philosophy: Authenticity in Every Ingredient"
            description="We believe exceptional food begins with exceptional ingredients. Our commitment to sourcing the finest, most authentic produce, meats, and cheeses ensures a true taste of Italy in every bite, honoring the purity of natural flavors."
            imageSrc="http://img.b2bpic.net/free-photo/fresh-colorful-various-vegetables-wooden-background_140725-7287.jpg"
            imageAlt="Fresh, authentic ingredients"
            useInvertedBackground={false}
            ariaLabel="Authentic ingredients philosophy section"
          />
        </div>

        <div id="garden-dining" data-section="garden-dining">
          <MediaAbout
            title="An Enchanting Garden Dining Concept"
            description="Experience dining amidst nature in our beautiful garden space. Designed as a serene escape from the city, our garden offers a unique ambiance where exquisite cuisine meets the tranquility of lush greenery, perfect for any occasion."
            imageSrc="http://img.b2bpic.net/free-photo/garden-party-with-pizza-outdoor-restaurant_1262-12000.jpg"
            imageAlt="Outdoor garden dining area"
            useInvertedBackground={true}
            mediaPosition="right"
            ariaLabel="Garden dining concept section"
          />
        </div>

        <div id="greenwich-village-history" data-section="greenwich-village-history">
          <MediaAbout
            title="A Culinary Landmark in Greenwich Village"
            description="Nestled in the historic heart of Greenwich Village, The Culinary Canvas is more than a restaurant; it's a part of the neighborhood's rich tapestry. We draw inspiration from the vibrant history and artistic spirit of our surroundings, creating a dining experience that is uniquely New York."
            imageSrc="http://img.b2bpic.net/free-photo/new-york-skyline-buildings-architecture_1203-5182.jpg"
            imageAlt="Greenwich Village street scene"
            useInvertedBackground={false}
            ariaLabel="Greenwich Village history section"
          />
        </div>

        <div id="handmade-cooking" data-section="handmade-cooking">
          <MediaAbout
            title="The Art of Handmade Italian Cooking"
            description="Our commitment to handmade Italian cooking is at the core of who we are. From fresh pasta made daily to slow-simmered sauces and meticulously prepared entrees, every dish reflects our dedication to traditional techniques and the artistry of the culinary craft."
            imageSrc="http://img.b2bpic.net/free-photo/close-up-chef-working-with-dough_23-2148784405.jpg"
            imageAlt="Chef making handmade pasta"
            useInvertedBackground={true}
            mediaPosition="right"
            ariaLabel="Handmade cooking commitment section"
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

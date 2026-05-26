"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';

export default function GalleryPage() {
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

        <div id="gallery-content" data-section="gallery-content">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            title="Our Visual Journey"
            description="Explore the enchanting world of The Culinary Canvas through our diverse gallery, featuring our beautiful spaces, exquisite dishes, and memorable moments."
            tag="Gallery"
            products={[
              {
                id: "garden-dining",                name: "Romantic Garden Dining",                price: "",                variant: "Ambiance",                imageSrc: "http://img.b2bpic.net/free-photo/table-set-up-restaurant-garden-sunny-day_181624-46939.jpg",                imageAlt: "A beautifully set table in a lush garden dining area"
              },
              {
                id: "interior-space",                name: "Elegant Interior Space",                price: "",                variant: "Ambiance",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EFieG8AnxoSAURNj1ExCHsQX5k/uploaded-1779783599807-s1pth65t.png",                imageAlt: "Sophisticated and warmly lit interior dining area"
              },
              {
                id: "exterior-space",                name: "Charming Exterior View",                price: "",                variant: "Ambiance",                imageSrc: "http://img.b2bpic.net/free-photo/illuminated-cozy-cafe-evening_23-2147775586.jpg",                imageAlt: "Cozy exterior view of the restaurant at dusk"
              },
              {
                id: "signature-dish-scallops",                name: "Pan-Seared Scallops",                price: "$32",                variant: "Signature Dish",                imageSrc: "http://img.b2bpic.net/free-photo/front-view-fried-meat-asparagus-with-mashed-potatoes-herbs-plate_141793-6093.jpg",                imageAlt: "Exquisitely plated pan-seared scallops"
              },
              {
                id: "handmade-pasta",                name: "Artisan Pasta Preparation",                price: "",                variant: "Culinary Craft",                imageSrc: "http://img.b2bpic.net/free-photo/woman-kneads-dough-make-pizza-wooden-cooking-concept_1150-4704.jpg",                imageAlt: "Chef's hands kneading fresh pasta dough"
              },
              {
                id: "live-jazz",                name: "Live Jazz Performance",                price: "",                variant: "Entertainment",                imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-musician-playing-saxophone-restaurant_23-2149547539.jpg",                imageAlt: "Saxophonist playing live jazz in a sophisticated setting"
              },
              {
                id: "wine-collection",                name: "Curated Wine Collection",                price: "",                variant: "Beverages",                imageSrc: "http://img.b2bpic.net/free-photo/chalkboard-near-bottle-wineglass_23-2147764855.jpg",                imageAlt: "Display of fine wine bottles in our cellar"
              },
              {
                id: "cocktail-art",                name: "Signature Cocktails",                price: "",                variant: "Beverages",                imageSrc: "http://img.b2bpic.net/free-photo/refreshing-cocktail-decorated-with-dry-flowers_140725-8004.jpg",                imageAlt: "Artfully crafted cocktail with botanical garnish"
              },
              {
                id: "customer-experience",                name: "Delightful Dining Moments",                price: "",                variant: "Experiences",                imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-couple-eating-pizza-talking-restaurant-indoors_23-2148714041.jpg",                imageAlt: "Customers enjoying a pleasant dining experience"
              }
            ]}
            buttons={[]} 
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
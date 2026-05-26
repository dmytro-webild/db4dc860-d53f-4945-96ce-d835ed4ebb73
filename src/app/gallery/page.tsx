"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';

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

  <div id="photo-gallery-food" data-section="photo-gallery-food">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "gallery-food-item-1",
          name: "Exquisite Appetizer Platter",
          price: "",
          variant: "Food",
          imageSrc: "http://img.b2bpic.net/free-photo/cheese-plate-top-view-with-nuts-dry-fruits_114579-2041.jpg",
          imageAlt: "Gourmet charcuterie board",
        },
        {
          id: "gallery-food-item-2",
          name: "Signature Cocktail",
          price: "",
          variant: "Drinks",
          imageSrc: "http://img.b2bpic.net/free-photo/daiquiri-cocktails-with-lime-slices-arrangement_23-2149486836.jpg",
          imageAlt: "A perfectly crafted signature cocktail",
        },
        {
          id: "gallery-food-item-3",
          name: "Artisan Bread Basket",
          price: "",
          variant: "Food",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-view-fresh-chopped-vegetables-olives-kumquats-brown-plate-green-black-mixed-colors-background_179666-17152.jpg",
          imageAlt: "Freshly baked artisan bread basket",
        },
        {
          id: "gallery-food-item-4",
          name: "Grilled Octopus",
          price: "",
          variant: "Food",
          imageSrc: "http://img.b2bpic.net/free-photo/tuna-steak_1203-3397.jpg",
          imageAlt: "Grilled octopus with Mediterranean spices",
        },
        {
          id: "gallery-food-item-5",
          name: "Decadent Dessert Trio",
          price: "",
          variant: "Food",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-cake-concept_23-2148769265.jpg",
          imageAlt: "Trio of decadent desserts",
        },
        {
          id: "gallery-food-item-6",
          name: "Seared Tuna Tataki",
          price: "",
          variant: "Food",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-chicken-breast-with-rice_140725-344.jpg",
          imageAlt: "Seared tuna tataki with sesame crust",
        },
      ]}
      title="Our Culinary Creations"
      description="A visual feast of our most beloved dishes and artful presentations, capturing the essence of The Culinary Canvas."
      tag="Food Photography"
    />
  </div>

  <div id="photo-gallery-ambiance" data-section="photo-gallery-ambiance">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "gallery-ambiance-item-1",
          name: "Main Dining Hall",
          price: "",
          variant: "Ambiance",
          imageSrc: "http://img.b2bpic.net/free-photo/grey-painted-fancy-restaurant-with-empty-dinner-table_140725-8729.jpg",
          imageAlt: "Main dining hall with elegant decor",
        },
        {
          id: "gallery-ambiance-item-2",
          name: "Chef's Kitchen View",
          price: "",
          variant: "Interior",
          imageSrc: "http://img.b2bpic.net/free-photo/chef-working-together-professional-kitchen_23-2149727958.jpg",
          imageAlt: "View of the open kitchen with chefs",
        },
        {
          id: "gallery-ambiance-item-3",
          name: "Private Dining Suite",
          price: "",
          variant: "Interior",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-chicken-with-mushrooms-tomato_140725-3752.jpg",
          imageAlt: "Luxurious private dining suite",
        },
        {
          id: "gallery-ambiance-item-4",
          name: "Outdoor Terrace Seating",
          price: "",
          variant: "Exterior",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-friends-having-fun-together-picnic_23-2149263716.jpg",
          imageAlt: "Charming outdoor terrace seating area",
        },
        {
          id: "gallery-ambiance-item-5",
          name: "Wine Cellar Showcase",
          price: "",
          variant: "Interior",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-female-waiter_23-2148453385.jpg",
          imageAlt: "Wine cellar display with premium bottles",
        },
        {
          id: "gallery-ambiance-item-6",
          name: "Grand Entrance",
          price: "",
          variant: "Exterior",
          imageSrc: "http://img.b2bpic.net/free-photo/grayscale-shot-male-riding-bicycle-sidewalk-building-with-many-windows_181624-57921.jpg",
          imageAlt: "Grand entrance of The Culinary Canvas",
        },
      ]}
      title="Our Inviting Spaces"
      description="Explore the elegant interiors and captivating ambiance of The Culinary Canvas, designed to create a perfect setting for your dining pleasure."
      tag="Restaurant Ambiance"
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

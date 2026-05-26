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

  <div id="full-menu" data-section="full-menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "appetizer-1",
          name: "Caprese Skewers",
          price: "$18",
          variant: "Appetizers",
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-close-up-shot-plate-with-caprese-salad-served-restaurant_176420-15949.jpg",
          imageAlt: "Caprese skewers with balsamic glaze",
        },
        {
          id: "appetizer-2",
          name: "Crispy Calamari",
          price: "$22",
          variant: "Appetizers",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-ring-fries-with-mustard-salt_23-2148701447.jpg",
          imageAlt: "Crispy fried calamari with aioli",
        },
        {
          id: "main-1",
          name: "Roasted Duck Breast",
          price: "$48",
          variant: "Main Courses",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-lamb-ribs-dish-copy-space_23-2148516962.jpg",
          imageAlt: "Roasted duck breast with cherry reduction",
        },
        {
          id: "main-2",
          name: "Wild Mushroom Risotto",
          price: "$38",
          variant: "Main Courses",
          imageSrc: "http://img.b2bpic.net/free-photo/green-vegetable-salad-with-chopped-carrot-tomatoes_114579-3505.jpg",
          imageAlt: "Creamy wild mushroom risotto",
        },
        {
          id: "dessert-1",
          name: "Classic Tiramisu",
          price: "$16",
          variant: "Desserts",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-chef-holding-plate-with-cake_23-2148510824.jpg",
          imageAlt: "Traditional Italian tiramisu",
        },
        {
          id: "dessert-2",
          name: "Crème Brûlée",
          price: "$15",
          variant: "Desserts",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-syutlach-with-spoon-foil-container_176474-3473.jpg",
          imageAlt: "Classic vanilla crème brûlée",
        },
        {
          id: "beverage-1",
          name: "Espresso",
          price: "$6",
          variant: "Beverages",
          imageSrc: "http://img.b2bpic.net/free-photo/beverage-topped-with-fried-orange-slice_141793-1125.jpg",
          imageAlt: "Freshly brewed espresso",
        },
        {
          id: "beverage-2",
          name: "Cabernet Sauvignon",
          price: "$25",
          variant: "Beverages",
          imageSrc: "http://img.b2bpic.net/free-photo/virtual-love-handsome-cute-guy-suit-with-wine-distance-phone-date-waving-hands_140725-162586.jpg",
          imageAlt: "Glass of Cabernet Sauvignon red wine",
        },
      ]}
      title="Our Culinary Masterpieces"
      description="Explore our full menu, a curated selection of dishes that blend classic techniques with contemporary creativity, using only the freshest ingredients."
      tag="Seasonal Menu"
    />
  </div>

  <div id="menu-recommendations" data-section="menu-recommendations">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "rec-1",
          name: "Seafood Linguine",
          price: "$42",
          variant: "Chef Recommended",
          imageSrc: "http://img.b2bpic.net/free-photo/high-protein-pasta-meal-close-up-detail_23-2149098858.jpg",
          imageAlt: "Exquisite seafood linguine",
        },
        {
          id: "rec-2",
          name: "Filet Mignon",
          price: "$65",
          variant: "Chef Recommended",
          imageSrc: "http://img.b2bpic.net/free-photo/gurza-damplings-with-meat-top-view_141793-4458.jpg",
          imageAlt: "Perfectly cooked filet mignon",
        },
        {
          id: "rec-3",
          name: "Grand Tarte Tatin",
          price: "$20",
          variant: "Chef Recommended",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-chocolate-cake-concept_23-2148769259.jpg",
          imageAlt: "Caramelized apple tarte tatin",
        },
      ]}
      title="Chef's Special Recommendations"
      description="Our head chef personally recommends these exceptional dishes, highlighting the innovative spirit and culinary excellence of The Culinary Canvas."
      tag="Chef's Picks"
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

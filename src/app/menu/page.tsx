"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';

export default function MenuPage() {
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

        <div id="menu-hero" data-section="menu-hero">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="uniform-all-items-equal"
            useInvertedBackground={false}
            title="Our Exquisite Beverage Selection"
            description="Complement your meal with a perfect drink from our curated collection, from invigorating coffees to fine wines."
            products={[]}
            className="py-24 md:py-32"
            textBoxTitleClassName="text-center"
            textBoxDescriptionClassName="text-center max-w-2xl mx-auto"
          />
        </div>

        <div id="coffee-hot-drinks" data-section="coffee-hot-drinks">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={true}
            products={[
              {
                id: "coffee-1",                name: "Espresso",                price: "$4",                variant: "Hot Drinks",                imageSrc: "http://img.b2bpic.net/free-photo/delicious-latte_23-2147775960.jpg",                imageAlt: "Rich espresso shot"
              },
              {
                id: "coffee-2",                name: "Cappuccino",                price: "$5",                variant: "Hot Drinks",                imageSrc: "http://img.b2bpic.net/free-photo/fresh-cup-coffee-with-beans_140725-7836.jpg",                imageAlt: "Creamy cappuccino"
              },
              {
                id: "coffee-3",                name: "Artisan Tea Selection",                price: "$6",                variant: "Hot Drinks",                imageSrc: "http://img.b2bpic.net/free-photo/cup-tea-with-mint-lemon_23-2147775955.jpg",                imageAlt: "Variety of artisan teas"
              },
              {
                id: "coffee-4",                name: "Gourmet Hot Chocolate",                price: "$6",                variant: "Hot Drinks",                imageSrc: "http://img.b2bpic.net/free-photo/chocolate-coffee-with-whipped-cream-dessert-spoon-cup_23-2147775949.jpg",                imageAlt: "Decadent hot chocolate"
              }
            ]}
            title="Coffee & Hot Drinks"
            description="Start or end your meal with our freshly brewed coffees and comforting hot beverages."
            tag="Warm Indulgences"
          />
        </div>

        <div id="mocktails" data-section="mocktails">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={false}
            products={[
              {
                id: "mocktail-1",                name: "Sunset Spritz",                price: "$12",                variant: "Mocktails",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EFieG8AnxoSAURNj1ExCHsQX5k/uploaded-1779783599807-s1pth65t.png?_wi=2",                imageAlt: "Refreshing sunset spritz mocktail"
              },
              {
                id: "mocktail-2",                name: "Berry Bliss",                price: "$12",                variant: "Mocktails",                imageSrc: "http://img.b2bpic.net/free-photo/closeup-refreshing-drink-made-with-berries-mint-ice_23-2149520932.jpg",                imageAlt: "Vibrant berry bliss mocktail"
              },
              {
                id: "mocktail-3",                name: "Tropical Escape",                price: "$13",                variant: "Mocktails",                imageSrc: "http://img.b2bpic.net/free-photo/fresh-yellow-cocktail_23-2147775975.jpg",                imageAlt: "Exotic tropical escape mocktail"
              },
              {
                id: "mocktail-4",                name: "Cucumber Cooler",                price: "$11",                variant: "Mocktails",                imageSrc: "http://img.b2bpic.net/free-photo/fresh-green-cucumber-cocktail_23-2147775974.jpg",                imageAlt: "Cooling cucumber mocktail"
              }
            ]}
            title="Exquisite Mocktails"
            description="Enjoy expertly crafted non-alcoholic beverages that are as delightful and complex as their spirited counterparts."
            tag="Zero-Proof Delights"
          />
        </div>

        <div id="martini-collection" data-section="martini-collection">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={true}
            products={[
              {
                id: "martini-1",                name: "Classic Dry Martini",                price: "$16",                variant: "Martini Collection",                imageSrc: "http://img.b2bpic.net/free-photo/martini-cocktail_140725-7863.jpg",                imageAlt: "Classic dry martini with an olive"
              },
              {
                id: "martini-2",                name: "Espresso Martini",                price: "$17",                variant: "Martini Collection",                imageSrc: "http://img.b2bpic.net/free-photo/espresoo-martini-glass_23-2148783605.jpg",                imageAlt: "Energizing espresso martini"
              },
              {
                id: "martini-3",                name: "French Martini",                price: "$17",                variant: "Martini Collection",                imageSrc: "http://img.b2bpic.net/free-photo/french-martini-cocktail_23-2148783610.jpg",                imageAlt: "Sweet and tart french martini"
              },
              {
                id: "martini-4",                name: "Apple Martini",                price: "$16",                variant: "Martini Collection",                imageSrc: "http://img.b2bpic.net/free-photo/apple-martini_23-2147775956.jpg",                imageAlt: "Crisp apple martini"
              }
            ]}
            title="Martini Collection"
            description="Our sophisticated selection of martinis, crafted with premium spirits and fresh ingredients."
            tag="Shaken or Stirred"
          />
        </div>

        <div id="wine-collection" data-section="wine-collection">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={false}
            products={[
              {
                id: "wine-1",                name: "Sauvignon Blanc",                price: "$14 / $55",                variant: "White Wine (Glass/Bottle)",                imageSrc: "http://img.b2bpic.net/free-photo/white-wine-glasses_23-2147775962.jpg",                imageAlt: "Glass of Sauvignon Blanc"
              },
              {
                id: "wine-2",                name: "Pinot Noir",                price: "$15 / $60",                variant: "Red Wine (Glass/Bottle)",                imageSrc: "http://img.b2bpic.net/free-photo/glass-red-wine_23-2147775971.jpg",                imageAlt: "Glass of Pinot Noir"
              },
              {
                id: "wine-3",                name: "Chardonnay",                price: "$13 / $50",                variant: "White Wine (Glass/Bottle)",                imageSrc: "http://img.b2bpic.net/free-photo/still-life-bottle-glass-wine_23-2147775952.jpg",                imageAlt: "Bottle and glass of Chardonnay"
              },
              {
                id: "wine-4",                name: "Cabernet Sauvignon",                price: "$16 / $65",                variant: "Red Wine (Glass/Bottle)",                imageSrc: "http://img.b2bpic.net/free-photo/glass-wine_23-2147775973.jpg",                imageAlt: "Glass of Cabernet Sauvignon"
              }
            ]}
            title="Wine Collection"
            description="Explore our curated wine list featuring selections from renowned vineyards, available by the glass or bottle."
            tag="Fine Wines"
          />
        </div>

        <div id="beer-selection" data-section="beer-selection">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={true}
            products={[
              {
                id: "beer-1",                name: "Local Craft Lager",                price: "$9",                variant: "Beer Selection",                imageSrc: "http://img.b2bpic.net/free-photo/glass-beer_23-2147775965.jpg",                imageAlt: "Frothy glass of craft lager"
              },
              {
                id: "beer-2",                name: "Seasonal IPA",                price: "$10",                variant: "Beer Selection",                imageSrc: "http://img.b2bpic.net/free-photo/beer-mug-table_23-2147775967.jpg",                imageAlt: "Refreshing glass of seasonal IPA"
              },
              {
                id: "beer-3",                name: "Imported Stout",                price: "$11",                variant: "Beer Selection",                imageSrc: "http://img.b2bpic.net/free-photo/cold-beer_23-2147775970.jpg",                imageAlt: "Dark, rich imported stout"
              },
              {
                id: "beer-4",                name: "Cider Selection",                price: "$8",                variant: "Beer Selection",                imageSrc: "http://img.b2bpic.net/free-photo/glass-cider-table_23-2147775968.jpg",                imageAlt: "Crisp cider selection"
              }
            ]}
            title="Beer Selection"
            description="From local craft brews to imported favorites, discover the perfect beer to complement your dining experience."
            tag="Craft & Classic Brews"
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
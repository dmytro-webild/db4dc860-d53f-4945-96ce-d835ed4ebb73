"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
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

        <div id="gallery-hero" data-section="gallery-hero">
          <HeroBillboardGallery
            title="Our Visual Story"
            description="A curated collection of moments from The Culinary Canvas, showcasing our romantic ambiance, exquisite dishes, and memorable experiences."
            mediaItems={[
              {
                imageSrc: "http://img.b2bpic.net/free-photo/patio-with-tables-chairs-garden_140725-7809.jpg",                imageAlt: "Romantic garden dining area"
              },
              {
                imageSrc: "http://img.b2bpic.net/free-photo/beautiful-interior-with-served-decorated-tables-guests-restaurant_181624-53274.jpg",                imageAlt: "Elegant restaurant interior"
              },
              {
                imageSrc: "http://img.b2bpic.net/free-photo/fresh-salmon-mashed-greens_23-2152026859.jpg",                imageAlt: "Signature dish presentation"
              },
              {
                imageSrc: "http://img.b2bpic.net/free-photo/woman-kneads-dough-make-pizza-wooden-cooking-concept_1150-4704.jpg",                imageAlt: "Chef preparing handmade pasta"
              }
            ]}
            mediaAnimation="slide-up"
            background={{ variant: "radial-gradient" }}
          />
        </div>

        <div id="garden-dining" data-section="garden-dining">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            title="Romantic Garden Dining Area"
            description="Experience the enchanting ambiance of our outdoor garden, perfect for intimate dinners and special celebrations under the stars."
            products={[
              {
                id: "garden-1",                name: "Outdoor Seating",                imageSrc: "http://img.b2bpic.net/free-photo/patio-with-tables-chairs-garden_140725-7809.jpg",                imageAlt: "Elegant outdoor dining set-up",                price: "",                variant: ""
              },
              {
                id: "garden-2",                name: "Garden View",                imageSrc: "http://img.b2bpic.net/free-photo/outdoor-restaurant_1203-3467.jpg",                imageAlt: "Diners enjoying the garden view",                price: "",                variant: ""
              },
              {
                id: "garden-3",                name: "Evening Ambiance",                imageSrc: "http://img.b2bpic.net/free-photo/restaurant-dinner-table-with-plates-cutlery-yellow-blue-glasses_140725-8444.jpg",                imageAlt: "Garden dining area at dusk",                price: "",                variant: ""
              }
            ]}
          />
        </div>

        <div id="restaurant-interior-exterior" data-section="restaurant-interior-exterior">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="two-columns-alternating-heights"
            useInvertedBackground={true}
            title="Restaurant Interior & Exterior"
            description="Discover the elegant design of our restaurant, from the sophisticated dining rooms to the charming facade and inviting entrance."
            products={[
              {
                id: "interior-1",                name: "Main Dining Hall",                imageSrc: "http://img.b2bpic.net/free-photo/beautiful-interior-with-served-decorated-tables-guests-restaurant_181624-53274.jpg",                imageAlt: "Spacious and elegant main dining hall",                price: "",                variant: ""
              },
              {
                id: "interior-2",                name: "Private Booths",                imageSrc: "http://img.b2bpic.net/free-photo/empty-wood-chair_1339-6717.jpg",                imageAlt: "Intimate private booth seating",                price: "",                variant: ""
              },
              {
                id: "exterior-1",                name: "Restaurant Facade",                imageSrc: "http://img.b2bpic.net/free-photo/illuminated-cafe-exterior-night_23-2149021430.jpg",                imageAlt: "Exterior view of the restaurant at night",                price: "",                variant: ""
              },
              {
                id: "interior-3",                name: "Bar Area",                imageSrc: "http://img.b2bpic.net/free-photo/refreshing-cocktail-decorated-with-dry-flowers_140725-8004.jpg",                imageAlt: "Sophisticated bar area with cocktails",                price: "",                variant: ""
              }
            ]}
          />
        </div>

        <div id="signature-dishes" data-section="signature-dishes">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={false}
            title="Signature Culinary Masterpieces"
            description="A feast for the eyes and the palate – explore our chef's most celebrated creations, crafted with the finest ingredients and artistic presentation."
            products={[
              {
                id: "dish-1",                name: "Pan-Seared Scallops",                imageSrc: "http://img.b2bpic.net/free-photo/front-view-fried-meat-asparagus-with-mashed-potatoes-herbs-plate_141793-6093.jpg",                imageAlt: "Pan-seared scallops with truffle sauce",                price: "",                variant: ""
              },
              {
                id: "dish-2",                name: "Aged Duck Breast",                imageSrc: "http://img.b2bpic.net/free-photo/noodles-prepared-with-seafood-peppers-sesame-seeds-sauce_141793-885.jpg",                imageAlt: "Aged duck breast with fig and port reduction",                price: "",                variant: ""
              },
              {
                id: "dish-3",                name: "Chocolate Lava Cake",                imageSrc: "http://img.b2bpic.net/free-photo/view-tiramisu-ingredients-arrangement_23-2149599598.jpg",                imageAlt: "Decadent chocolate lava cake",                price: "",                variant: ""
              },
              {
                id: "dish-4",                name: "Wagyu Beef Tenderloin",                imageSrc: "http://img.b2bpic.net/free-photo/fresh-salmon-mashed-greens_23-2152026859.jpg",                imageAlt: "Perfectly cooked wagyu beef tenderloin",                price: "",                variant: ""
              }
            ]}
          />
        </div>

        <div id="pasta-preparation" data-section="pasta-preparation">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={true}
            title="The Art of Handmade Pasta Preparation"
            description="A glimpse into the artisanal process behind our delectable, freshly made pasta, from kneading the dough to shaping each piece by hand."
            products={[
              {
                id: "pasta-1",                name: "Kneading Dough",                imageSrc: "http://img.b2bpic.net/free-photo/woman-kneads-dough-make-pizza-wooden-cooking-concept_1150-4704.jpg",                imageAlt: "Chef kneading pasta dough",                price: "",                variant: ""
              },
              {
                id: "pasta-2",                name: "Shaping Tagliatelle",                imageSrc: "http://img.b2bpic.net/free-photo/pasta-with-fresh-ingredients-isolated_23-2148785055.jpg",                imageAlt: "Hand-shaping tagliatelle pasta",                price: "",                variant: ""
              },
              {
                id: "pasta-3",                name: "Fresh Pasta Drying",                imageSrc: "http://img.b2bpic.net/free-photo/top-view-macaroni-pasta-plate_23-2148785053.jpg",                imageAlt: "Fresh pasta drying before cooking",                price: "",                variant: ""
              }
            ]}
          />
        </div>

        <div id="live-jazz" data-section="live-jazz">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={false}
            title="Evenings of Live Jazz Performances"
            description="Capturing the soulful atmosphere of our live jazz nights, where exceptional music and gourmet dining harmonize for an unforgettable experience."
            products={[
              {
                id: "jazz-1",                name: "Jazz Band",                imageSrc: "http://img.b2bpic.net/free-photo/drum-kit-stage-music-hall_181624-21915.jpg",                imageAlt: "Live jazz band performing",                price: "",                variant: ""
              },
              {
                id: "jazz-2",                name: "Saxophonist",                imageSrc: "http://img.b2bpic.net/free-photo/view-jazzman-playing-saxophone_23-2148766187.jpg",                imageAlt: "Saxophonist performing jazz music",                price: "",                variant: ""
              },
              {
                id: "jazz-3",                name: "Vocalist",                imageSrc: "http://img.b2bpic.net/free-photo/smiling-singer-holding-microphone_23-2147774900.jpg",                imageAlt: "Jazz vocalist performing",                price: "",                variant: ""
              },
              {
                id: "jazz-4",                name: "Audience Enjoying",                imageSrc: "http://img.b2bpic.net/free-photo/group-friends-celebrating-nightclub_23-2149197368.jpg",                imageAlt: "Diners enjoying live jazz",                price: "",                variant: ""
              }
            ]}
          />
        </div>

        <div id="wine-cocktail-collection" data-section="wine-cocktail-collection">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="four-items-2x2-equal-grid"
            useInvertedBackground={true}
            title="Our Curated Wine & Cocktail Collection"
            description="Explore our extensive collection of fine wines from renowned vineyards and expertly crafted cocktails by our skilled mixologists."
            products={[
              {
                id: "wine-1",                name: "Wine Cellar Display",                imageSrc: "http://img.b2bpic.net/free-photo/chalkboard-near-bottle-wineglass_23-2147764855.jpg",                imageAlt: "Display of wine bottles in the restaurant cellar",                price: "",                variant: ""
              },
              {
                id: "cocktail-1",                name: "Classic Cocktails",                imageSrc: "http://img.b2bpic.net/free-photo/refreshing-cocktail-decorated-with-dry-flowers_140725-8004.jpg",                imageAlt: "Assortment of classic cocktails",                price: "",                variant: ""
              },
              {
                id: "wine-2",                name: "Wine Pouring",                imageSrc: "http://img.b2bpic.net/free-photo/waiter-pouring-wine-glass_140725-3162.jpg",                imageAlt: "Sommelier pouring wine into a glass",                price: "",                variant: ""
              },
              {
                id: "cocktail-2",                name: "Craft Mixology",                imageSrc: "http://img.b2bpic.net/free-photo/bartender-prepares-cocktail_140725-2425.jpg",                imageAlt: "Mixologist crafting a cocktail",                price: "",                variant: ""
              }
            ]}
          />
        </div>

        <div id="customer-experiences" data-section="customer-experiences">
          <ProductCardFour
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            title="Memorable Customer Dining Experiences"
            description="Shared joy and unforgettable moments from our cherished guests, celebrating special occasions and everyday pleasures at The Culinary Canvas."
            products={[
              {
                id: "customer-1",                name: "Happy Couple",                imageSrc: "http://img.b2bpic.net/free-photo/side-view-happy-couple-eating-indoors_23-2150176949.jpg",                imageAlt: "Couple enjoying dinner",                price: "",                variant: ""
              },
              {
                id: "customer-2",                name: "Friends Dining",                imageSrc: "http://img.b2bpic.net/free-photo/cheers-from-two-young-women_23-2147775583.jpg",                imageAlt: "Friends toasting at dinner",                price: "",                variant: ""
              },
              {
                id: "customer-3",                name: "Celebration",                imageSrc: "http://img.b2bpic.net/free-photo/new-year-spend-with-friends-celebrating_23-2149196973.jpg",                imageAlt: "Group celebrating an occasion",                price: "",                variant: ""
              }
            ]}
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

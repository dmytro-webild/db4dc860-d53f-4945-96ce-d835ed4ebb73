"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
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

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Experience Culinary Artistry"
      description="At The Culinary Canvas, every dish is a masterpiece, crafted with passion and precision. Indulge in an exquisite dining journey that delights all your senses."
      testimonials={[
        {
          name: "Isabella Chen",
          handle: "@isabella.eats",
          testimonial: "An unforgettable experience! The flavors were incredible, and the presentation was pure art. A must-visit for food lovers!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-dressed-black-dress-beige-trench-with-stylish-hairstyle-red-lips-terrace_291650-308.jpg",
        },
        {
          name: "Marcus Thorne",
          handle: "@gourmetguide",
          testimonial: "The service was impeccable, and each course was a delightful surprise. Truly a gem in the city's dining scene.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-young-executive-looking-camera_1262-4763.jpg",
        },
        {
          name: "Sophie Dubois",
          handle: "@sophie.foodie",
          testimonial: "Every detail, from the ambiance to the last bite of dessert, was perfect. I'm already planning my next visit!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-women-with-food-indoors_23-2150176952.jpg",
        },
        {
          name: "Liam Rodriguez",
          handle: "@liam.ventures",
          testimonial: "Absolutely stellar! The ambiance was perfect for a special occasion, and the main course was a culinary revelation.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/spectacular-woman-with-dark-long-hair-smiling-coffee-break_291650-641.jpg",
        },
        {
          name: "Ava Sterling",
          handle: "@ava.explores",
          testimonial: "A truly elegant dining spot. The staff were attentive, and the wine pairings were exquisite. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-beer-eating-olives_23-2147680959.jpg",
        },
      ]}
      testimonialRotationInterval={7000}
      tag="Award-Winning Cuisine"
      buttons={[
        {
          text: "View Our Menu",
          href: "/menu",
        },
        {
          text: "Make a Reservation",
          href: "/reservation",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/restaurant-dinner-table-with-plates-cutlery-yellow-blue-glasses_140725-8444.jpg"
      imageAlt="Luxurious restaurant interior with elegant lighting"
      showDimOverlay={true}
      showBlur={true}
      textPosition="bottom"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-woman-brown-bra-big-white-earrings-smiles-widely-rests-street-cafe-summer_197531-18191.jpg",
          alt: "Happy diner profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/new-year-spend-with-friends-celebrating_23-2149196973.jpg",
          alt: "Satisfied customer profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2550.jpg",
          alt: "Food enthusiast profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/crazy-hero-happy-expression_1194-4143.jpg",
          alt: "Gourmet reviewer profile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2551.jpg",
          alt: "Regular patron profile",
        },
      ]}
      avatarText="Join 1000+ happy diners"
    />
  </div>

  <div id="featured-dishes" data-section="featured-dishes">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "dish-1",
          name: "Pan-Seared Scallops",
          price: "$32",
          variant: "Appetizer",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-fried-meat-asparagus-with-mashed-potatoes-herbs-plate_141793-6093.jpg",
          imageAlt: "Pan-seared scallops with truffle sauce",
        },
        {
          id: "dish-2",
          name: "Aged Duck Breast",
          price: "$48",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/noodles-prepared-with-seafood-peppers-sesame-seeds-sauce_141793-885.jpg",
          imageAlt: "Aged duck breast with fig and port reduction",
        },
        {
          id: "dish-3",
          name: "Chocolate Lava Cake",
          price: "$18",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/view-tiramisu-ingredients-arrangement_23-2149599598.jpg",
          imageAlt: "Decadent chocolate lava cake with raspberry coulis",
        },
        {
          id: "dish-4",
          name: "Heirloom Tomato Salad",
          price: "$24",
          variant: "Appetizer",
          imageSrc: "http://img.b2bpic.net/free-photo/light-salad-cabbage-corn-cucumbers-tomatoes_140725-3038.jpg",
          imageAlt: "Heirloom tomato salad with burrata and basil",
        },
        {
          id: "dish-5",
          name: "Wagyu Beef Tenderloin",
          price: "$75",
          variant: "Main Course",
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-salmon-mashed-greens_23-2152026859.jpg",
          imageAlt: "Perfectly cooked wagyu beef tenderloin",
        },
        {
          id: "dish-6",
          name: "Passion Fruit Panna Cotta",
          price: "$16",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/steak-duck_74190-2967.jpg",
          imageAlt: "Light and refreshing passion fruit panna cotta",
        },
      ]}
      title="Signature Creations"
      description="Discover a selection of our most celebrated dishes, crafted with the finest seasonal ingredients to deliver an unparalleled dining experience."
      tag="Chef's Picks"
      buttons={[
        {
          text: "Explore Full Menu",
          href: "/menu",
        },
      ]}
    />
  </div>

  <div id="restaurant-highlights" data-section="restaurant-highlights">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Our Exceptional Dining Experience"
      description="The Culinary Canvas goes beyond exquisite food to offer an environment designed for memorable moments. Every detail is curated to enhance your visit."
      accordionItems={[
        {
          id: "1",
          title: "Private Dining Rooms",
          content: "Host intimate gatherings or corporate events in our elegantly appointed private dining rooms, offering personalized service and bespoke menus for an exclusive experience.",
        },
        {
          id: "2",
          title: "Seasonal Outdoor Seating",
          content: "Enjoy the vibrant city atmosphere from our charming outdoor seating area, perfect for a romantic evening or a relaxed lunch during warmer months.",
        },
        {
          id: "3",
          title: "Sommelier-Curated Wine List",
          content: "Our extensive wine cellar features selections from renowned vineyards worldwide, expertly chosen by our sommelier to perfectly complement your meal.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-interior-with-served-decorated-tables-guests-restaurant_181624-53274.jpg"
      imageAlt="Elegant private dining room at the restaurant"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="food-gallery-preview" data-section="food-gallery-preview">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "gallery-1",
          name: "Elegant Dining Room",
          price: "",
          variant: "Ambiance",
          imageSrc: "http://img.b2bpic.net/free-photo/retro-theatre-scene-celebrate-world-theatre-day_23-2151211472.jpg",
          imageAlt: "Elegant dining room interior with warm lighting",
        },
        {
          id: "gallery-2",
          name: "Sophisticated Bar",
          price: "",
          variant: "Ambiance",
          imageSrc: "http://img.b2bpic.net/free-photo/refreshing-cocktail-decorated-with-dry-flowers_140725-8004.jpg",
          imageAlt: "Sophisticated restaurant bar area",
        },
        {
          id: "gallery-3",
          name: "Intimate Booths",
          price: "",
          variant: "Ambiance",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-wood-chair_1339-6717.jpg",
          imageAlt: "Intimate private booth seating",
        },
        {
          id: "gallery-4",
          name: "Chef at Work",
          price: "",
          variant: "Culinary Art",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-kneads-dough-make-pizza-wooden-cooking-concept_1150-4704.jpg",
          imageAlt: "Chef preparing a gourmet meal in the kitchen",
        },
        {
          id: "gallery-5",
          name: "Outdoor Terrace",
          price: "",
          variant: "Ambiance",
          imageSrc: "http://img.b2bpic.net/free-photo/man-uniform-working-prepared-desk-waiting-food-visitors-evening-time_146671-14415.jpg",
          imageAlt: "Outdoor dining terrace at dusk",
        },
        {
          id: "gallery-6",
          name: "Wine Cellar View",
          price: "",
          variant: "Ambiance",
          imageSrc: "http://img.b2bpic.net/free-photo/chalkboard-near-bottle-wineglass_23-2147764855.jpg",
          imageAlt: "Display of wine bottles in the restaurant cellar",
        },
      ]}
      title="A Glimpse of Our World"
      description="Immerse yourself in the captivating visuals of The Culinary Canvas, showcasing our beautiful ambiance and artful culinary creations."
      tag="Our Gallery"
      buttons={[
        {
          text: "View Full Gallery",
          href: "/gallery",
        },
      ]}
    />
  </div>

  <div id="reservation-cta" data-section="reservation-cta">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Reserve Your Spot"
      title="Book Your Table Today"
      description="Secure your unforgettable dining experience at The Culinary Canvas. Join us for a culinary journey unlike any other."
      buttons={[
        {
          text: "Make a Reservation",
          href: "/reservation",
        },
      ]}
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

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
          name: "Home",          id: "/"
        },
        {
          name: "About Us",          id: "/about"
        },
        {
          name: "Menu",          id: "/menu"
        },
        {
          name: "Gallery",          id: "/gallery"
        },
        {
          name: "Reviews",          id: "/reviews"
        },
        {
          name: "Reservation",          id: "/reservation"
        },
        {
          name: "Contact",          id: "/contact"
        }
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
      brandName="The Culinary Canvas"
      button={{
        text: "Book Now",        href: "/reservation"
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Experience Unrivaled Culinary Artistry at The Culinary Canvas"
      description="Nestled in the heart of New York, The Culinary Canvas invites you to a world where every dish is a masterpiece, crafted with passion, precision, and the finest seasonal ingredients. Indulge in an exquisite dining journey that delights all your senses."
      testimonials={[
        {
          name: "Isabella Chen",          handle: "@isabella.eats",          testimonial: "An unforgettable experience! The flavors were incredible, and the presentation was pure art. A must-visit for food lovers!",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-dressed-black-dress-beige-trench-with-stylish-hairstyle-red-lips-terrace_291650-308.jpg"
        },
        {
          name: "Marcus Thorne",          handle: "@gourmetguide",          testimonial: "The service was impeccable, and each course was a delightful surprise. Truly a gem in the city's dining scene.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-young-executive-looking-camera_1262-4763.jpg"
        },
        {
          name: "Sophie Dubois",          handle: "@sophie.foodie",          testimonial: "Every detail, from the ambiance to the last bite of dessert, was perfect. I'm already planning my next visit!",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-women-with-food-indoors_23-2150176952.jpg"
        },
        {
          name: "Liam Rodriguez",          handle: "@liam.ventures",          testimonial: "Absolutely stellar! The ambiance was perfect for a special occasion, and the main course was a culinary revelation.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/spectacular-woman-with-dark-long-hair-smiling-coffee-break_291650-641.jpg"
        },
        {
          name: "Ava Sterling",          handle: "@ava.explores",          testimonial: "A truly elegant dining spot. The staff were attentive, and the wine pairings were exquisite. Highly recommend!",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-beer-eating-olives_23-2147680959.jpg"
        }
      ]}
      testimonialRotationInterval={7000}
      tag="Award-Winning Gastronomy"
      buttons={[
        {
          text: "View Our Menu",          href: "/menu"
        },
        {
          text: "Make a Reservation",          href: "/reservation"
        }
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/restaurant-dinner-table-with-plates-cutlery-yellow-blue-glasses_140725-8444.jpg"
      imageAlt="Luxurious and elegantly set dining table in a high-end restaurant"
      showDimOverlay={true}
      showBlur={true}
      textPosition="bottom"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-woman-brown-bra-big-white-earrings-smiles-widely-rests-street-cafe-summer_197531-18191.jpg",          alt: "Happy diner profile"
        },
        {
          src: "http://img.b2bpic.net/free-photo/new-year-spend-with-friends-celebrating_23-2149196973.jpg",          alt: "Satisfied customer profile"
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2550.jpg",          alt: "Food enthusiast profile"
        },
        {
          src: "http://img.b2bpic.net/free-photo/crazy-hero-happy-expression_1194-4143.jpg",          alt: "Gourmet reviewer profile"
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2551.jpg",          alt: "Regular patron profile"
        }
      ]}
      avatarText="Join our 1000+ delighted patrons"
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
          id: "dish-1",          name: "Seared Hokkaido Scallops",          price: "$38",          variant: "Exquisite Appetizer",          imageSrc: "http://img.b2bpic.net/free-photo/front-view-fried-meat-asparagus-with-mashed-potatoes-herbs-plate_141793-6093.jpg",          imageAlt: "Perfectly seared Hokkaido scallops with delicate truffle sauce and microgreens"
        },
        {
          id: "dish-2",          name: "Aged Rohan Duck Breast",          price: "$55",          variant: "Grand Main Course",          imageSrc: "http://img.b2bpic.net/free-photo/noodles-prepared-with-seafood-peppers-sesame-seeds-sauce_141793-885.jpg",          imageAlt: "Succulent aged Rohan duck breast, perfectly rendered, served with a rich fig and port reduction"
        },
        {
          id: "dish-3",          name: "Valrhona Chocolate Lava Cake",          price: "$22",          variant: "Decadent Dessert",          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EFieG8AnxoSAURNj1ExCHQSQX5k/uploaded-1779783599807-s1pth65t.png",          imageAlt: "Warm Valrhona chocolate lava cake with a molten center, accompanied by fresh raspberries and a vanilla bean crème anglaise"
        },
        {
          id: "dish-4",          name: "Summer Heirloom Tomato Salad",          price: "$26",          variant: "Seasonal Starter",          imageSrc: "http://img.b2bpic.net/free-photo/light-salad-cabbage-corn-cucumbers-tomatoes_140725-3038.jpg",          imageAlt: "Vibrant heirloom tomato salad with creamy burrata, fresh basil, and a balsamic glaze"
        },
        {
          id: "dish-5",          name: "A5 Wagyu Beef Tenderloin",          price: "$85",          variant: "Signature Entrée",          imageSrc: "http://img.b2bpic.net/free-photo/fresh-salmon-mashed-greens_23-2152026859.jpg",          imageAlt: "Exquisitely tender A5 Wagyu beef tenderloin, grilled to perfection, served with seasonal vegetables"
        },
        {
          id: "dish-6",          name: "Exotic Passion Fruit Panna Cotta",          price: "$19",          variant: "Delightful Sweet",          imageSrc: "http://img.b2bpic.net/free-photo/steak-duck_74190-2967.jpg",          imageAlt: "Silky passion fruit panna cotta, elegantly presented with exotic fruit coulis and mint"
        }
      ]}
      title="Our Signature Culinary Masterpieces"
      description="Embark on a gastronomic adventure with a curated selection of our most celebrated creations. Each dish is a testament to our chefs' artistry, utilizing the freshest seasonal ingredients to deliver an unparalleled taste experience."
      tag="Chef's Exclusives"
      buttons={[
        {
          text: "Explore Full Menu",          href: "/menu"
        }
      ]}
    />
  </div>

  <div id="restaurant-highlights" data-section="restaurant-highlights">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="The Art of Hospitality: Our Distinguished Dining Experience"
      description="Beyond the exquisite plates, The Culinary Canvas is a sanctuary crafted for memorable moments. Every facet of our establishment, from the sophisticated ambiance to our attentive service, is meticulously curated to elevate your visit into an extraordinary event."
      accordionItems={[
        {
          id: "1",          title: "Elegant Private Dining Salons",          content: "Discover our beautifully appointed private dining rooms, ideal for exclusive corporate events, intimate family celebrations, or bespoke gatherings. Experience unparalleled privacy with personalized service and custom-designed menus."
        },
        {
          id: "2",          title: "Charming Al Fresco Terrace",          content: "Savor the vibrant pulse of the city from our enchanting seasonal outdoor terrace. Perfect for a romantic evening under the stars or a delightful al fresco lunch, offering a unique dining perspective."
        },
        {
          id: "3",          title: "Sommelier-Guided Wine Journey",          content: "Our distinguished wine program boasts an extensive collection sourced from the world's most prestigious vineyards. Our expert sommelier provides personalized recommendations, ensuring a harmonious pairing for every dish."
        }
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-interior-with-served-decorated-tables-guests-restaurant_181624-53274.jpg"
      imageAlt="Elegantly set private dining room at a luxury restaurant"
      mediaAnimation="slide-up"
      mediaPosition="right"
    />
  </div>

  <div id="food-gallery-preview" data-section="food-gallery-preview">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "gallery-1",          name: "Opulent Dining Salon",          price: "",          variant: "Ambiance",          imageSrc: "http://img.b2bpic.net/free-photo/retro-theatre-scene-celebrate-world-theatre-day_23-2151211472.jpg",          imageAlt: "Opulent dining room interior with warm, inviting lighting and plush seating"
        },
        {
          id: "gallery-2",          name: "Artisanal Cocktail Lounge",          price: "",          variant: "Ambiance",          imageSrc: "http://img.b2bpic.net/free-photo/refreshing-cocktail-decorated-with-dry-flowers_140725-8004.jpg",          imageAlt: "Sophisticated bar area with meticulously crafted cocktails and elegant glassware"
        },
        {
          id: "gallery-3",          name: "Intimate Booths & Nooks",          price: "",          variant: "Ambiance",          imageSrc: "http://img.b2bpic.net/free-photo/empty-wood-chair_1339-6717.jpg",          imageAlt: "Private and intimate booth seating, designed for comfort and discretion"
        },
        {
          id: "gallery-4",          name: "The Chef's Precision",          price: "",          variant: "Culinary Craft",          imageSrc: "http://img.b2bpic.net/free-photo/woman-kneads-dough-make-pizza-wooden-cooking-concept_1150-4704.jpg",          imageAlt: "Our Executive Chef meticulously plating a gourmet dish with precision and artistry"
        },
        {
          id: "gallery-5",          name: "Twilight Terrace Dining",          price: "",          variant: "Ambiance",          imageSrc: "http://img.b2bpic.net/free-photo/man-uniform-working-prepared-desk-waiting-food-visitors-evening-time_146671-14415.jpg",          imageAlt: "Charming outdoor dining terrace, perfect for evening meals under ambient lighting"
        },
        {
          id: "gallery-6",          name: "Curated Wine Vault",          price: "",          variant: "Ambiance",          imageSrc: "http://img.b2bpic.net/free-photo/chalkboard-near-bottle-wineglass_23-2147764855.jpg",          imageAlt: "A glimpse into our extensive, sommelier-curated wine cellar"
        }
      ]}
      title="A Visual Symphony: Glimpses of Our Elegant World"
      description="Immerse yourself in the captivating visuals of The Culinary Canvas. Our gallery showcases the sophisticated ambiance, the artistry of our chefs, and the beauty of our culinary creations, inviting you to discover the full experience."
      tag="Our Visual Journey"
      buttons={[
        {
          text: "View Full Gallery",          href: "/gallery"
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
      tag="Your Table Awaits"
      title="Secure Your Unforgettable Dining Experience"
      description="Elevate your evening with unparalleled culinary artistry and impeccable service. Reserve your table at The Culinary Canvas today for an extraordinary gastronomic journey."
      buttons={[
        {
          text: "Make a Reservation",          href: "/reservation"
        }
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
      logoAlt="The Culinary Canvas Luxury Restaurant Logo"
      logoText="The Culinary Canvas"
      leftLink={{
        text: "Privacy Policy",        href: "/privacy"
      }}
      rightLink={{
        text: "Terms of Service",        href: "/terms"
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
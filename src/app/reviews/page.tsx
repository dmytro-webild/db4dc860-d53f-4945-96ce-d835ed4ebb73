"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import { Star } from 'lucide-react';

export default function ReviewsPage() {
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
                name: "Reviews",                id: "/reviews"
              }
            ]}
            logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=au73wn"
            brandName="The Culinary Canvas"
            button={{
              text: "Book Now",              href: "/"
            }}
            animateOnLoad={true}
          />
        </div>

        <div id="reviews-intro" data-section="reviews-intro" className="py-24 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl mb-6">
              Our Valued Guest Reviews
            </h1>
            <p className="mt-4 text-xl text-foreground/80 max-w-2xl mx-auto">
              Discover what makes dining at The Culinary Canvas an unforgettable experience.
              Hear directly from our guests about their culinary journeys.
            </p>
            <div className="flex justify-center items-center mt-8 space-x-2 text-foreground/80">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <span className="text-lg font-medium">5.0 Star Rating on Google Reviews</span>
            </div>
          </div>
        </div>

        <div id="customer-testimonials" data-section="customer-testimonials" className="py-24 grid md:grid-cols-2 lg:grid-cols-3 gap-8 container mx-auto px-4">
          <TestimonialCardFifteen
            testimonial="The most exquisite dining experience! Every dish was a work of art, bursting with unique flavors. The atmosphere was perfect for our anniversary."
            rating={5}
            author="Olivia R."
            avatars={[{ src: "http://img.b2bpic.net/free-photo/pretty-woman-dressed-black-dress-beige-trench-with-stylish-hairstyle-red-lips-terrace_291650-308.jpg", alt: "Olivia R. avatar" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
          <TestimonialCardFifteen
            testimonial="Absolutely loved the Wagyu beef tenderloin; it was cooked to perfection. The service was impeccable and truly made us feel special. A culinary masterpiece!"
            rating={5}
            author="Ethan C."
            avatars={[{ src: "http://img.b2bpic.net/free-photo/cheerful-young-executive-looking-camera_1262-4763.jpg", alt: "Ethan C. avatar" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
          <TestimonialCardFifteen
            testimonial="The ambiance at The Culinary Canvas is truly unmatched. It's elegant, yet welcoming, perfect for both a romantic dinner and a business meal. And the dessert was divine!"
            rating={5}
            author="Sophia M."
            avatars={[{ src: "http://img.b2bpic.net/free-photo/side-view-women-with-food-indoors_23-2150176952.jpg", alt: "Sophia M. avatar" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
          <TestimonialCardFifteen
            testimonial="From the moment we walked in, we were treated like royalty. The staff's knowledge of the menu and wine pairings was impressive. A truly memorable evening."
            rating={5}
            author="Noah P."
            avatars={[{ src: "http://img.b2bpic.net/free-photo/spectacular-woman-with-dark-long-hair-smiling-coffee-break_291650-641.jpg", alt: "Noah P. avatar" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
          <TestimonialCardFifteen
            testimonial="Every dish was an adventure for the palate. The fresh, seasonal ingredients really shine through. It's clear the chefs pour their heart into every creation."
            rating={5}
            author="Ava L."
            avatars={[{ src: "http://img.b2bpic.net/free-photo/woman-with-beer-eating-olives_23-2147680959.jpg", alt: "Ava L. avatar" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
          <TestimonialCardFifteen
            testimonial="Highly recommend this place! The presentation of each dish was stunning, and the flavors were even better. A fantastic spot for special occasions or just a treat."
            rating={5}
            author="Liam D."
            avatars={[{ src: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2550.jpg", alt: "Liam D. avatar" }]}
            ratingAnimation="slide-up"
            avatarsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>

        <div id="food-quality" data-section="food-quality">
          <ProductCardTwo
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={true}
            title="Our Culinary Excellence, Reviewed by You"
            description="Explore some of the dishes that consistently receive rave reviews for their taste, quality, and innovative presentation."
            tag="Food Highlights"
            products={[
              {
                id: "food-review-1",                brand: "Chef's Special",                name: "Pan-Seared Duck with Cherry Reduction",                price: "$48",                rating: 5,
                reviewCount: "120 Reviews",                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EFieG8AnxoSAURNj1ExCHsQX5k/uploaded-1779783599807-s1pth65t.png",                imageAlt: "Pan-seared duck breast with cherry reduction"
              },
              {
                id: "food-review-2",                brand: "Signature Dish",                name: "Truffle Risotto with Wild Mushrooms",                price: "$35",                rating: 5,
                reviewCount: "95 Reviews",                imageSrc: "http://img.b2bpic.net/free-photo/risotto-served-pan_140725-7860.jpg",                imageAlt: "Creamy truffle risotto"
              },
              {
                id: "food-review-3",                brand: "Dessert Favorite",                name: "Lavender Crème Brûlée",                price: "$16",                rating: 4.8,
                reviewCount: "80 Reviews",                imageSrc: "http://img.b2bpic.net/free-photo/fresh-homemade-creme-brulee-served-spoon_23-2148206001.jpg",                imageAlt: "Delicate lavender crème brûlée"
              }
            ]}
          />
        </div>

        <div id="dining-experience" data-section="dining-experience">
          <FeatureCardThree
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            title="An Ambiance That Captivates"
            description="Our guests consistently praise our inviting atmosphere and the overall dining experience we provide."
            tag="Experience Highlights"
            features={[
              {
                title: "Elegant Decor",                description: "Sophisticated and tastefully designed interiors that set the perfect mood for any occasion.",                imageSrc: "http://img.b2bpic.net/free-photo/luxury-dining-room-hotel_140725-6351.jpg",                imageAlt: "Elegant restaurant dining area"
              },
              {
                title: "Exceptional Service",                description: "Our attentive and knowledgeable staff ensure every visit is seamless and memorable.",                imageSrc: "http://img.b2bpic.net/free-photo/front-view-waiter-bringing-pizza-client_23-2147711204.jpg",                imageAlt: "Waiter serving food to guests"
              },
              {
                title: "Comfortable Seating",                description: "Plush seating and well-spaced tables offer privacy and comfort for all our diners.",                imageSrc: "http://img.b2bpic.net/free-photo/empty-tables-chairs-coffee-shop_140725-6204.jpg",                imageAlt: "Comfortable restaurant seating"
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
            title="Experience It Yourself"
            description="Ready to create your own cherished memories? Book a table and let us exceed your expectations."
            buttons={[
              {
                text: "Make a Reservation",                href: "/"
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
              text: "Home",              href: "/"
            }}
            rightLink={{
              text: "Reviews",              href: "/reviews"
            }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'The Culinary Canvas - Premium Restaurant in NYC',
  description: 'Experience exquisite modern dining at The Culinary Canvas, located at 129 MacDougal St, New York. Make a reservation to enjoy our award-winning cuisine and elegant ambiance.',
  keywords: ["restaurant, fine dining, NYC, New York, gourmet, culinary, MacDougal Street, reservations, modern cuisine, luxury dining"],
  openGraph: {
    "title": "The Culinary Canvas - Experience Culinary Artistry",
    "description": "Indulge in an exquisite dining journey that delights all your senses at The Culinary Canvas, a premium restaurant in NYC.",
    "url": "https://www.culinarycanvas.com",
    "siteName": "The Culinary Canvas",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/restaurant-dinner-table-with-plates-cutlery-yellow-blue-glasses_140725-8444.jpg",
        "alt": "Elegant restaurant interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "The Culinary Canvas - Premium Restaurant in NYC",
    "description": "Indulge in an exquisite dining journey that delights all your senses at The Culinary Canvas, a premium restaurant in NYC.",
    "images": [
      "http://img.b2bpic.net/free-photo/restaurant-dinner-table-with-plates-cutlery-yellow-blue-glasses_140725-8444.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

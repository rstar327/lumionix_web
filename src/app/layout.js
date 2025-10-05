import "./globals.css";
import ClientWrapper from "../components/ClientWrapper";
import Script from "next/script";

const NEXT_PUBLIC_GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
// const META_PIXEL_ID = process.env.META_PIXEL_ID;
const NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID;

export const metadata = {
  metadataBase: new URL('https://main.d27chn4kpnw0w3.amplifyapp.com'),
  title: {
    default: "Lumionix - KOMET Camera Trigger",
    template: "%s | Lumionix"
  },
  description: "KOMET - A revolutionary camera trigger for high-speed photography, lightning capture, and advanced timelapse. Perfect for DSLR and mirrorless cameras.",
  keywords: [
    "KOMET",
    "Lumionix",
    "Camera Trigger",
    "Photography",
    "High-Speed Capture",
    "Lightning Photography",
    "Timelapse",
    "Wireless Flash",
    "DSLR",
    "Mirrorless",
    "Camera Gear",
    "Photography Equipment"
  ],
  authors: [{ name: "Lumionix", url: "https://main.d27chn4kpnw0w3.amplifyapp.com" }],
  creator: "Lumionix",
  publisher: "Lumionix",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/assets/Favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/Favicon.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/assets/Favicon.png", sizes: "180x180", type: "image/png" },
      { url: "/assets/Favicon.png", sizes: "152x152", type: "image/png" }
    ],
    other: [
      { rel: 'mask-icon', url: '/assets/Favicon.png', color: '#000000' }
    ]
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://main.d27chn4kpnw0w3.amplifyapp.com",
    siteName: "Lumionix - KOMET Camera Trigger",
    title: "KOMET Camera Trigger - Advanced Photography Tools by Lumionix",
    description: "KOMET - A revolutionary camera trigger for high-speed photography, lightning capture, and advanced timelapse. Perfect for DSLR and mirrorless cameras.",
    images: [
      {
        url: "https://main.d27chn4kpnw0w3.amplifyapp.com/assets/products/komet/cart/Cart_Bundle_Basic.webp",
        width: 1200,
        height: 630,
        alt: "KOMET Camera Trigger by Lumionix",
        type: "image/jpeg",
      },
      {
        url: "https://main.d27chn4kpnw0w3.amplifyapp.com/assets/products/komet/Hero_Logo.webp",
        width: 1200,
        height: 630,
        alt: "Lumionix Logo",
        type: "image/webp",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOMET Camera Trigger - Advanced Photography Tools",
    description: "KOMET - A revolutionary camera trigger for high-speed photography, lightning capture, and advanced timelapse. Perfect for DSLR and mirrorless cameras.",
    site: "@lumionix",
    creator: "@lumionix",
    images: [
      {
        url: "https://main.d27chn4kpnw0w3.amplifyapp.com/assets/products/komet/cart/Cart_Bundle_Basic.webp",
        width: 1200,
        height: 630,
        alt: "KOMET Camera Trigger by Lumionix",
      }
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: {
      'facebook-domain-verification': process.env.NEXT_PUBLIC_FB_DOMAIN_VERIFICATION,
    },
  },
  alternates: {
    canonical: 'https://main.d27chn4kpnw0w3.amplifyapp.com',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#000000" />
        <meta property="og:image:secure_url" content="https://main.d27chn4kpnw0w3.amplifyapp.com/assets/products/komet/cart/Cart_Bundle_Basic.webp" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:domain" content="main.d27chn4kpnw0w3.amplifyapp.com" />
        <meta name="twitter:url" content="https://main.d27chn4kpnw0w3.amplifyapp.com" />
        <link rel="canonical" href="https://main.d27chn4kpnw0w3.amplifyapp.com" />
      </head>
      <body suppressHydrationWarning>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}

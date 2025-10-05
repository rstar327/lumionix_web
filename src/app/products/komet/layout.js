export const metadata = {
  title: "KOMET Camera Trigger | Lumionix",
  description:
    "KOMET is a professional-grade camera trigger by Lumionix featuring High-Speed Capture, Wireless Flash, Timelapse, Remote Control, File Management, and more. Perfect for photographers and creatives who demand precision.",
  keywords: [
    "KOMET camera trigger",
    "Lumionix KOMET",
    "high speed camera trigger",
    "timelapse camera tool",
    "wireless flash controller",
    "photography accessories",
    "camera automation",
  ],
  robots: "index, follow",
  openGraph: {
    title: "KOMET Camera Trigger | Lumionix",
    description:
      "Capture with precision. KOMET by Lumionix is the ultimate tool for high-speed photography, timelapse, remote control, and wireless flash.",
    images: [
      {
        url: "../../../public/assets/plans/Cart_Image-Essential.webp", // Note for designer or dev -- Images for this tag must be added in future
        width: 1200,
        height: 630,
        alt: "KOMET Camera Trigger Product Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOMET Camera Trigger | Lumionix",
    description:
      "Capture with precision. KOMET is the ultimate camera trigger for professionals.",
    images: [
      "../../../public/assets/plans/Cart_Image-Essential.webp", // Note for designer or dev -- Images for this tag must be added in future
    ],
  },
};
export default function KometLayout({ children }) {
  return <div className="min-h-screen bg-black">{children}</div>;
}

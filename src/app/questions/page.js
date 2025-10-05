"use client";
import React, { useState } from "react";
import Image from "next/image";
import Footer from "../../components/Footer";

const FAQS = [
  {
    id: 1,
    Question: "What is KOMET Camera Trigger?",
    Answer:
      "In simple terms, KOMET is a camera trigger system. KOMET Camera Trigger is a professional-grade camera triggering device designed for high-speed photography, time-lapse, and remote shooting. It helps photographers capture precise moments using various sensors and triggers.",
    Category: "General",
    Order: 1,
  },
  {
    id: 2,
    Question:
      "What is the capacity of KOMET's battery, and how long does it last?",
    Answer:
      "KOMET is equipped with a 3500 mAh battery, providing a typical 6-8 hours of runtime. However, the actual battery life varies based on environmental conditions and usage patterns. Certain features, particularly those related to file transfer, can be more power-intensive. If you are a Timelapse shooter, we recommend having a charging plan in place. You can charge KOMET via the USB-C port while it is in use.",
    Category: "Technical",
    Order: 2,
  },
  {
    id: 3,
    Question: "Which cameras are compatible with KOMET?",
    Answer:
      "KOMET primarily supports Canon, Nikon, and popular Sony Alpha series, and Fujifilm. However, we're actively working on making it compatible with more camera models, and there are additional models in the pipeline. For specific details, please visit our 'Compatibility section'.",
    Category: "Compatibility",
    Order: 3,
  },
  {
    id: 4,
    Question: "How do I update the firmware?",
    Answer:
      "Firmware updates can be performed through the KOMET mobile app. Simply connect your device to the app, go to Settings > Device Info, and check for available updates. The process takes less than 5 minutes, and your device should not be turned off during the update. KOMET also has a USB DFU for patch updates, where you simply connect KOMET to your PC and Copy the firmware file onto the mass storage drive.",
    Category: "Technical",
    Order: 4,
  },
  {
    id: 5,
    Question: "What's the maximum wireless range?",
    Answer:
      "The KOMET Camera Trigger has a wireless range of up to 100 meters (328 feet) in optimal conditions. However, actual range may vary depending on environmental factors, obstacles, and interference from other devices.",
    Category: "Technical",
    Order: 5,
  },
  {
    id: 6,
    Question: "Is KOMET weather-resistant?",
    Answer:
      "Yes, KOMET has an IP54 rating, making it resistant to dust and water splashes. However, it's not fully waterproof and should be protected from heavy rain or submersion.",
    Category: "Technical",
    Order: 6,
  },
  {
    id: 7,
    Question: "What's included in the package?",
    Answer:
      "We offer four types of rewards: KOMET Solo, Basic, Essential, and Ultimate. <br>All packages will include the KOMET-TR device, 1 USB Type-C Camera Cable, and 1 USB Type-C Charging Cable. <br>The number of KOMET-RC Receivers will vary depending on the reward type. The Solo package does not include a Receiver, while the Basic, Essential, and Ultimate kits will have one, two, and four receiver pieces, respectively.",
    Category: "General",
    Order: 7,
  },
  {
    id: 8,
    Question: "Which phones are compatible with the KOMET mobile app?",
    Answer:
      "The KOMET mobile app is compatible with all smartphones running Android 12.0 or above and iOS 13 or above",
    Category: "Compatibility",
    Order: 8,
  },
  {
    id: 9,
    Question: "What are the features of KOMET?",
    Answer:
      "Well, we aim to keep things straightforward. We have only five core features: Camera Remote, Timelapse, High-Speed Capture, Wireless Flash Trigger, and File Manager. But these core features unlock countless possibilities.",
    Category: "General",
    Order: 9,
  },
  {
    id: 10,
    Question: "My camera model is grayed-out (in the pipeline).",
    Answer:
      "If your camera model is grayed-out, it means it's currently in our development pipeline.",
    Category: "Compatibility",
    Order: 10,
  },
  {
    id: 11,
    Question: "What should I do if my camera isn't on the compatibility list?",
    Answer:
      "Firstly, we apologize for the inconvenience of not finding your model on our list. Compatibility has been one of the most significant challenges in KOMET's journey. If your camera model falls under our target brands, including Canon, Nikon, Sony, and Fuji, but is not listed, please contact us and we will investigate the possibilities and promptly respond to your inquiry.",
    Category: "Compatibility",
    Order: 11,
  },
  {
    id: 12,
    Question: "Can I use the KOMET app on tablets?",
    Answer:
      "The KOMET app has a responsive design and can be used on tablets or iPads. However, please note that its user interface is not fully optimized for such use.",
    Category: "Compatibility",
    Order: 12,
  },
  {
    id: 13,
    Question:
      "Does the KOMET app support languages other than English, such as German or French?",
    Answer:
      "Unfortunately, at present, our software user interface is only available in English. The option for multiple languages may be considered in the future.",
    Category: "Support",
    Order: 13,
  },
  {
    id: 14,
    Question: "Will there be more software/firmware updates in the future?",
    Answer:
      "Yes, definitely. It will be an ongoing process to make KOMET more meaningful in your life by optimizing performance and expanding camera compatibility.",
    Category: "Support",
    Order: 14,
  },
  {
    id: 15,
    Question: "Can I use the KOMET without my smartphone?",
    Answer:
      "Yes, you can. KOMET's onboard AMOLED touchscreen allows you to access almost all the features, except for the Camera remote, Distance-Lapse, Geo-Tagging, and File Manager.",
    Category: "General",
    Order: 15,
  },
  {
    id: 16,
    Question: "Why do I need a smartphone for Distance-Lapse or Geo-Tagging?",
    Answer:
      "KOMET relies on the GPS coordinates of smartphones for Distance-Lapse or Geo-Tagging. Currently, both features are under development and will be released soon.",
    Category: "Technical",
    Order: 16,
  },
  {
    id: 17,
    Question:
      "Does my phone with the app need to remain on and connected during a Timelapse?",
    Answer:
      "No, you can close the app after you've set and started your Timelapse. When you reconnect the app later, it will immediately display the current Timelapse progress screen.",
    Category: "Technical",
    Order: 17,
  },
  {
    id: 18,
    Question:
      "Does the KOMET mobile app require an internet connection to run?",
    Answer:
      "The KOMET mobile app connects with the KOMET device via local WiFi. If you want to share photos from the KOMET app's gallery, you'll need an internet connection by enabling mobile data. For Firmware updates, you will need to download the update on your app from our server before connecting to KOMET.",
    Category: "Technical",
    Order: 18,
  },
  {
    id: 19,
    Question:
      "Does KOMET use Bluetooth or Wi-Fi to connect with the smartphone?",
    Answer:
      "KOMET uses Wi-Fi to connect with your smartphone. However, the wireless module inside is a combination of Bluetooth and Wi-Fi, although we are not currently utilizing the Bluetooth radio, it may be a potential area for future exploration.",
    Category: "Technical",
    Order: 19,
  },
  {
    id: 20,
    Question: "What is the purpose of the AUX port?",
    Answer:
      "KOMET has two AUX ports, which are 2.5mm TRS jacks. These can be used for cable release, wired flash (PC-Sync), and potential future motion control interfaces",
    Category: "Technical",
    Order: 20,
  },
  {
    id: 21,
    Question:
      "Do I require any additional sensors or kits to use KOMET's functions?",
    Answer:
      "In most cases, no additional sensors or kits are needed. However, if you plan to use the Laser trigger mode, you will need an external laser pointer.",
    Category: "Technical",
    Order: 21,
  },
  {
    id: 22,
    Question: "Is KOMET waterproof?",
    Answer:
      "No, KOMET is not waterproof. The enclosure is made of injection-molded high-quality ABS plastic with an IPX0 rating. Since there is an AMOLED display on the top, it's recommended to keep it dry.",
    Category: "Technical",
    Order: 22,
  },
  {
    id: 23,
    Question: "How long does it take to charge the KOMET?",
    Answer: "KOMET can be fully charged in less than 3 hours.",
    Category: "Technical",
    Order: 23,
  },
  {
    id: 24,
    Question: "Can I charge my camera from KOMET?",
    Answer:
      "It's possible! KOMET's USB-C charging ports supply 5VDC, so if your camera supports USB charging, this may work, especially for cameras like Sony. However, we recommend disabling charging over USB in your camera before using KOMET.",
    Category: "Technical",
    Order: 24,
  },
  {
    id: 25,
    Question: "How do I choose my camera's USB cable?",
    Answer:
      "You will get one free Type C to Type C USB cable included in the box with KOMET and if you require any different type of cable, you can purchase additional cable for your camera's USB cable from the website when you order. ",
    Category: "Support",
    Order: 25,
  },
  {
    id: 26,
    Question: "What about Shipping?",
    Answer:
      "We ship worldwide. The shipping cost will vary depending on the delivery destination.",
    Category: "General",
    Order: 26,
  },
];

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Extract unique categories
  const categories = ["All", ...new Set(FAQS.map((faq) => faq.Category))];

  // Filter FAQs based on selected category
  const filteredFaqs =
    selectedCategory === "All"
      ? FAQS
      : FAQS.filter((faq) => faq.Category === selectedCategory);

  return (
    <main className="min-h-screen pt-24 bg-black">
      {/* Hero Section */}
      <div className="relative">
        {/* Background Image */}
        <div className="absolute inset-0 h-[40vh]">
          <Image
            src="/assets/video_fallback/KOMET_Hero_Fallback.webp"
            alt="FAQ Background"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative h-[40vh] flex flex-col items-center justify-center text-white">
          <h1 className="mb-4 max-sm:text-center max-sm:text-3xl text-4xl font-bold md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="max-w-2xl px-4 text-lg text-center text-gray-300">
            Find answers to common questions about KOMET Camera Trigger
          </p>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="mb-8">
          {/* Desktop: Original flex-wrap layout */}
          <div className="hidden md:flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category
                    ? "bg-[#3498DB] text-white"
                    : "bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Mobile: Horizontal scrollable slider - Users can slide left/right to select tabs */}
          <div className="md:hidden">
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap flex-shrink-0 transition-colors ${
                    selectedCategory === category
                      ? "bg-[#3498DB] text-white"
                      : "bg-white/5 text-gray-300 hover:bg-white/10"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-6">
          {filteredFaqs.map((faq) => (
            <div
              key={faq.id}
              className="p-6 rounded-lg bg-white/5 backdrop-blur-sm"
            >
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl font-bold text-white">{faq.Question}</h2>
                <span className="px-3 py-1 rounded-full text-sm bg-[#4299ff]/10 text-[#4299ff]">
                  {faq.Category}
                </span>
              </div>
              <p className="text-gray-300 whitespace-pre-line">{faq.Answer}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}

"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import PageWrapper from "../../components/PageWrapper";

const Footer = dynamic(() => import("../../components/Footer"), {
  ssr: false,
});
/*const SUPPORT_ARTICLES = [
  {
    id: 1,
    Title: "Getting Started with KOMET",
    Category: "Setup",
    createdAt: "2024-01-15",
    Content: `
## Initial Setup

1. Charge your KOMET device using the provided USB-C cable
2. Download the KOMET mobile app from your device's app store
3. Turn on your KOMET device and follow the in-app pairing instructions

## Basic Configuration

- Connect your camera using the appropriate cable
- Test the connection by taking a test shot
- Adjust the trigger sensitivity if needed

For more detailed instructions, please refer to our [documentation](/docs).
    `,
  },
  {
    id: 2,
    Title: "Troubleshooting Connection Issues",
    Category: "Troubleshooting",
    createdAt: "2024-01-16",
    Content: `
## Common Connection Problems

1. **Device Not Detected**
   - Ensure Bluetooth is enabled on your mobile device
   - Try restarting both the KOMET device and your phone
   - Make sure the KOMET device is charged

2. **Camera Not Responding**
   - Check if the camera cable is properly connected
   - Verify camera settings (USB connection mode)
   - Try a different USB port on your camera

3. **App Connection Drops**
   - Update to the latest app version
   - Check if the KOMET firmware is up to date
   - Keep your phone close to the KOMET device
    `,
  },
  {
    id: 3,
    Title: "Battery Life Optimization",
    Category: "Maintenance",
    createdAt: "2024-01-17",
    Content: `
## Maximizing Battery Life

1. **Power Management**
   - Turn off the device when not in use
   - Use sleep mode for short breaks
   - Keep firmware updated for latest power optimizations

2. **Charging Best Practices**
   - Use the provided USB-C cable
   - Charge fully before long shooting sessions
   - Avoid extreme temperatures while charging

3. **Battery Health**
   - Regular charging is better than deep discharge
   - Store at around 50% charge for long periods
   - Replace battery if runtime significantly decreases
    `,
  },
];*/

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
};

function SupportPageContent() {
  return (
    <main className="min-h-screen pt-24 bg-black">
      {/* Hero Section */}
      <div className="relative">
        {/* Background Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 h-[40vh]"
        >
          <Image
            src="/assets/video_fallback/KOMET_Hero_Fallback.webp"
            alt="Support Background"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute inset-0 bg-black/50"
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative h-[40vh] flex flex-col items-center justify-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: 0.2,
            }}
            className="mb-4 text-4xl font-bold md:text-5xl"
          >
            Support Center
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: 0.4,
            }}
            className="max-w-2xl px-4 text-lg text-center text-gray-300"
          >
            We're here to help you get the most out of your KOMET Camera Trigger
          </motion.p>
        </div>
      </div>

      {/* Support Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 py-12 mx-auto max-w-7xl"
      >
        <motion.div variants={container} className="grid gap-8">
          {/* Quick Links Section */}
          <div className="grid grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
            {/* FAQ Link */}
            <motion.div
              variants={item}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="p-6 rounded-lg bg-white/5 backdrop-blur-sm transform-gpu"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="h-12 w-12 bg-[#4299ff]/10 rounded-lg flex items-center justify-center mb-4"
              >
                <svg
                  className="w-6 h-6 text-[#4299ff]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </motion.div>
              <h3 className="mb-4 text-xl font-bold text-white">
                Common Questions
              </h3>
              <p className="mb-6 text-gray-300">
                Find answers to frequently asked questions about KOMET
              </p>
              <Link
                href="/questions"
                className="text-[#4299ff] hover:text-[#3182f6] transition-colors inline-flex items-center group"
              >
                View Questions
                <motion.svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </motion.svg>
              </Link>
            </motion.div>

            {/* Documentation Link */}
            <motion.div
              variants={item}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="p-6 rounded-lg bg-white/5 backdrop-blur-sm transform-gpu"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="h-12 w-12 bg-[#4299ff]/10 rounded-lg flex items-center justify-center mb-4"
              >
                <svg
                  className="w-6 h-6 text-[#4299ff]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </motion.div>
              <h3 className="mb-4 text-xl font-bold text-white">
                Documentation
              </h3>
              <p className="mb-6 text-gray-300">
                Detailed guides and technical documentation
              </p>
              <Link
                href="https://docs.lumionix.com"
                className="text-[#4299ff] hover:text-[#3182f6] transition-colors inline-flex items-center group"
              >
                View Docs
                <motion.svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </motion.svg>
              </Link>
            </motion.div>

            {/* Compatibility Link */}
            <motion.div
              variants={item}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="p-6 rounded-lg bg-white/5 backdrop-blur-sm transform-gpu"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="h-12 w-12 bg-[#4299ff]/10 rounded-lg flex items-center justify-center mb-4"
              >
                <svg
                  className="w-6 h-6 text-[#4299ff]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </motion.div>
              <h3 className="mb-4 text-xl font-bold text-white">
                Compatibility
              </h3>
              <p className="mb-6 text-gray-300">
                Does KOMET support my specific camera model?
              </p>
              <Link
                href="/compatibility"
                className="text-[#4299ff] hover:text-[#3182f6] transition-colors inline-flex items-center group"
              >
                View Compatibility
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <Footer />
    </main>
  );
}

export default function SupportPageWrapper(props) {
  return (
    <PageWrapper>
      <SupportPageContent {...props} />
    </PageWrapper>
  );
}

"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const Newsletter = () => {
  // Temporarily disabled
  return null;

  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 10000); // 10 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = () => {
    if (!email) return;
    // Here you would typically handle the email submission

    // Smoothly hide the newsletter
    setIsVisible(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-gradient-to-br from-[#111] to-black rounded-2xl overflow-hidden w-[800px] mx-4 relative border border-white/10">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors z-50 w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20"
        >
          ×
        </button>

        {/* Background Image with Overlay */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/assets/video_fallback/High-Speed_Video_Fallback.webp"
            alt="Background"
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Content */}
        <div className="relative p-12 flex flex-col items-center text-center">
          {/* Logo */}
          <div className="mb-6 relative w-[200px] h-[40px]">
            <Image
              src="/assets/products/komet/LUMIONIX_Logo_Thin_Lite.png"
              alt="LUMIONIX"
              fill
              className="object-contain"
              unoptimized
            />
          </div>

          {/* KOMET Logo */}
          <div className="mb-8 relative w-[240px] h-[60px]">
            <Image
              src="/assets/products/komet/KOMET.png"
              alt="KOMET"
              fill
              className="object-contain brightness-200"
              unoptimized
            />
          </div>

          <h2 className="text-white text-2xl font-bold mb-3">
            Join Our Newsletter
          </h2>
          <p className="text-gray-400 mb-8 max-w-md">
            Stay updated with the latest news, product updates, and exclusive
            offers from LUMIONIX.
          </p>

          <div className="w-full max-w-md space-y-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Your email address"
                className="w-full px-6 py-3 bg-white/5 border border-white/10 rounded-full focus:outline-none focus:border-[#4299ff] text-white placeholder-gray-500 pr-36"
              />
              <button
                onClick={handleSubmit}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#4299ff] text-white px-6 py-2 rounded-full hover:bg-[#3182f6] transition-colors font-bold italic"
              >
                JOIN NOW
              </button>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-6">
            By subscribing, you agree to our Privacy Policy and consent to
            receive updates from LUMIONIX.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;

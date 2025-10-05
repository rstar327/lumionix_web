"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ParallaxBackground from "./ParallaxBackground";
import { motion, useScroll, useTransform } from "framer-motion";

const GalleryShareSection = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isIPadPro, setIsIPadPro] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 700);
      // Check specifically for iPad Pro (1024px width)
      setIsIPadPro(width >= 1023 && width <= 1200);
    };
    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  // --- Parallax for Hero Section (EXACTLY like RemoteControlSection) ---
  const heroRef = useRef(null);
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowHeight(window.innerHeight);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end end"],
  });


  const scale = useTransform(scrollYProgress, [0, 0.3], [0.5, 1.01]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.28, 0.3], [40, 5, 0]);
  const gradientHeight = useTransform(scrollYProgress, [0.3, 0.7], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.5, 0.9], [30, 0]);


  return (
    <section
      ref={heroRef}
      className="relative w-full text-white"
      style={{
        height: windowHeight ? `${windowHeight * 2}px` : "200vh",
      }}
    >
      {/* Sticky inner for pinning effect */}
      <div
        className={`sticky top-0 w-full overflow-hidden ${
          isIPadPro 
            ? "h-screen" 
            : "h-[580px] md:h-[680px] lg:h-screen"
        }`}
        style={{ zIndex: 10 }}
      >
        {/* Parallax image */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <motion.div
            className="absolute inset-0 origin-center flex items-center justify-center"
            style={{ scale }}
          >
            <motion.div
              className="w-full h-full relative overflow-hidden"
              style={{ borderRadius }}
            >
              <Image
                src={
                  isMobile || isIPadPro
                    ? "/assets/products/komet/Gallery_Share_Mobile.webp"
                    : "/assets/products/komet/Gallery_Share_Desktop.webp"
                }
                alt="Gallery and Share"
                fill
                className="object-cover opacity-60"
                priority
                unoptimized
              />
            </motion.div>
          </motion.div>
        </div>
        {/* Gradient overlay */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent w-full"
          style={{ height: gradientHeight }}
        />
        {/* Text */}
        <motion.div
          className="absolute bottom-[35%] sm:bottom-[30%] md:bottom-[25%] lg:bottom-[40%] right-0 z-10 w-full px-3 sm:px-6 md:px-10 xl:px-[210px]"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2 className="text-hd1 opacity-50 font-extrabold leading-tight text-right max-sm:text-center max-md:text-hd2 text-white sm:text-5xl md:text-6xl lg:text-hd1">
            Share your story,
            <br />
            anytime, anywhere
          </h2>
        </motion.div>
      </div>
    </section>


  );
};

export default GalleryShareSection;
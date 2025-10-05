"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const FileManagerSection = () => {
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowHeight(window.innerHeight);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  // Animation phases: 0-0.5 image grows, 0.5-0.8 gradient, 0.8-1 text
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.5, 1.01]);
  
  // Dynamic border radius based on scale - starts at 40px and decreases to 0px as scale approaches 1
  const borderRadius = useTransform(scrollYProgress, [0, 0.28, 0.3], [40, 5, 0]);
  
  const gradientHeight = useTransform(scrollYProgress, [0.3, 0.7], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.5, 0.9], [30, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full text-white"
      style={{ height: windowHeight ? `${windowHeight * 2}px` : "200vh" }}
    >
      {/* Sticky inner for pinning effect */}
      <div
        className="sticky top-0 h-[580px] md:h-screen w-full overflow-hidden"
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
                src={isMobile ? "/assets/products/komet/File_Mobile.webp" : "/assets/products/komet/File_Desktop.webp"}
                alt="File Manager"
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
          className="absolute bottom-[40%] right-0 z-10 w-full px-3 sm:px-10 xl:px-[210px]"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2 className="text-hd1 opacity-50 font-extrabold leading-tight text-right max-sm:text-center max-md:text-hd2 text-white">
            Backup your
            <br />
            photos
            <br />
            <span className="italic">On-The-Go</span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
};

export default FileManagerSection;
"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const RemoteControlSection = () => {
  const sectionRef = useRef(null);
  const [windowHeight, setWindowHeight] = useState(0);

  // Get window height for responsive pinning
  useEffect(() => {
    const handleResize = () => setWindowHeight(window.innerHeight);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Use a more aggressive start offset to trigger animation earlier
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  // Animation phases adjusted to start earlier:
  // 0-0.3: Image scales up (parallax) - starts as soon as section enters viewport
  // 0.3-0.7: Gradient rises
  // 0.7-1: Text appears

  // Image scale (parallax) - starts immediately when section enters viewport
  const scale = useTransform(scrollYProgress, [0, 0.3], [0.5, 1.01]);// Dynamic border radius based on scale - starts at 40px and decreases to 0px as scale approaches 1
  const borderRadius = useTransform(scrollYProgress, [0, 0.28, 0.3], [40, 5, 0]);

  // Gradient height
  const gradientHeight = useTransform(scrollYProgress, [0.3, 0.7], ["0%", "40%"]);

  // Text
  const textOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.5, 0.9], [30, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: windowHeight ? `${windowHeight * 2}px` : "200vh" }}
    >
      {/* Sticky inner for pinning effect */}
      <div
        className="sticky top-0 h-[580px] md:h-screen w-full overflow-hidden bg-black"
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
                src="/assets/products/komet/App_Control_Desktop.webp"
                alt="KOMET App Control"
                fill
                className="object-cover opacity-75 hidden 2xl:block"
                priority
                unoptimized
              />

<Image
                src="/assets/products/komet/App_Control_Mobile.webp"
                alt="KOMET App Control"
                fill
                className="object-cover opacity-75 xl:hidden block"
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
          <h2 className="text-hd1 font-extrabold opacity-50 leading-tight text-right max-sm:text-center max-md:text-hd2 text-white">
            Way more than
            <br />
            a remote
          </h2>
        </motion.div>
      </div>
    </section>
  );
};

export default RemoteControlSection;
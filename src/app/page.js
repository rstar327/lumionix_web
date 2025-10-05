"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Footer from "../components/Footer";
import Newsletter from "../components/Newsletter";
import PlayButton from "../components/PlayButton";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoKey, setVideoKey] = useState(0);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  const handleCloseVideo = () => {
    setIsPlaying(false);
    // Force iframe to reload when reopened by changing the key
    setVideoKey(prev => prev + 1);
  };

  return (
    <>
      <main className="min-h-screen bg-black flex flex-col">
        <Newsletter />
        <div className="flex-1 relative">
          <div className="h-screen relative">
            <div className={`absolute inset-0 ${isPlaying ? 'flex items-center justify-center px-4' : ''}`}>
              {!isPlaying ? (
                <>
                {/* Desktop Video Background - unchanged */}
                <div className="relative w-screen h-full mt-10 md:mt-0 hidden md:block">
                  <video
                    src="https://dxfi94qdu4qca.cloudfront.net/Lumionix_Web/Komet/KOMET_Product_Web_BG.mp4"
                    className="absolute top-1/2 left-1/2 min-w-[100%] min-h-[100%] h-[100%] transform -translate-x-1/2 -translate-y-1/2 object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
                
                {/* Mobile Video Background - 3:2 aspect ratio */}
                <div className="relative w-full h-full mt-10 md:mt-0 md:hidden">
                  <video
                    src="https://lumionixbucket.s3.us-east-1.amazonaws.com/Lumionix_Web/Komet/KOMET_Product_Web_BG.mp4"
                    className="absolute top-1/2 left-1/2 w-full h-full transform -translate-x-1/2 -translate-y-1/2 object-cover"
                    style={{
                      aspectRatio: '3/2',
                      objectPosition: 'center'
                    }}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
                
                  {/* <div className="relative w-full h-full">
                    <iframe
                      src="https://player.vimeo.com/video/853267150?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1"
                      className="absolute top-1/2 left-1/2 min-w-[100%] min-h-[56.25vw] h-[56.25vw] transform -translate-x-1/2 -translate-y-1/2"
                      style={{ objectFit: "cover" }}
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div> */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0 bg-black"
                  />
                </>
              ) : (
                <div className="w-full max-w-[1200px] aspect-video relative">
                  <iframe
                    key={videoKey}
                    src="https://www.youtube.com/embed/OCKNmdWyXnA?autoplay=1&mute=0&controls=1&rel=0&playsinline=1&enablejsapi=1"
                    title="KOMET Video"
                    className="absolute inset-0 w-full h-full rounded-[20px]"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                  {/* Close Button */}
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    onClick={handleCloseVideo}
                    className="absolute -top-4 -right-4 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group border border-white/20"
                    aria-label="Close video"
                  >
                    <X 
                      size={24} 
                      className="text-white group-hover:scale-110 transition-transform duration-200" 
                    />
                  </motion.button>
                </div>
              )}
            </div>

            <div className={`relative z-20 h-full flex flex-col items-center justify-center text-center pt-20 text-white px-4 ${isPlaying ? 'pointer-events-none' : ''}`}>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isPlaying ? 0 : 1, y: 0 }}
                transition={{ duration: isPlaying ? 0.2 : 0.6, delay: isPlaying ? 0 : 0.2 }}
                className="text-[18px] sm:text-[20px] md:text-[24px] mb-2 italic tracking-wider font-montserrat font-bold"
              >
                INTRODUCING
              </motion.p>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: isPlaying ? 0 : 1, scale: 1 }}
                transition={{
                  duration: isPlaying ? 0.2 : 0.8,
                  delay: isPlaying ? 0 : 0.4,
                  type: "spring",
                  stiffness: 100,
                }}
                className="mb-3 relative w-[200px] h-[50px] sm:w-[240px] sm:h-[60px] md:w-[280px] md:h-[70px]"
              >
                <Image
                  src="/assets/products/komet/KOMET.png"
                  alt="KOMET"
                  fill
                  className="object-contain brightness-200"
                  priority
                  unoptimized
                />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isPlaying ? 0 : 1, y: 0 }}
                transition={{ duration: isPlaying ? 0.2 : 0.6, delay: isPlaying ? 0 : 0.6 }}
                className="text-2xl sm:text-3xl md:text-4xl mb-6 md:mb-8 font-montserrat italic font-italick tracking-wider font-bold px-4"
              >
                A CAMERA TRIGGER REDEFINED
              </motion.h2>

              {!isPlaying && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="mt-12 md:mt-20 w-[100px] h-[100px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] flex items-center justify-center"
                >
                  <PlayButton onClick={handlePlayClick} />
                </motion.div>
              )}

              {!isPlaying && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex justify-center"
              >
                <Link
                  href="/products/komet"
                  className="bg-[#3498DB] text-white px-6 sm:px-8 md:px-10 py-2 sm:py-3 rounded-lg text-base sm:text-lg font-semibold italic hover:bg-[#2E86C1] transition-all hover:scale-105 duration-300 mt-12 md:mt-20 font-montserrat inline-block"
                >
                  Order Now!
                </Link>
              </motion.div>
              )}

            </div>
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}

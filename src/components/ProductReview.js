"use client";
import Image from "next/image";
import PlayButton from "./PlayButton";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

export default function ProductReview() {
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
    <section className="py-10 bg-black">
      <div className="px-4 mx-auto max-w-[800px] xl:max-w-[1500px]">
        <div className="mb-16 text-center">
          <h2 className="mb-3 text-hd2 max-sm:text-hd3 italic font-bold text-white">
            Integrated, Smart, Versatile
          </h2>
          <p className="text-p1 max-sm:text-p2 text-gray-400">See it in Action!</p>
        </div>

                 <div className="flex flex-col items-center w-full max-w-[1200px] mx-auto">
                     {/* Video Section that switches between thumbnail and actual video */}
           <div className="relative w-full mb-12 max-sm:h-[50vh] bg-black aspect-video rounded-[20px] flex items-center justify-center">
            {!isPlaying ? (
              <>
                <Image
                  src="/assets/products/komet/KS-Video_Thumb_Desktop.webp"
                  alt="KOMET Video Thumbnail"
                  fill
                  className="object-cover opacity-50 rounded-[20px]"
                  priority
                  unoptimized
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <PlayButton onClick={handlePlayClick} />
                  <span className="text-white text-[30px] mt-4 font-bold">Watch Video</span>
                </div>
              </>
            ) : (
              <iframe
                src="https://www.youtube.com/embed/17i9z73s4Pc?autoplay=1&mute=0&controls=1&rel=0&playsinline=1&enablejsapi=1"
                title="KOMET Video"
                className="absolute inset-0 w-full h-full rounded-[20px]"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            )}
                         {/* Close Button - Only visible when video is playing */}
             {isPlaying && (
               <motion.button
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.3, delay: 0.5 }}
                 onClick={handleCloseVideo}
                 className="absolute -top-4 -right-4 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group border border-white/20"
                 aria-label="Close video"
               >
                 <X 
                   size={24} 
                   className="text-white group-hover:scale-110 transition-transform duration-200" 
                 />
               </motion.button>
             )}
          </div>
        </div>
      </div>
    </section>
  );
}

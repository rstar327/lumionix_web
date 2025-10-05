"use client";
import { useState, useCallback, useEffect } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { motion } from "framer-motion";
import ParallaxBackground from "./ParallaxBackground";

const TestimonialsSection = () => {
  const testimonials = [
    "https://www.youtube.com/embed/ukqZdDNcZs4",
    "https://www.youtube.com/embed/ibKMjZb9dro",
    "https://www.youtube.com/embed/69G7GDRCHAo",
    "https://www.youtube.com/embed/mMDVj7Qp6rg",
    "https://www.youtube.com/embed/3ykZTF0cY1U",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024); // Changed from 768 to 1024
    };

    // Initial check
    checkMobile();

    // Add resize listener
    window.addEventListener("resize", checkMobile);

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      isMobile
        ? Math.min(prevIndex + 1, testimonials.length - 1)
        : Math.min(prevIndex + 1, testimonials.length - 3)
    );
  }, [testimonials.length, isMobile]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  }, []);

  return (
    <section className="mx-auto">
      {/* Reviews Section */}
      <div className="py-12 md:py-24 max-w-[1800px] mx-auto bg-black min-h-[500px] md:h-[calc((640/751)*100vw)] md:max-h-[640px] flex flex-col justify-start md:justify-center">
        <div className="">
          <h2 className="mb-8 md:mb-16 max-sm:text-hd3 text-hd2 font-bold text-center text-white">
            Hear What Others Say
          </h2>

          {/* Desktop Layout */}
          <div className="relative hidden md:block px-3 sm:px-10 lg:px-10 xl:px-40">
            <div className="relative overflow-hidden">
              <div
                className="flex gap-6 transition-transform duration-500"
                style={{
                  transform: `translateX(-${currentIndex * (33.33 + 1.5)}%)`,
                }}
              >
                {testimonials.map((video, index) => (
                  <div key={index} className="flex-shrink-0" style={{ width: `calc(33.333333% - 16px)` }}>
                    <div className="relative overflow-hidden bg-gray-900 aspect-video rounded-[20px]">
                      <iframe
                        src={video}
                        title={`Review video ${index + 1}`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Navigation Buttons */}
            <div className="flex justify-between mt-8 px-4">
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className="p-3 text-white transition-all border rounded-full bg-black/50 backdrop-blur border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/70 group"
              >
                <IoChevronBack
                  size={24}
                  className="group-hover:-translate-x-0.5 transition-transform"
                />
              </button>
              <button
                onClick={nextSlide}
                disabled={currentIndex >= testimonials.length - 3}
                className="p-3 text-white transition-all border rounded-full bg-black/50 backdrop-blur border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/70 group"
              >
                <IoChevronForward
                  size={24}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="block md:hidden">
            <div className="relative overflow-hidden bg-gray-900 aspect-video rounded-xl mb-6">
              <iframe
                src={testimonials[currentIndex]}
                title={`Review video ${currentIndex + 1}`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Mobile Navigation */}
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className="p-3 text-white transition-all border rounded-full bg-black/50 backdrop-blur border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/70 group"
              >
                <IoChevronBack
                  size={24}
                  className="group-hover:-translate-x-0.5 transition-transform"
                />
              </button>
              <button
                onClick={nextSlide}
                disabled={currentIndex >= testimonials.length - 1}
                className="p-3 text-white transition-all border rounded-full bg-black/50 backdrop-blur border-white/10 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-black/70 group"
              >
                <IoChevronForward
                  size={24}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>

            {/* Progress Indicator */}
            <div className="flex justify-center gap-3 mb-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentIndex === index
                      ? "bg-[#4299ff]"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <section className="relative mx-auto px-2 sm:px-6 py-32 text-white bg-black h-[580px] md:h-auto">
        <div className="absolute inset-0 bg-center bg-cover opacity-60" />
        <ParallaxBackground
          src={
            isMobile
              ? "/assets/products/komet/Order_Now_Mobile.webp"
              : "/assets/products/komet/Order_Now_Desktop.webp"
          }
          alt="Coming Soon"
          overlayOpacity={60}
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          <h2 className="mb-32 text-hd1 max-sm:text-hd2 font-bold opacity-50 text-center">
            Can&apos;t wait to get yours?
          </h2>

          <div className="flex flex-col items-center">
            <button
              onClick={scrollToTop}
              className="bg-[#3498DB] text-white px-10 py-3 rounded-lg text-lg font-bold hover:bg-[#2E86C1] transition-colors mb-8"
            >
              Order Now!
            </button>
          </div>
        </div>
      </section>
    </section>
  );
};

export default TestimonialsSection;

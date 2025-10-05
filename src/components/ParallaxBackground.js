"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

const ParallaxBackground = ({
  src,
  alt,
  brightness = 100,
  overlayOpacity = 0,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Initial check
    checkMobile();

    // Add resize listener
    window.addEventListener("resize", checkMobile);

    // Cleanup
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${src})`,
          backgroundAttachment: isMobile ? "scroll" : "fixed",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          filter: brightness !== 100 ? `brightness(${brightness}%)` : "none",
        }}
      >
        {overlayOpacity > 0 && (
          <div className={`absolute inset-0 bg-black/${overlayOpacity}`} />
        )}
      </div>
    </div>
  );
};

export default ParallaxBackground;

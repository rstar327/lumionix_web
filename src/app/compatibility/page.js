"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { rawCameraData } from "@/lib/camera-compatibility";
import Footer from "../../components/Footer";
import Link from "next/link";

// Transform raw camera data into the format we need
const transformCameraData = (rawData) => {
  // Dynamically build brands from raw data
  const brands = {};

  // Process each manufacturer's data
  Object.entries(rawData).forEach(([key, value]) => {
    if (!value.device || !Array.isArray(value.device)) return;

    const manufacturer = value.manufacturer;
    if (!brands[manufacturer]) brands[manufacturer] = [];

    // Process each device
    value.device.forEach((device) => {
      if (device.model === "Generic") return; // Skip generic devices

      // Extract the display name from the full name, removing brand repetition
      let displayName = device.name || device.model;
      
      // Remove brand name from the beginning if it's repeated
      if (displayName && manufacturer) {
        // Handle different formats of brand repetition
        const brandPatterns = [
          new RegExp(`^${manufacturer}\\s*-\\s*`, 'i'), // "Canon - "
          new RegExp(`^${manufacturer}\\s+`, 'i'),     // "Canon "
        ];
        
        for (const pattern of brandPatterns) {
          if (pattern.test(displayName)) {
            displayName = displayName.replace(pattern, '').trim();
            break;
          }
        }
      }

      brands[manufacturer].push({
        model: displayName,
        brand: manufacturer, // Use the manufacturer as the brand name
        specs: {
          USB: device.cable.usb,
          "Shutter Release": device.cable.shutter,
          "Control Ability": {
            "Shutter Speed": device.ability.shutterspeed
              ? "•"
              : device.ability.shutterspeed,
            "F-Stop": device.ability.fstop ? "•" : device.ability.fstop,
            ISO: device.ability.iso ? "•" : device.ability.iso,
            "White Balance": device.ability.whitebalance
              ? "•"
              : device.ability.whitebalance,
            "Image Quality": device.ability.imagequality
              ? "•"
              : device.ability.imagequality,
            "Live-View": device.ability.liveview
              ? "•"
              : device.ability.liveview,
            Gallery: device.ability.gallery ? "•" : device.ability.gallery,
            "Capture Image": device.ability.captureimage
              ? "•"
              : device.ability.captureimage,
            "Capture Bulb": device.ability.capturebulb
              ? "•"
              : device.ability.capturebulb,
            "Battery Level": device.ability.batterylevel
              ? "•"
              : device.ability.batterylevel,
            "Storage Info": device.ability.storageinfo
              ? "•"
              : device.ability.storageinfo,
            // Add any additional ability fields here if needed
            "Capture Video": device.ability.capturevideo,
            Autofocus: device.ability.autofocus,
            "Manual Focus": device.ability.manualfocus,
          },
          // Limitation property removed
        },
      });
    });
  });

  // Sort cameras within each brand
  Object.keys(brands).forEach((brand) => {
    brands[brand].sort((a, b) => a.model.localeCompare(b.model));
  });

  // Remove empty brands (shouldn't happen, but for safety)
  Object.keys(brands).forEach((brand) => {
    if (brands[brand].length === 0) {
      delete brands[brand];
    }
  });

  return brands;
};

// Transform the raw data
const cameraData = transformCameraData(rawCameraData);

// Modal component for displaying camera specifications
const SpecsModal = ({ isOpen, onClose, camera }) => {
  const [showCloseButton, setShowCloseButton] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const scrollContainerRef = useRef(null);

  // Extract data from camera object
  const brand = camera?.brand || "Unknown Brand";
  const model = camera?.model || "Unknown Model";
  const specs = camera?.specs;
  const ability =
    specs && specs["Control Ability"] ? specs["Control Ability"] : {};

  // Function to clean model name for header display (remove any remaining brand repetition)
  const getCleanModelName = (modelName, brandName) => {
    if (!modelName) return "Unknown Model";
    
    let cleanName = modelName;
    if (brandName) {
      // Remove brand name patterns from the beginning
      const brandPatterns = [
        new RegExp(`^${brandName}\\s*-\\s*`, 'i'), // "Canon - "
        new RegExp(`^${brandName}\\s+`, 'i'),     // "Canon "
      ];
      
      for (const pattern of brandPatterns) {
        if (pattern.test(cleanName)) {
          cleanName = cleanName.replace(pattern, '').trim();
          break;
        }
      }
    }
    
    return cleanName;
  };



  // Handle scroll to show/hide close button
  const handleScroll = (e) => {
    const currentScrollTop = e.target.scrollTop;
    
    // Hide button when scrolling down, show when scrolling up
    if (currentScrollTop > lastScrollTop && currentScrollTop > 50) {
      setShowCloseButton(false);
    } else if (currentScrollTop < lastScrollTop || currentScrollTop <= 50) {
      setShowCloseButton(true);
    }
    
    setLastScrollTop(currentScrollTop);
  };

  // Reset button state and scroll position when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setShowCloseButton(true);
      setLastScrollTop(0);
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && camera && (
        <motion.div
          className="fixed inset-0 w-full bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="w-full sm:w-[520px] h-[80%] md:h-[85%] bg-black border border-white/10  rounded-2xl relative">
            <div className="w-[82%] h-full m-auto ">
              {/* <div className=" bg-black py-1 flex items-center w-full justify-center ">
                <span className="text-lg font-bold text-white tracking-wide">
                  {brand && model
                    ? `${brand} | ${model}`
                    : "Camera Information"}
                </span>
              </div> */}

              <div className=" h-[96%] overflow-y-auto scrollbar-hide pt-2" ref={scrollContainerRef} onScroll={handleScroll}>
                 <div className=" bg-black py-2 flex items-center w-full justify-center ">
                <span className="text-lg font-bold text-white tracking-wide">
                  {brand && model
                    ? `${brand} - ${model}`
                    : "Camera Information"}
                </span>
              </div>
                              <div className="border-t-2 h-1 border-[#3498DB]"></div>

                <table className="w-full text-sm bg-[#13181B] mt-4 mx-auto table-fixed">
                  <colgroup>
                    <col className="w-1/2" />
                    <col className="w-1/2" />
                  </colgroup>
                  <tbody>
                    {/* Compatible Cable */}
                    <tr className="bg-[#13181B]">
                      <td
                        colSpan={2}
                        className="text-left text-sm text-gray-400 font-semibold px-6 py-2 border-b border-[#222]"
                      >
                        Compatible Cable
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        USB
                      </td>
                      <td className="px-6 py-2 text-white">
                        {specs?.USB || "N/A"}
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        Shutter Release
                      </td>
                      <td className="px-6 py-2 text-white">
                        {specs?.["Shutter Release"] || "N/A"}
                      </td>
                    </tr>

                    {/* Camera Remote */}
                    <tr className="bg-[#13181B]">
                      <td
                        colSpan={2}
                        className="text-left text-sm text-gray-400 font-semibold px-6 py-2 border-r border-[#222]"
                      >
                        Camera Remote
                      </td>
                    </tr>
                    {Object.entries(ability).map(([label, supported]) => {
                      let display = "";
                      let color = "text-gray-400";
                      if (
                        supported === true ||
                        supported === "Supported" ||
                        supported === "•"
                      ) {
                        display = "Supported";
                        color = "text-green-500";
                      } else if (
                        supported === false ||
                        supported === "Not Supported" ||
                        supported == null
                      ) {
                        display = "Not Supported";
                        color = "text-red-500";
                      } else {
                        display = supported;
                        color = "text-gray-400";
                      }
                      return (
                        <tr key={label}>
                          <td
                            className={`px-6 py-2 text-sm font-medium border-b-1 border-r-2 border-[#464444] bg-[#292D30] ${
                              display === "Not Supported"
                                ? "text-gray-400"
                                : "text-white"
                            }`}
                          >
                            {label}
                          </td>
                          <td
                            className={`px-6 py-2 border-r border-[#222] font-medium ${color} bg-[#292D30]`}
                          >
                            {display}
                          </td>
                        </tr>
                      );
                    })}

                    {/* Hardcoded Feature Section */}
                    {/* Timelapse */}
                    <tr className="bg-[#13181B]">
                      <td
                        colSpan={2}
                        className="text-left text-sm text-gray-400 font-semibold px-6 py-2 border-b border-[#222]"
                      >
                        Timelapse
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        Basic Intervalometer
                      </td>
                      <td className="px-6 py-2 text-green-500 font-medium">
                        Supported
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        Holy-Grail
                      </td>
                      <td className="px-6 py-2 text-green-500 font-medium">
                        Supported
                      </td>
                    </tr>
                    {/* High-Speed */}
                    <tr className="bg-[#13181B]">
                      <td
                        colSpan={2}
                        className="text-left text-sm text-gray-400 font-semibold px-6 py-2 border-b border-[#222]"
                      >
                        High-Speed
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        Light Trigger
                      </td>
                      <td className="px-6 py-2 text-green-500 font-medium">
                        Supported
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        Sound Trigger
                      </td>
                      <td className="px-6 py-2 text-green-500 font-medium">
                        Supported
                      </td>
                    </tr>
                    {/* Wireless Flash Control */}
                    <tr className="bg-[#13181B]">
                      <td
                        colSpan={2}
                        className="text-left text-sm text-gray-400 font-semibold px-6 py-2 border-b border-[#222]"
                      >
                        Wireless Flash Control
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        Hot-Shoe Pulse
                      </td>
                      <td className="px-6 py-2 text-green-500 font-medium">
                        Supported
                      </td>
                    </tr>
                    {/* File */}
                    <tr className="bg-[#13181B]">
                      <td
                        colSpan={2}
                        className="text-left text-sm text-gray-400 font-semibold px-6 py-2 border-b border-[#222]"
                      >
                        File
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        Instant Backup
                      </td>
                      <td className="px-6 py-2 text-green-500 font-medium">
                        Supported
                      </td>
                    </tr>
                    <tr className="bg-[#292D30]">
                      <td className="px-6 py-2 text-white border-r-2 border-[#464444]">
                        File Manager
                      </td>
                      <td className="px-6 py-2 text-green-500 font-medium">
                        Supported
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* <button
              onClick={onClose}
              className={`absolute top-0 right-0 text-gray-400 hover:text-red-500 transition-all duration-300 ${
                showCloseButton ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
              }`}
              style={{ zIndex: 10 }}
            >
              <svg
                className="w-10 h-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button> */}

            <button
              onClick={onClose}
            className={`absolute top-4 right-4 text-gray-400 hover:bg-white/10 rounded-full transition-all duration-300 ${
              showCloseButton ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
            style={{ zIndex: 10 }}
        >
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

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
  hidden: { opacity: 0, y: 20 },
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

export default function Compatibility() {
  const [selectedCamera, setSelectedCamera] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [canonFilter, setCanonFilter] = useState("");

  const handleCameraClick = (camera) => {
    setSelectedCamera(camera);
    setIsModalOpen(true);
  };

  // Gather all models for filter result
  const allModels = Object.entries(cameraData).flatMap(([brand, cameras]) =>
    cameras.map((c) => ({ ...c, brand: c.brand || brand }))
  );
  let filterResult = [];
  if (canonFilter) {
    // Check if search matches (substring) a brand name
    const brandMatch = Object.keys(cameraData).find((brand) =>
      brand.toLowerCase().includes(canonFilter.toLowerCase().trim())
    );
    if (brandMatch) {
      // Return all models for that brand
      filterResult = cameraData[brandMatch].map((c) => ({
        ...c,
        brand: c.brand || brandMatch,
      }));
    } else {
      // Otherwise, search by model name
      filterResult = allModels.filter((c) =>
        c.model.toLowerCase().includes(canonFilter.toLowerCase())
      );
    }
  }

  return (
    <main className="min-h-screen pt-24 bg-black text-white">
      {/* Hero Section */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 h-[40vh]"
        >
          <Image
            src="/assets/video_fallback/KOMET_Hero_Fallback.webp"
            alt="Compatibility Background"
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
            className="mb-4 text-4xl font-bold md:text-5xl max-sm:text-3xl"
          >
            Camera Compatibility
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
            Find out if your camera is compatible with KOMET
          </motion.p>
        </div>
      </div>

      {/* Compatibility Content - Brand Sections or Filter Result */}
      <div className="max-w-[1800px] mx-auto px-3 sm:px-10 xl:px-40 py-12 space-y-10">
        {/* Filter bar always at the top */}
        <div className="rounded-xl shadow-lg mb-8">
          <input
            type="text"
            placeholder="Search your camera model..."
            value={canonFilter}
            onChange={(e) => setCanonFilter(e.target.value)}
            className="w-full mb-2 px-3 py-2 rounded-lg bg-white/5 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3498DB]"
          />
        </div>

        {canonFilter ? (
          <div className="rounded-xl py-4 shadow-lg">
            {/* Group filterResult by brand */}
            {(() => {
              if (filterResult.length === 0) {
                return (
                  <span className="col-span-full text-gray-400">
                    No models found.
                  </span>
                );
              }
              const grouped = filterResult.reduce((acc, camera) => {
                if (!acc[camera.brand]) acc[camera.brand] = [];
                acc[camera.brand].push(camera);
                return acc;
              }, {});
              return (
                <>
                  {Object.entries(grouped).map(([brand, cameras]) => (
                    <div key={brand} className="mb-6">
                      <div className="text-xl font-bold text-white mb-2">
                        {brand}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-2">
                        {cameras.map((camera) => (
                          <button
                            key={camera.brand + camera.model}
                            onClick={() => handleCameraClick(camera)}
                            className={`p-2 text-left text-sm font-medium transition text-white ${
                              selectedCamera &&
                              selectedCamera.model === camera.model
                                ? "font-bold"
                                : ""
                            }`}
                          >
                            {camera.model}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </>
              );
            })()}
          </div>
        ) : (
          Object.entries(cameraData).map(([brand, cameras]) => (
            <div key={brand} className="rounded-xl py-4 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl font-bold text-white">{brand}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-2">
                {cameras.map((camera) => (
                  <button
                    key={camera.model}
                    onClick={() =>
                      handleCameraClick({ ...camera, brand: brand })
                    }
                    className={`p-2 text-left text-sm font-medium transition ${
                      selectedCamera && selectedCamera.model === camera.model
                        ? "text-white font-bold"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {camera.model}
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Specifications Modal */}
      <SpecsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        camera={selectedCamera}
      />
      {/* Camera Request Notice */}
      <div className="max-w-[1800px] mx-auto px-3 sm:px-10 xl:px-40 pb-8">
        <div className="bg-black rounded-xl py-8 px-4 mt-8 text-center border-t-1 border-[#222] flex justify-center items-center flex-col">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
            Can’t Find Your Camera? Just vote for it!
          </h3>
          <p className="text-gray-200 text-base md:text-lg font-medium w-8/12 mt-3">
            We’re continuously adding support for more camera models. If you
            want to request a specific camera,{" "}
            <Link href="/contact" className="font-bold text-white">
              contact us
            </Link>{" "}
            and drop a line about your desired model —{" "}
            <span className="font-bold text-white">
              the most requested ones will be prioritized!
            </span>
          </p>
        </div>
      </div>
      <Footer />
      
    </main>
  );
}

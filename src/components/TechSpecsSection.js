"use client";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

const TechSpecsSection = () => {
  // Ref for scroll tracking
  const sectionRef = useRef(null);
  // Get scroll progress for this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"] // Start when section center hits viewport center
  });

  // Add inertia/lag effect
  const laggedProgress = useSpring(scrollYProgress, {
    stiffness: 60, // lower = more lag
    damping: 20,   // higher = more smooth
    mass: 1
  });

  // Dramatic floating effect: both images start centered, then move far apart
  // At laggedProgress 0, both y=0 (centered). At 1, left y=-300, right y=+300.
  const floatDistance = 100;
  const leftImageY = useTransform(laggedProgress, [0, 1], [0, -floatDistance]);
  const rightImageY = useTransform(laggedProgress, [0, 1], [0, floatDistance]);

  return (
    <section className="mx-auto max-sm:px-2" ref={sectionRef}>
      {/* Tech Specs Part */}
      <div className="py-12 bg-black">
        <div className="mx-auto max-w-[1460px]">
          {/* Title */}
          <h2 className="mb-8 text-hd2 font-bold text-center text-white">
            Tech Specs
          </h2>

          {/* Specs Content */}
          <div className="grid gap-8 mb-8 md:grid-cols-3">
            {/* Left Image with floating effect */}
            <motion.div
              className="relative h-[500px] md:h-[550px] flex items-center justify-center"
              style={{ y: leftImageY }}
            >
              <Image
                src="/assets/products/komet/Trigger_Exploded View.webp"
                alt="KOMET-TR Exploded View"
                fill
                className="object-contain"
                unoptimized
              />
            </motion.div>

            {/* Middle Specs */}
            <div className="flex flex-col justify-between">
              {/* KOMET-TR */}
              <div className="relative pl-6 mb-8">
                <div className="absolute left-0 top-8 bottom-0 w-1 bg-[#4299ff]"></div>
                <h3 className="mb-4 text-p1 italic font-extrabold text-white">
                  KOMET-TR
                </h3>
                <ul className="space-y-1 text-p3">
                  <li>
                    <span className="text-gray-400">CPU: </span>
                    <span className="text-white">
                      ARM Quad Core, DDR RAM, eMMC
                    </span>
                  </li>
                  <li>
                    <span className="text-gray-400">Wi-Fi: </span>
                    <span className="text-white">802.11 b/g/n</span>
                  </li>
                  <li>
                    <span className="text-gray-400">RF: </span>
                    <span className="text-white">2.4GHz Transmitter</span>
                  </li>
                  <li>
                    <span className="text-gray-400">USB: </span>
                    <span className="text-white">
                      2 x Type-C (Camera and Charging + DFU)
                    </span>
                  </li>
                  <li>
                    <span className="text-gray-400">External Jack: </span>
                    <span className="text-white">Trigger, AUX</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Memory: </span>
                    <span className="text-white">SD Socket (Full-Size)</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Sensor: </span>
                    <span className="text-white">Ambient Light, Sound</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Status: </span>
                    <span className="text-white">LED RGB</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Battery: </span>
                    <span className="text-white">LiPo 3500mAH</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Dimensions: </span>
                    <span className="text-white">3.5&quot; x 2.0&quot; x 1.5&quot;</span>
                  </li>
                </ul>
              </div>

              {/* KOMET-RC */}
              <div className="relative pr-6 text-right">
                <div className="absolute right-0 top-8 bottom-0 w-1 bg-[#4299ff]"></div>
                <h3 className="mb-4 text-p1 italic font-extrabold text-white">
                  KOMET-RC
                </h3>
                <ul className="space-y-1 text-p3">
                  <li>
                    <span className="text-gray-400">RF: </span>
                    <span className="text-white">2.4GHz Transmitter</span>
                  </li>
                  <li>
                    <span className="text-gray-400">USB: </span>
                    <span className="text-white">Type-C (Charging)</span>
                  </li>
                  <li>
                    <span className="text-gray-400">External Jack: </span>
                    <span className="text-white">PC Sync</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Status: </span>
                    <span className="text-white">LED RGB</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Battery: </span>
                    <span className="text-white">LiPo 500mAH</span>
                  </li>
                  <li>
                    <span className="text-gray-400">Dimensions: </span>
                    <span className="text-white">1.5&quot; x 1.0&quot; x 1.0&quot;</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Image with floating effect */}
            <motion.div
              className="relative h-[380px] md:h-[430px] mt-20 flex items-center justify-center"
              style={{ y: rightImageY }}
            >
              <Image
                src="/assets/products/komet/Receiver_Exploded View.webp"
                alt="KOMET-RC Exploded View"
                fill
                className="object-contain"
                unoptimized
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      {/* <div className="bg-[#E6E6E6] py-16 max-sm:mt-10">
        <div className="px-4 mx-auto md:px-0 md:max-w-full">
          <div className="">
            <h3 className="mb-12 text-hd2 font-bold max-sm:hidden text-gray-500">
              Featured on
            </h3>
            <div className="relative h-48 max-sm:w-[75%] max-sm:max-w-6xl max-sm:mx-auto md:w-full md:max-w-none lg:h-56 xl:h-64">
              <Image
                src="/assets/products/komet/Media_Logo_Desktop.webp"
                alt="Featured Media Logos"
                fill
                className="object-contain hidden sm:block"
                unoptimized
              />
              <Image
                src="/assets/products/komet/Media_Logo_Mobile.webp"
                alt="Featured Media Logos"
                fill
                className="object-contain scale-150 mx-auto block sm:hidden"
                unoptimized
              />
            </div>
          </div>
        </div>
      </div> */}

      <div className="bg-white h-[590px] md:h-auto md:py-16 w-full flex flex-col justify-center items-center">
        
        <h3 className="mt-10  md:mb-12 text-5xl xl:text-7xl xl:mt-[-20px] font-bold text-gray-500 max-sm:text-center md:max-sm:mb-8">
              Featured on
        </h3>
              <Image
                src="/assets/products/komet/Media_Logo_Desktop.webp"
                alt="Featured Media Logos"
                
                className="object-contain hidden md:block"
                width={2200}
                height={500}
              />

              <Image
                src="/assets/products/komet/Media_Logo_Mobile.webp"
                alt="Featured Media Logos"
                
                className="object-contain block md:hidden"
                width={500}
                height={500}
              />
      </div>
    </section>
  );
};

export default TechSpecsSection;

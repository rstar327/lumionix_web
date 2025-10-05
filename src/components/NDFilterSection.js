"use client";
import Image from "next/image";

const NDFilterSection = () => {
  return (
    <section className="text-white bg-black mx-auto px-2 sm:px-6">
      <div className="px-4 mx-auto max-w-7xl">
        {/* Top Row */}
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left - ND Calculator */}
          <div className="flex flex-col items-center">
            <Image
              src="/assets/products/komet/iPhone_Mockup_ND-Filter.webp"
              alt="KOMET ND Filter Interface"
              width={350}
              height={700}
              className="w-auto h-auto mb-6"
              unoptimized
            />
            <div className="flex flex-col items-center space-y-3 text-center">
              <div className="h-2.5 w-16 bg-[#4299ff]"></div>
              <h3 className="text-hd3 max-sm:text-p1 font-bold italic">
                Built-in ND calculator
              </h3>
              <p className="text-gray-400 text-p2 max-sm:text-p3 max-w-md font-[600]">
                KOMET App offers built-in ND calculator. Simply tap to choose
                your desired ND STOP to update camera exposure automatically.
              </p>
            </div>
          </div>

          {/* Right - ND Filter GIF */}
          <div className="flex items-center justify-center">
            <Image
              src="/assets/products/komet/ND-Filter.gif"
              alt="ND Filter Demonstration"
              width={600}
              height={400}
              className="w-auto h-auto rounded-lg"
              unoptimized
            />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid items-center gap-16 mt-20 md:grid-cols-2">
          {/* Left - HDR Text */}
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-col items-center space-y-3">
              <div className="h-2.5 w-16 bg-[#4299ff]"></div>
              <h3 className="text-hd3 max-sm:text-p1 font-bold italic">
                Break the bracketing limit
              </h3>
              <p className="text-gray-400 text-p2 max-sm:text-p3 max-w-md font-[600]">
                KOMET takes HDR photography an extra mile forward by offering
                bracket photos by Exposure or ISO or Aperture or even blend them
                together.
              </p>
            </div>
          </div>

          {/* Right - HDR Interface */}
          <div className="flex items-center justify-center">
            <Image
              src="/assets/products/komet/iPhone_Mockup_HDR.webp"
              alt="KOMET HDR Interface"
              width={600}
              height={400}
              className="w-auto h-auto"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default NDFilterSection;
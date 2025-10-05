"use client";
import Image from "next/image";

const TimeLapseContent = () => {
  return (
    <div className="relative z-10 px-2 sm:px-6 py-12">
      <div className="grid max-w-7xl mx-auto px-4 items-center gap-12 text-center md:grid-cols-2 md:text-left">
        {/* Left Column - iPhone Mockup */}
        <div className="flex justify-center md:justify-center md:pr-8">
          <Image
            src="/assets/products/komet/iPhone_Mockup_Timelapse.webp"
            alt="KOMET Timelapse Interface"
            width={300}
            height={600}
            className="w-auto h-[600px]"
            unoptimized
          />
        </div>

        {/* Right Column - Text Content */}
        <div className="mt-8 space-y-8 md:mt-0">
          {/* Holy-Grail Section */}
          <div className="flex flex-col items-center space-y-3 text-center">
            <div className="h-2.5 w-16 bg-[#4299ff]"></div>
            <h3 className="text-hd3 max-sm:text-p1 italic font-bold">
              Holy-Grail
            </h3>
            <p className="max-w-[600px] text-p2 max-sm:text-p3 max-sm:text-center text-justify text-gray-400 font-[600]">
              Timelapsing is our favorite genre of photography and we paid top
              most attention to design and develop this feature. KOMET helps you
              to shoot complex day to night transitions. You can add keypoints
              to control camera settings while your timelapse is rolling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeLapseContent;

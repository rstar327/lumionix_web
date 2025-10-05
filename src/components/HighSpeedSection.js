"use client";
import Image from "next/image";

const HighSpeedSection = () => {
  return (
    <section className="bg-[#f8f9fa] mx-auto px-2 sm:px-6 py-24">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="grid items-center gap-16 md:grid-cols-2">
          {/* Text Content */}
          <div className="flex flex-col items-end space-y-6 text-justify max-sm:items-center">
            <div className="flex flex-col items-end max-sm:items-center gap-3">
              <div className="h-2 w-16 max-sm:mx-auto bg-[#4299ff]"></div>
              <span className="text-hd3 max-sm:text-p1 max-sm:text-center font-extrabold italic text-black">
                High-Speed
              </span>
            </div>
            <p className="text-gray-600 text-p2 max-sm:text-p3 max-sm:text-center max-w-lg font-[600]">
              In many cases capturing the perfect moment is tricky. But KOMET
              helps you to trigger the shutter at the right time. It's in-built
              with ambient light and sound sensor, helps you to effortlessly
              capture breathtaking lighting strikes, stunning splash and many
              more.
            </p>
          </div>

          {/* Image Content */}
          <div className="relative">
            <Image
              src="/assets/products/komet/Touchscreen_Mockup_High-Speed.webp"
              alt="KOMET High Speed Interface"
              width={800}
              height={400}
              className="w-full h-auto"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HighSpeedSection;

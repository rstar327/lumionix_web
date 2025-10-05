"use client";
import Image from "next/image";

const FlashReceiverDetails = () => {
  return (
    <section className="bg-[#f8f9fa] mx-auto px-2 sm:px-6 py-12 md:h-[80vh] flex justify-center items-center">
      <div className="px-4 mx-auto max-w-7xl">
        <div className="flex flex-col justify-center items-center gap-12 md:grid md:grid-cols-2">
          {/* Left Column - Image and Text */}
          <div className="flex flex-col justify-center items-center order-1 pl-0 md:pl-10">
            {/* Mockup Image */}
            <div className="max-w-lg mb-6">
              <Image
                src="/assets/products/komet/Touchscreen_Mockup_Flash.webp"
                alt="Touchscreen Mockup Flash"
                width={700}
                height={350}
                className="w-full h-auto"
                unoptimized
              />
            </div>

            {/* Text Content */}
            <div className="flex flex-col max-w-3xl w-full items-center space-y-4 text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="h-2 w-16 bg-[#4299ff]"></div>
                <span className="text-hd3 max-sm:text-p1 font-extrabold italic text-black">
                  Flash Receiver
                </span>
              </div>
              <p className="text-gray-600 text-justify w-full text-p2 max-sm:text-p3 font-[600] max-sm:text-center">
                Light is always crucial for photography. Especially in-door,
                it's often necessary to use an external flash. KOMET offers an
                add-on "Receiver" module to control and trigger flash. KOMET
                Receiver is a small device that mounts on your flash shoe, which
                allows you to control Power and Zoom remotely.
              </p>
            </div>
          </div>

          {/* Right Column - Receiver Image */}
          <div className="flex items-center justify-center order-2 mt-8 md:order-2 md:mt-0">
            <Image
              src="/assets/products/komet/Receiver.webp"
              alt="Receiver"
              width={400}
              height={400}
              className="w-full h-auto max-w-[70%]"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlashReceiverDetails;

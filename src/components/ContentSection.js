"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ParallaxBackground from "./ParallaxBackground";
import { motion, useScroll, useTransform } from "framer-motion";

const ContentSection = () => {
    {/* Content Section */ }
    return (
        <div className=" mx-auto">
            <div className="bg-[#f8f9fa] px-2 sm:px-6 min-h-[50vh] md:h-[60vh] py-12 md:py-20 flex justify-center items-center">
                <div className="px-4 mx-auto max-w-7xl">
                    <div className="grid gap-8 md:gap-12 md:grid-cols-2 justify-center items-center">
                        {/* Left Column - Text Content */}
                        <div className="flex flex-col justify-center space-y-12 md:space-y-20">
                            {/* Gallery and Share */}
                            <div>
                                <div className="flex flex-col space-y-3">
                                    <div className="h-2.5 w-16 max-sm:mx-auto bg-[#4299ff]"></div>
                                    <h3 className="text-hd3 max-sm:text-p1 max-sm:text-center italic font-extrabold text-black">
                                        Gallery and Share
                                    </h3>
                                    <p className="text-p2 max-sm:text-p3 max-sm:text-center text-gray-600 font-[600]">
                                        It's always hard to wait to get home to share your photos.
                                        KOMET gives full access to your camera storage. Review your
                                        photos in full resolution and share to your favorite social,
                                        right where you are.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - iPhone Image */}
                        <div className="flex items-center justify-center">
                            <div className="relative mx-auto z-20 md:mx-0 w-[300px] md:w-[450px] md:-mt-[230px]">
                                <Image
                                    src="/assets/products/komet/iPhone_Mockup_Gallery-Share.webp"
                                    alt="KOMET Gallery Interface"
                                    width={500}
                                    height={800}
                                    className="w-full h-auto"
                                    unoptimized
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContentSection;